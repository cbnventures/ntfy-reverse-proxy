import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import { writePrivateFile } from './private-file.mjs';

/**
 * Lib - Private File - Private File.
 *
 * The bundled config.json copy holds ntfy server tokens, so it is written in
 * one step and readable only by its owner.
 *
 * @since 0.0.0
 */
describe('Private file', () => {
  let tempRoot = '';

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'nrp-private-file-test-'));

    return;
  });

  afterEach(() => {
    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('writes the file with 0600 and replaces a wider one', () => {
    const filePath = join(tempRoot, 'config.json');

    writeFileSync(filePath, 'old', { mode: parseInt('644', 8) });

    writePrivateFile(filePath, '{"servers":[]}\n');

    expect(readFileSync(filePath, 'utf-8')).toBe('{"servers":[]}\n');

    if (process.platform !== 'win32') {
      expect(statSync(filePath).mode.toString(8).slice(-3)).toBe('600');
    }

    expect(readdirSync(tempRoot)).toEqual(['config.json']);

    return;
  });

  it('sweeps stale temp files left by an interrupted write', () => {
    const filePath = join(tempRoot, 'config.json');
    const staleTime = new Date(Date.now() - (60 * 60 * 1000));
    const outsidePath = join(tempRoot, 'outside-secret.txt');

    for (const name of [
      '.config.json.aaaaaaaaaaaa.tmp',
      '.config.json.not-our-name.tmp',
      '.config.json.aaaaaaaaaaaaa.tmp',
      '.config.json.aaaaaaaaaaaa.tmp.tmp',
      'x.config.json.aaaaaaaaaaaa.tmp',
      '.other.json.bbbbbbbbbbbb.tmp',
      'notes.tmp',
    ]) {
      writeFileSync(join(tempRoot, name), 'leftover');
      utimesSync(join(tempRoot, name), staleTime, staleTime);
    }

    writeFileSync(join(tempRoot, '.config.json.cccccccccccc.tmp'), 'in progress');

    // A stale file reached through a symlink named like our temp file is never followed or deleted.
    writeFileSync(outsidePath, 'outside');
    utimesSync(outsidePath, staleTime, staleTime);
    symlinkSync(outsidePath, join(tempRoot, '.config.json.dddddddddddd.tmp'));

    writePrivateFile(filePath, '{}\n');

    expect(readdirSync(tempRoot).sort()).toEqual([
      '.config.json.aaaaaaaaaaaa.tmp.tmp',
      '.config.json.aaaaaaaaaaaaa.tmp',
      '.config.json.cccccccccccc.tmp',
      '.config.json.dddddddddddd.tmp',
      '.config.json.not-our-name.tmp',
      '.other.json.bbbbbbbbbbbb.tmp',
      'config.json',
      'notes.tmp',
      'outside-secret.txt',
      'x.config.json.aaaaaaaaaaaa.tmp',
    ]);

    expect(readFileSync(outsidePath, 'utf-8')).toBe('outside');

    return;
  });

  return;
});
