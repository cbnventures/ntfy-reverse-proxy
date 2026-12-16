import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { Bootstrap } from '@cbnventures/nova/toolkit';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import {
  buildWranglerDevEnv,
  buildWranglerEnv,
  readTokenBesideConfig,
  readValueBesideConfig,
} from './env-file.mjs';

/**
 * Lib - Env File - Env File.
 *
 * The token for a chosen config.json comes only from the .env beside it, then
 * the shell, never from the working directory or another folder's .env.
 *
 * @since 0.0.0
 */
describe('Env file', () => {
  let tempRoot = '';

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'nrp-env-file-test-'));

    return;
  });

  afterEach(() => {
    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('reads the token from the env beside config.json', () => {
    const workerDir = join(tempRoot, 'worker');

    mkdirSync(workerDir, { recursive: true });
    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN="worker-token"\n', 'utf-8');

    expect(readTokenBesideConfig(join(workerDir, 'config.json'), { CLOUDFLARE_API_TOKEN: 'shell-token' })).toBe('worker-token');

    return;
  });

  it('reads any key from the env beside config.json before the shell', () => {
    const workerDir = join(tempRoot, 'worker');

    mkdirSync(workerDir, { recursive: true });
    writeFileSync(join(tempRoot, '.env'), 'CLOUDFLARE_ACCOUNT_ID=other-account\n', 'utf-8');

    expect(readValueBesideConfig(join(workerDir, 'config.json'), 'CLOUDFLARE_ACCOUNT_ID', { CLOUDFLARE_ACCOUNT_ID: 'shell-account' })).toBe('shell-account');

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_ACCOUNT_ID=worker-account\n', 'utf-8');

    expect(readValueBesideConfig(join(workerDir, 'config.json'), 'CLOUDFLARE_ACCOUNT_ID', { CLOUDFLARE_ACCOUNT_ID: 'shell-account' })).toBe('worker-account');

    return;
  });

  it('falls back to the shell and ignores other env files', () => {
    const workerDir = join(tempRoot, 'worker');

    mkdirSync(workerDir, { recursive: true });
    writeFileSync(join(tempRoot, '.env'), 'CLOUDFLARE_API_TOKEN=other-token\n', 'utf-8');

    expect(readTokenBesideConfig(join(workerDir, 'config.json'), { CLOUDFLARE_API_TOKEN: 'shell-token' })).toBe('shell-token');

    expect(readTokenBesideConfig(join(workerDir, 'config.json'), {})).toBeUndefined();

    return;
  });

  it('skips commented and look-alike keys before the real token line', () => {
    const workerDir = join(tempRoot, 'worker');

    mkdirSync(workerDir, { recursive: true });
    writeFileSync(join(workerDir, '.env'), [
      '# CLOUDFLARE_API_TOKEN=old',
      'OLD_CLOUDFLARE_API_TOKEN=stale',
      'CLOUDFLARE_API_TOKEN=real-token',
      '',
    ].join('\r\n'), 'utf-8');

    expect(readTokenBesideConfig(join(workerDir, 'config.json'), {})).toBe('real-token');

    return;
  });

  it('reads the token the same way as Nova loadEnv', () => {
    const cases = [
      [
        'export CLOUDFLARE_API_TOKEN=exported-token',
        undefined,
      ],
      [
        'CLOUDFLARE_API_TOKEN=plain-token # note',
        'plain-token # note',
      ],
      [
        'CLOUDFLARE_API_TOKEN="has # hash" # note',
        'has # hash',
      ],
      [
        'CLOUDFLARE_API_TOKEN=\'single # hash\'',
        'single # hash',
      ],
      [
        'CLOUDFLARE_API_TOKEN="say \\"hi\\" \\\\ done"',
        'say "hi" \\ done',
      ],
      [
        'CLOUDFLARE_API_TOKEN="unterminated',
        undefined,
      ],
      [
        'CLOUDFLARE_API_TOKEN="quoted" trailing',
        undefined,
      ],
      [
        '  CLOUDFLARE_API_TOKEN=indented  ',
        'indented',
      ],
      [
        [
          'CLOUDFLARE_API_TOKEN=first',
          'CLOUDFLARE_API_TOKEN=second',
        ].join('\n'),
        'first',
      ],
    ];
    const originalToken = process.env['CLOUDFLARE_API_TOKEN'];

    try {
      for (const testCase of cases) {
        const workerDir = join(tempRoot, `worker-${String(cases.indexOf(testCase))}`);

        mkdirSync(workerDir, { recursive: true });
        writeFileSync(join(workerDir, '.env'), `${testCase[0]}\n`, 'utf-8');

        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

        Bootstrap.loadEnv(workerDir);

        const novaValue = process.env['CLOUDFLARE_API_TOKEN'];

        expect(readTokenBesideConfig(join(workerDir, 'config.json'), {})).toBe(testCase[1]);

        expect(readTokenBesideConfig(join(workerDir, 'config.json'), {})).toBe(novaValue);
      }
    } finally {
      if (originalToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', originalToken);
      }
    }

    return;
  });

  it('gives Wrangler the worker token over a shell token', () => {
    const workerDir = join(tempRoot, 'worker');
    const shellEnv = {
      CLOUDFLARE_API_TOKEN: 'shell-token',
      PATH: '/usr/bin',
    };

    mkdirSync(workerDir, { recursive: true });
    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-token\n', 'utf-8');

    const wranglerEnv = buildWranglerEnv(shellEnv, readTokenBesideConfig(join(workerDir, 'config.json'), shellEnv));

    expect(wranglerEnv).toEqual({
      CLOUDFLARE_API_TOKEN: 'worker-token',
      PATH: '/usr/bin',
    });

    expect(shellEnv['CLOUDFLARE_API_TOKEN']).toBe('shell-token');

    expect(buildWranglerEnv(shellEnv, undefined)).toEqual(shellEnv);

    expect(buildWranglerEnv(shellEnv, undefined)).not.toBe(shellEnv);

    return;
  });

  it('gives Wrangler the account id so it never looks up memberships', () => {
    const shellEnv = {
      CLOUDFLARE_ACCOUNT_ID: 'shell-account',
      PATH: '/usr/bin',
    };

    expect(buildWranglerEnv(shellEnv, 'worker-token', 'worker-account')).toEqual({
      CLOUDFLARE_ACCOUNT_ID: 'worker-account',
      CLOUDFLARE_API_TOKEN: 'worker-token',
      PATH: '/usr/bin',
    });

    expect(buildWranglerEnv(shellEnv, undefined, 'worker-account')).toEqual({
      CLOUDFLARE_ACCOUNT_ID: 'worker-account',
      PATH: '/usr/bin',
    });

    expect(buildWranglerEnv(shellEnv, 'worker-token')).toEqual({
      CLOUDFLARE_ACCOUNT_ID: 'shell-account',
      CLOUDFLARE_API_TOKEN: 'worker-token',
      PATH: '/usr/bin',
    });

    expect(shellEnv['CLOUDFLARE_ACCOUNT_ID']).toBe('shell-account');

    return;
  });

  it('sets the account id only when it is non-empty and never changes the base env', () => {
    const shellEnv = Object.freeze({
      CLOUDFLARE_ACCOUNT_ID: 'shell-account',
      PATH: '/usr/bin',
    });

    expect(buildWranglerEnv(shellEnv, 'worker-token', '')).toEqual({
      CLOUDFLARE_ACCOUNT_ID: 'shell-account',
      CLOUDFLARE_API_TOKEN: 'worker-token',
      PATH: '/usr/bin',
    });

    expect(buildWranglerEnv(shellEnv, undefined, '')).toEqual(shellEnv);

    expect(shellEnv).toEqual({
      CLOUDFLARE_ACCOUNT_ID: 'shell-account',
      PATH: '/usr/bin',
    });

    return;
  });

  it('stops wrangler dev from binding the worker .env into the local Worker', () => {
    const shellEnv = {
      CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'true',
      PATH: '/usr/bin',
    };

    expect(buildWranglerDevEnv(shellEnv, 'worker-token')).toEqual({
      CLOUDFLARE_API_TOKEN: 'worker-token',
      CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'false',
      PATH: '/usr/bin',
    });

    expect(buildWranglerDevEnv({ PATH: '/usr/bin' }, undefined)).toEqual({
      CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'false',
      PATH: '/usr/bin',
    });

    expect(shellEnv['CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV']).toBe('true');

    return;
  });

  return;
});
