import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Lib - Wrangler Spawn - Wrangler Spawn.
 *
 * The command, arguments, and options handed to spawn for one Wrangler run,
 * as built by buildWranglerSpawn or buildWranglerTailSpawn.
 *
 * @typedef {{ command: string, args: string[], options: import('node:child_process').SpawnOptions }} WranglerSpawn
 *
 * @since 0.0.0
 */

/**
 * Lib - Wrangler Spawn - Wrangler Tail Spawn.
 *
 * The spawn plan for wrangler tail, typed with piped stdout and stderr so the caller
 * can read the stream without null checks.
 *
 * @typedef {{ command: string, args: string[], options: import('node:child_process').SpawnOptionsWithStdioTuple<'ignore', 'pipe', 'pipe'> }} WranglerTailSpawn
 *
 * @since 0.0.0
 */

/**
 * Lib - Wrangler Spawn - package.json Path.
 *
 * The Worker package declares the pinned Wrangler, so Wrangler is resolved from
 * its package.json rather than from whatever npx would pick.
 *
 * @since 0.0.0
 */
const packageJsonPath = fileURLToPath(new URL('../../packages/ntfy-reverse-proxy/package.json', import.meta.url));

/**
 * Lib - Wrangler Spawn - Resolve Wrangler CLI Path.
 *
 * Path to the Wrangler CLI installed for the Worker package, the same one that
 * deploys use.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function resolveWranglerCliPath() {
  return createRequire(packageJsonPath).resolve('wrangler');
}

/**
 * Lib - Wrangler Spawn - Build Wrangler Spawn.
 *
 * Command, arguments, and options for starting the local Wrangler with Node, in the
 * folder that holds wrangler.toml because Wrangler loads a .env from its working folder.
 * Node starts directly on every platform, so no shell is involved.
 *
 * @param {string[]}                           args       - Args.
 * @param {string}                             configPath - Config path.
 * @param {Record<string, string | undefined>} env        - Env.
 *
 * @returns {WranglerSpawn}
 *
 * @since 0.0.0
 */
export function buildWranglerSpawn(args, configPath, env) {
  return {
    command: process.execPath,
    args: [
      resolveWranglerCliPath(),
      ...args,
    ],
    options: {
      cwd: dirname(configPath),
      env,
      stdio: 'inherit',
    },
  };
}

/**
 * Lib - Wrangler Spawn - Build Wrangler Tail Spawn.
 *
 * Command, arguments, and options for wrangler tail with the local Wrangler, run in a
 * throwaway folder with no .env so only the scoped env reaches Wrangler.
 *
 * @param {string}                             tailDir - Tail dir.
 * @param {Record<string, string | undefined>} env     - Env.
 *
 * @returns {WranglerTailSpawn}
 *
 * @since 0.0.0
 */
export function buildWranglerTailSpawn(tailDir, env) {
  return {
    command: process.execPath,
    args: [
      resolveWranglerCliPath(),
      'tail',
      '--format',
      'json',
    ],
    options: {
      cwd: tailDir,
      env,
      stdio: [
        'ignore',
        'pipe',
        'pipe',
      ],
    },
  };
}
