import { randomBytes } from 'node:crypto';
import {
  chmodSync,
  lstatSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, join } from 'node:path';

import { PATTERN_TEMP_FILE_RANDOM_PART } from './regex.mjs';

/**
 * Lib - Private File - Stale Temp File Age Ms.
 *
 * How old a leftover temporary file must be before a later write removes it. A younger
 * one may belong to a write still running in another process, so it is left alone.
 *
 * @since 0.0.0
 */
const staleTempFileAgeMs = 60 * 1000;

/**
 * Lib - Private File - Sweep Stale Temp Files.
 *
 * Removes temporary files an earlier interrupted writePrivateFile left beside the target.
 * Only regular files named ".<file name>.<12 hex>.tmp" and older than a minute go.
 *
 * @param {string} filePath - File path.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function sweepStaleTempFiles(filePath) {
  const dirPath = dirname(filePath);
  const prefix = `.${basename(filePath)}.`;
  const cutoff = Date.now() - staleTempFileAgeMs;
  let names = /** @type {string[]} */ ([]);

  try {
    names = readdirSync(dirPath);
  } catch {
    return;
  }

  for (const name of names) {
    const randomPart = name.slice(prefix.length, -'.tmp'.length);

    if (
      name.startsWith(prefix) === false
      || name.endsWith('.tmp') === false
      || PATTERN_TEMP_FILE_RANDOM_PART.test(randomPart) === false
    ) {
      continue;
    }

    try {
      const tempStats = lstatSync(join(dirPath, name));

      if (tempStats.isFile() === true && tempStats.mtimeMs < cutoff) {
        rmSync(join(dirPath, name), { force: true });
      }
    } catch {
      // The sweep is a cleanup; a file another process removed first is not an error.
    }
  }

  return;
}

/**
 * Lib - Private File - Write Private File.
 *
 * Replaces a file in one step through an owner-only temporary file renamed over the
 * target, so a file holding tokens is never half written or readable by others.
 * Temporary files left by an earlier interrupted write are swept first.
 *
 * @param {string} filePath - File path.
 * @param {string} content  - Content.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function writePrivateFile(filePath, content) {
  sweepStaleTempFiles(filePath);

  const temporaryPath = join(dirname(filePath), `.${basename(filePath)}.${randomBytes(6).toString('hex')}.tmp`);

  try {
    writeFileSync(temporaryPath, content, {
      mode: parseInt('600', 8),
      flag: 'wx',
    });

    // The mode above is narrowed by the umask only, never widened, but chmod makes it exact.
    chmodSync(temporaryPath, parseInt('600', 8));

    renameSync(temporaryPath, filePath);
  } catch (error) {
    rmSync(temporaryPath, { force: true });

    throw error;
  }

  return;
}
