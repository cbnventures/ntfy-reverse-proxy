import { EventEmitter } from 'node:events';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { createTailDir, removeTailDir, removeTailDirOnClose } from './tail-dir.mjs';

/**
 * Lib - Tail Dir - Tail Dir.
 *
 * Every restart of wrangler tail gets a fresh throwaway folder, so each one is
 * removed when its tail process closes instead of piling up in the temp folder.
 *
 * @since 0.0.0
 */
describe('Tail dir', () => {
  it('creates a throwaway folder holding only the script name', () => {
    const tailDir = createTailDir('ntfy-proxy');

    try {
      expect(dirname(tailDir)).toBe(tmpdir());

      expect(readFileSync(join(tailDir, 'wrangler.toml'), 'utf-8')).toBe('name = "ntfy-proxy"\n');
    } finally {
      const child = new EventEmitter();

      removeTailDirOnClose(child, tailDir);

      child.emit('close', 0);
    }

    return;
  });

  it('removes the folder when the tail process closes', () => {
    const child = new EventEmitter();
    const tailDir = createTailDir('ntfy-proxy');

    removeTailDirOnClose(child, tailDir);

    expect(existsSync(tailDir)).toBe(true);

    child.emit('close', 1);

    expect(existsSync(tailDir)).toBe(false);

    return;
  });

  it('removes the folder on shutdown, once, whether or not the tail closed first', () => {
    const child = new EventEmitter();
    const tailDir = createTailDir('ntfy-proxy');

    removeTailDirOnClose(child, tailDir);

    removeTailDir(tailDir);

    expect(existsSync(tailDir)).toBe(false);

    expect(() => child.emit('close', 0)).not.toThrow();

    expect(() => removeTailDir(tailDir)).not.toThrow();

    expect(() => removeTailDir(undefined)).not.toThrow();

    return;
  });

  return;
});
