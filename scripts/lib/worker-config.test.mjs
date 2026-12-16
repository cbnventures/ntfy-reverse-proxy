import {
  mkdirSync,
  mkdtempSync,
  realpathSync,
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

import { workerFolderNameRule } from '../../packages/ntfy-reverse-proxy/src/lib/item.js';
import {
  findConfigPaths,
  parseConfigArgs,
  selectConfigPath,
  WORKER_FOLDER_NAME_RULE,
} from './worker-config.mjs';

/**
 * Lib - Worker Config - Worker Config.
 *
 * The dev scripts pick config.json the way the CLI does: --config, then
 * --worker, then the working directory, project root, shared folder, and
 * worker folders in that order.
 *
 * @since 0.0.0
 */
describe('Worker config', () => {
  const appName = 'ntfy-reverse-proxy';

  let tempRoot = '';
  let configRoot = '';
  let workDir = '';
  let originalCwd = '';
  let originalXdg = /** @type {string | undefined} */ (undefined);
  let originalAppData = /** @type {string | undefined} */ (undefined);

  /**
   * Lib - Worker Config - Make Worker.
   *
   * Creates a worker folder with an empty config.json so selection has
   * something real on disk to find.
   *
   * @param {string} name - Name.
   *
   * @returns {string}
   *
   * @since 0.0.0
   */
  const makeWorker = (name) => {
    const folderDir = join(configRoot, name);

    mkdirSync(folderDir, { recursive: true });
    writeFileSync(join(folderDir, 'config.json'), '{}', 'utf-8');

    return join(folderDir, 'config.json');
  };

  beforeEach(() => {
    originalCwd = process.cwd();
    originalXdg = process.env['XDG_CONFIG_HOME'];
    originalAppData = process.env['APPDATA'];

    tempRoot = realpathSync(mkdtempSync(join(tmpdir(), 'nrp-worker-config-test-')));
    configRoot = join(tempRoot, 'xdg-config', appName);
    workDir = join(tempRoot, 'work');

    mkdirSync(workDir, { recursive: true });

    Reflect.set(process.env, 'XDG_CONFIG_HOME', join(tempRoot, 'xdg-config'));
    Reflect.set(process.env, 'APPDATA', join(tempRoot, 'xdg-config'));

    process.chdir(workDir);

    return;
  });

  afterEach(() => {
    process.chdir(originalCwd);

    if (originalXdg === undefined) {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    } else {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdg);
    }

    if (originalAppData === undefined) {
      Reflect.deleteProperty(process.env, 'APPDATA');
    } else {
      Reflect.set(process.env, 'APPDATA', originalAppData);
    }

    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('reads --worker, -w, --config, and -c in both spellings', () => {
    expect(parseConfigArgs([
      '--worker',
      'alpha',
    ])).toEqual({ worker: 'alpha' });

    expect(parseConfigArgs([
      '-w',
      'beta',
    ])).toEqual({ worker: 'beta' });

    expect(parseConfigArgs([
      '--worker=gamma',
      '--config=/tmp/x.json',
    ])).toEqual({
      worker: 'gamma',
      config: '/tmp/x.json',
    });

    expect(parseConfigArgs([
      '-c',
      'here.json',
    ])).toEqual({ config: 'here.json' });

    expect(parseConfigArgs([])).toEqual({});

    expect(() => parseConfigArgs(['--worker'])).toThrow('"--worker" needs a value.');

    expect(() => parseConfigArgs(['--bogus'])).toThrow('Unknown option "--bogus".');

    return;
  });

  it('finds worker folders after the working directory and shared folder', () => {
    const betaPath = makeWorker('beta');
    const alphaPath = makeWorker('alpha');

    mkdirSync(join(configRoot, 'empty'), { recursive: true });

    expect(findConfigPaths(Bootstrap, appName)).toEqual([
      alphaPath,
      betaPath,
    ]);

    writeFileSync(join(workDir, 'config.json'), '{}', 'utf-8');
    writeFileSync(join(configRoot, 'config.json'), '{}', 'utf-8');

    expect(findConfigPaths(Bootstrap, appName)).toEqual([
      join(workDir, 'config.json'),
      join(configRoot, 'config.json'),
      alphaPath,
      betaPath,
    ]);

    return;
  });

  it('selects by --config, then --worker, then the first found', () => {
    const alphaPath = makeWorker('alpha');
    const betaPath = makeWorker('beta');
    const customPath = join(workDir, 'custom.json');

    writeFileSync(customPath, '{}', 'utf-8');

    expect(selectConfigPath(Bootstrap, appName, {})).toBe(alphaPath);

    expect(selectConfigPath(Bootstrap, appName, { worker: 'beta' })).toBe(betaPath);

    expect(selectConfigPath(Bootstrap, appName, {
      worker: 'beta',
      config: 'custom.json',
    })).toBe(customPath);

    return;
  });

  it('explains a bad or missing worker folder in plain words', () => {
    makeWorker('alpha');

    expect(() => selectConfigPath(Bootstrap, appName, { worker: 'Bad Name' })).toThrow(`Invalid worker folder name "Bad Name". ${WORKER_FOLDER_NAME_RULE}`);

    expect(() => selectConfigPath(Bootstrap, appName, { worker: 'missing' })).toThrow('Worker folder "missing" does not exist. Run "npx ntfy-reverse-proxy worker list".');

    expect(() => selectConfigPath(Bootstrap, appName, { config: 'nope.json' })).toThrow(`No config.json at "${join(workDir, 'nope.json')}".`);

    return;
  });

  it('returns undefined when no config.json exists anywhere', () => {
    expect(selectConfigPath(Bootstrap, appName, {})).toBeUndefined();

    return;
  });

  it('uses the same folder name rule as the CLI', () => {
    expect(WORKER_FOLDER_NAME_RULE).toBe(workerFolderNameRule);

    return;
  });

  return;
});
