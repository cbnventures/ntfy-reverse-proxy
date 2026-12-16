import {
  existsSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { trimLineEnds } from './line-endings.mjs';

/**
 * Lib - Wrangler Types - Build Fallback Wrangler Toml.
 *
 * Synthesizes a minimal valid wrangler.toml with the KV and Durable Object
 * bindings required by the Worker so CI generates matching Env types without
 * a committed or local wrangler.toml.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function buildFallbackWranglerToml() {
  return [
    'name = "ntfy-reverse-proxy"',
    'compatibility_date = "2026-01-01"',
    '',
    '[[durable_objects.bindings]]',
    'name = "DELIVERY_OUTBOX"',
    'class_name = "DeliveryOutbox"',
    '',
    '[[migrations]]',
    'tag = "v1"',
    'new_sqlite_classes = ["DeliveryOutbox"]',
    '',
    '[[kv_namespaces]]',
    'binding = "KV"',
    'id = "00000000000000000000000000000000"',
    '',
  ].join('\n');
}

/**
 * Lib - Wrangler Types - Resolve Wrangler Config Path.
 *
 * Returns the workspace-local wrangler.toml when present, falling back to the
 * repository-root wrangler.toml, or undefined when neither exists.
 *
 * @param {string} localConfig - Local config.
 * @param {string} rootConfig  - Root config.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
export function resolveWranglerConfigPath(localConfig, rootConfig) {
  if (existsSync(localConfig) === true) {
    return localConfig;
  }

  if (existsSync(rootConfig) === true) {
    return rootConfig;
  }

  return undefined;
}

/**
 * Lib - Wrangler Types - Run With Wrangler Config.
 *
 * Runs the callback with an existing local/root wrangler.toml when available,
 * or creates a temporary fallback wrangler.toml in os.tmpdir() and guarantees
 * cleanup in a finally block.
 *
 * @template T
 *
 * @param {string}                                           localConfig - Local config.
 * @param {string}                                           rootConfig  - Root config.
 * @param {(configPath: string, usedFallback: boolean) => T} callback    - Callback.
 *
 * @returns {T}
 *
 * @since 0.0.0
 */
export function runWithWranglerConfig(localConfig, rootConfig, callback) {
  let wranglerConfig = resolveWranglerConfigPath(localConfig, rootConfig);
  let tempDir = undefined;
  let usedFallback = false;

  try {
    if (wranglerConfig === undefined) {
      tempDir = mkdtempSync(join(tmpdir(), 'nova-wrangler-types-'));
      wranglerConfig = join(tempDir, 'wrangler.toml');
      usedFallback = true;

      writeFileSync(wranglerConfig, buildFallbackWranglerToml(), 'utf-8');
    }

    return callback(wranglerConfig, usedFallback);
  } finally {
    if (tempDir !== undefined) {
      rmSync(tempDir, {
        force: true,
        recursive: true,
      });
    }
  }
}

/**
 * Lib - Wrangler Types - Strip Global Props.
 *
 * Removes Wrangler's Cloudflare.GlobalProps interface block so type checks do
 * not fail on a build-output mainModule import when build/ is absent.
 *
 * @param {string} content - Content.
 *
 * @returns {string}
 *
 * @since 2.0.0
 */
export function stripGlobalProps(content) {
  const globalPropsPatternSource = '\\tinterface GlobalProps \\{[^}]*\\}\\n';
  const globalPropsPattern = new RegExp(globalPropsPatternSource, 's');

  return content.replace(globalPropsPattern, '');
}

/**
 * Lib - Wrangler Types - Point Durable Objects At Source.
 *
 * Rewrites Durable Object imports that Wrangler points at the gitignored
 * .wrangler entry to the Worker source that defines the classes.
 *
 * @param {string} content - Content.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function pointDurableObjectsAtSource(content) {
  const generatedEntryImport = 'import("../../.wrangler/ntfy-reverse-proxy/worker")';
  const workerSourceImport = 'import("./src/worker/index")';

  return content.replaceAll(generatedEntryImport, workerSourceImport);
}

/**
 * Lib - Wrangler Types - Post Process Wrangler Types.
 *
 * Removes Wrangler's GlobalProps build-output reference, points Durable Object
 * imports at the Worker source, and trims trailing whitespace.
 *
 * @param {string} rawContent - Raw content.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function postProcessWranglerTypes(rawContent) {
  const afterGlobalProps = stripGlobalProps(rawContent);
  const afterDurableObjects = pointDurableObjectsAtSource(afterGlobalProps);

  return trimLineEnds(afterDurableObjects);
}
