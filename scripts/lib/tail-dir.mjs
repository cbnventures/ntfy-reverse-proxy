import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

/**
 * Lib - Tail Dir - Create Tail Dir.
 *
 * Creates the throwaway folder wrangler tail runs in, holding only a wrangler.toml
 * that names the Worker, so Wrangler finds no .env to load.
 *
 * @param {string} scriptName - Script name.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function createTailDir(scriptName) {
  const tailDir = mkdtempSync(join(tmpdir(), 'nrp-tail-'));

  writeFileSync(join(tailDir, 'wrangler.toml'), `name = "${scriptName}"\n`);

  return tailDir;
}

/**
 * Lib - Tail Dir - Remove Tail Dir.
 *
 * Removes a throwaway tail folder. Safe to call more than once, or with no folder,
 * so the close handler and the Ctrl+C shutdown can both call it.
 *
 * @param {string | undefined} tailDir - Tail dir.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function removeTailDir(tailDir) {
  if (tailDir === undefined) {
    return;
  }

  rmSync(tailDir, {
    recursive: true,
    force: true,
  });

  return;
}

/**
 * Lib - Tail Dir - Remove Tail Dir On Close.
 *
 * Removes the throwaway folder once its wrangler tail process closes, so restarts
 * don't leave one folder behind each.
 *
 * @param {import('node:events').EventEmitter} child   - Child.
 * @param {string}                             tailDir - Tail dir.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function removeTailDirOnClose(child, tailDir) {
  child.once('close', () => {
    removeTailDir(tailDir);

    return;
  });

  return;
}
