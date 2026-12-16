import { spawn } from 'node:child_process';
import {
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import {
  dirname, join, relative, resolve, sep,
} from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildWranglerDevEnv, readTokenBesideConfig } from './lib/env-file.mjs';
import { writePrivateFile } from './lib/private-file.mjs';
import { findConfigPaths, parseConfigArgs, selectConfigPath } from './lib/worker-config.mjs';
import { buildRoutingLines } from './lib/workers-dev.mjs';
import { buildWranglerSpawn } from './lib/wrangler-spawn.mjs';

/**
 * Dev Worker - Toolkit.
 *
 * Holds the toolkit namespace once the guarded dynamic import resolves so
 * the batteries below can be read from a single typed source.
 *
 * @since 2.0.0
 */
let toolkit = /** @type {typeof import('@cbnventures/nova/toolkit') | undefined} */ (undefined);

try {
  toolkit = await import('@cbnventures/nova/toolkit');
} catch {
  process.stderr.write('dev-worker.mjs: requires @cbnventures/nova to be built. Run "npm run build" first.\n');

  process.exit(1);
}

/**
 * Dev Worker - Bootstrap.
 *
 * Holds the toolkit Bootstrap helper once the guarded dynamic import
 * resolves, giving path helpers such as the XDG config directory.
 *
 * @since 2.0.0
 */
const bootstrap = toolkit['Bootstrap'];

/**
 * Dev Worker - Logger.
 *
 * Holds the toolkit Logger once the guarded dynamic import resolves so
 * status and error output share the project logging format.
 *
 * @since 2.0.0
 */
const logger = toolkit['Logger'];

/**
 * Dev Worker - Project Root.
 *
 * Absolute path to the repository root, resolved one level up from this
 * script directory, used to locate config and wrangler files.
 *
 * @since 2.0.0
 */
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Dev Worker - App Name.
 *
 * Application slug passed to the toolkit config-directory helper so XDG
 * lookups resolve under this project's namespace.
 *
 * @since 2.0.0
 */
const APP_NAME = 'ntfy-reverse-proxy';

/**
 * Dev Worker - Resolve Config JSON.
 *
 * Picks config.json the way the CLI does: "--config <path>", then
 * "--worker <name>" (or "-w"), then the working directory, project root,
 * shared folder, and worker folders, noting which one is used when several exist.
 *
 * @returns {string | undefined}
 *
 * @since 2.0.0
 */
function resolveConfigJson() {
  try {
    const options = parseConfigArgs(process.argv.slice(2));
    const configPath = selectConfigPath(bootstrap, APP_NAME, options);

    if (
      configPath !== undefined
      && options.config === undefined
      && options.worker === undefined
    ) {
      const configCount = findConfigPaths(bootstrap, APP_NAME)['length'];

      if (configCount > 1) {
        logger.info(`Using "${configPath}". ${String(configCount)} config files exist; add "--worker <name>" or "--config <path>" to pick one.`);
      }
    }

    return configPath;
  } catch (error) {
    logger.error((error instanceof Error) ? error['message'] : String(error));

    process.exit(1);
  }
}

/**
 * Dev Worker - Get Compatibility Date.
 *
 * Returns today's date capped at the newest date the local Workers runtime supports,
 * loading workerd the same way Wrangler does (through its own miniflare).
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function getCompatibilityDate() {
  const today = new Date().toISOString().slice(0, 10);

  try {
    const wranglerEntry = createRequire(import.meta.url).resolve('wrangler');
    const miniflareEntry = createRequire(wranglerEntry).resolve('miniflare');
    const runtimeDate = createRequire(miniflareEntry)('workerd')['compatibilityDate'];

    if (typeof runtimeDate === 'string' && runtimeDate < today) {
      return runtimeDate;
    }
  } catch {
    // Keep today's date when the local runtime cannot be located.
  }

  return today;
}

/**
 * Dev Worker - Generate Wrangler Toml.
 *
 * Reads config.json and writes a wrangler.toml plus the Worker entry and config file in
 * .wrangler/ntfy-reverse-proxy, the same layout the CLI uses, with the entry on the source.
 *
 * @param {string} configJsonPath - Config json path.
 * @param {string} outputPath     - Output path.
 *
 * @returns {void}
 *
 * @since 2.0.0
 */
function generateWranglerToml(configJsonPath, outputPath) {
  const config = JSON.parse(readFileSync(configJsonPath, 'utf-8'));
  const settings = config['settings'];
  const contexts = /** @type {{ id: string, type: string }[]} */ (config['contexts']);
  const compatibilityDate = getCompatibilityDate();
  const bundleDir = join(dirname(outputPath), '.wrangler', 'ntfy-reverse-proxy');
  const sourceEntryPath = join(projectRoot, 'packages', 'ntfy-reverse-proxy', 'src', 'worker', 'index.ts');

  mkdirSync(bundleDir, { recursive: true });

  // Wrangler bundles from real paths, so measure the import from the real folder in case of symlinks.
  const sourceImportPath = relative(realpathSync(bundleDir), realpathSync(sourceEntryPath)).split(sep).join('/');

  const entryLines = [
    '// Generated by scripts/dev-worker.mjs.',
    `import { createWorker } from ${JSON.stringify(sourceImportPath)};`,
    '',
    'import config from "./config.json";',
    '',
    'export default createWorker(config);',
    '',
    `export { DeliveryOutbox } from ${JSON.stringify(sourceImportPath)};`,
  ];

  const httpContexts = contexts.filter((context) => context['type'] === 'http');
  const emailContexts = contexts.filter((context) => context['type'] === 'email');

  const lines = [
    `name = "${settings['worker_name']}"`,
    'main = ".wrangler/ntfy-reverse-proxy/worker.js"',
    `compatibility_date = "${compatibilityDate}"`,
    '',
    ...buildRoutingLines(settings['base_domain'], httpContexts.map((context) => context['id'])),
  ];

  if (emailContexts['length'] > 0) {
    lines.push('');
    lines.push('#######################');
    lines.push('#### Email Routing ####');
    lines.push('#######################');
    lines.push('# Configure these email addresses in Cloudflare Email Routing:');

    for (const context of emailContexts) {
      lines.push(`# - ${context['id']}@${settings['base_domain']} -> Worker`);
    }
  }

  // The delivery outbox Durable Object needs the same binding and migration the CLI writes.
  lines.push('');
  lines.push('#########################');
  lines.push('#### Durable Objects ####');
  lines.push('#########################');
  lines.push('[[durable_objects.bindings]]');
  lines.push('name = "DELIVERY_OUTBOX"');
  lines.push('class_name = "DeliveryOutbox"');
  lines.push('');
  lines.push('[[migrations]]');
  lines.push('tag = "v1"');
  lines.push('new_sqlite_classes = ["DeliveryOutbox"]');

  // The bundled copy holds ntfy server tokens, so only its owner may read it.
  writePrivateFile(join(bundleDir, 'config.json'), `${JSON.stringify(config, null, 2)}\n`);
  writeFileSync(join(bundleDir, 'worker.js'), `${entryLines.join('\n')}\n`);
  writeFileSync(outputPath, `${lines.join('\n')}\n`);

  return;
}

/**
 * Dev Worker - Resolve Wrangler Config.
 *
 * Finds the active config.json and regenerates wrangler.toml plus its bundled
 * Worker files on every run so local configuration edits cannot go stale.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function resolveWranglerConfig() {
  const configJsonPath = resolveConfigJson();

  if (configJsonPath === undefined) {
    logger.error(`No config.json found. Run "npx ${APP_NAME} worker create <name>" or copy config.sample.json to config.json and configure it.`);

    process.exit(1);
  }

  const outputPath = join(dirname(configJsonPath), 'wrangler.toml');

  logger.info(`Regenerating wrangler.toml and the local Worker bundle from ${configJsonPath}...`);

  generateWranglerToml(configJsonPath, outputPath);

  logger.info(`Generated wrangler.toml: ${outputPath}`);

  return outputPath;
}

/**
 * Dev Worker - Config Path.
 *
 * Resolved wrangler.toml path chosen or generated for this run, passed
 * to wrangler dev as the active configuration file.
 *
 * @since 2.0.0
 */
const configPath = resolveWranglerConfig();

/**
 * Dev Worker - Wrangler Env.
 *
 * Environment for wrangler dev, with CLOUDFLARE_API_TOKEN taken from the .env beside
 * the generated wrangler.toml (the chosen config.json's folder), then the shell. That
 * .env is never bound into the local Worker.
 *
 * @since 0.0.0
 */
const wranglerEnv = buildWranglerDevEnv(process.env, readTokenBesideConfig(configPath, process.env));

/**
 * Dev Worker - Wrangler Spawn.
 *
 * Command, arguments, and options for wrangler dev in local mode with a free inspector
 * port, run in the generated wrangler.toml's folder so Wrangler never loads a .env or
 * .env.local from the folder the user ran this script from.
 *
 * @since 0.0.0
 */
const wranglerSpawn = buildWranglerSpawn([
  'dev',
  '--config',
  configPath,
  '--local-upstream',
  'localhost',
  '--inspector-port=0',
], configPath, wranglerEnv);

/**
 * Dev Worker - Wrangler.
 *
 * Child process running wrangler dev in local mode; its exit code is
 * propagated to the parent shell when the process closes.
 *
 * @since 2.0.0
 */
const wrangler = spawn(wranglerSpawn.command, wranglerSpawn.args, wranglerSpawn.options);

wrangler.on('close', (code) => {
  return process.exit(code ?? 1);
});
