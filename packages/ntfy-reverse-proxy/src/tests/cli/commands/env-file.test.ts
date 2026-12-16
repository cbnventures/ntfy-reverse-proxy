import {
  existsSync,
  mkdirSync,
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

import { Bootstrap } from '@cbnventures/nova/toolkit';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { readEnvValue, writeEnvValue } from '../../../cli/commands/env-file.js';
import { APP_NAME } from '../../../lib/item.js';

import type {
  Tests_Cli_Commands_EnvFile_EnvFile_ConfigRoot,
  Tests_Cli_Commands_EnvFile_EnvFile_OriginalAppData,
  Tests_Cli_Commands_EnvFile_EnvFile_OriginalShellValue,
  Tests_Cli_Commands_EnvFile_EnvFile_OriginalXdg,
  Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_CaseDir,
  Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_Cases,
  Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_NovaValue,
  Tests_Cli_Commands_EnvFile_EnvFile_ReadsTheEnvBesideConfigJsonBeforeTheShell_EnvPath,
  Tests_Cli_Commands_EnvFile_EnvFile_RemindsOnceAboutAKeyLeftInTheSharedEnv_StderrSpy,
  Tests_Cli_Commands_EnvFile_EnvFile_RemindsOnceAboutAKeyLeftInTheSharedEnv_Written,
  Tests_Cli_Commands_EnvFile_EnvFile_ReplacesAnIndentedKeyInPlace_EnvPath,
  Tests_Cli_Commands_EnvFile_EnvFile_StaysQuietWhenTheWorkerEnvHasTheKey_StderrSpy,
  Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_Listed,
  Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_NewDir,
  Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_OutsidePath,
  Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_StaleTime,
  Tests_Cli_Commands_EnvFile_EnvFile_TempRoot,
  Tests_Cli_Commands_EnvFile_EnvFile_TestKey,
  Tests_Cli_Commands_EnvFile_EnvFile_WorkerDir,
  Tests_Cli_Commands_EnvFile_EnvFile_WritesInPlaceWithReplacementPatternsLiterally_EnvPath,
} from '../../../types/tests/cli/commands/env-file.test.d.ts';

/**
 * Tests - CLI - Commands - Env File - Env File.
 *
 * @since 2.7.0
 */
describe('envFile', () => {
  const testKey: Tests_Cli_Commands_EnvFile_EnvFile_TestKey = 'NRP_ENV_FILE_TEST_KEY';

  let tempRoot: Tests_Cli_Commands_EnvFile_EnvFile_TempRoot = '';
  let configRoot: Tests_Cli_Commands_EnvFile_EnvFile_ConfigRoot = '';
  let workerDir: Tests_Cli_Commands_EnvFile_EnvFile_WorkerDir = '';
  let originalXdg: Tests_Cli_Commands_EnvFile_EnvFile_OriginalXdg = undefined;
  let originalAppData: Tests_Cli_Commands_EnvFile_EnvFile_OriginalAppData = undefined;
  let originalShellValue: Tests_Cli_Commands_EnvFile_EnvFile_OriginalShellValue = undefined;

  beforeEach(() => {
    originalXdg = process.env['XDG_CONFIG_HOME'];
    originalAppData = process.env['APPDATA'];
    originalShellValue = process.env[testKey];

    tempRoot = mkdtempSync(join(tmpdir(), 'nrp-env-file-test-'));
    configRoot = join(tempRoot, 'xdg-config', APP_NAME);
    workerDir = join(configRoot, 'alpha');

    mkdirSync(workerDir, { recursive: true });

    Reflect.set(process.env, 'XDG_CONFIG_HOME', join(tempRoot, 'xdg-config'));
    Reflect.set(process.env, 'APPDATA', join(tempRoot, 'xdg-config'));

    Reflect.deleteProperty(process.env, testKey);

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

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

    if (originalShellValue === undefined) {
      Reflect.deleteProperty(process.env, testKey);
    } else {
      Reflect.set(process.env, testKey, originalShellValue);
    }

    if (existsSync(tempRoot) === true) {
      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('reads the env beside config.json before the shell', () => {
    const envPath: Tests_Cli_Commands_EnvFile_EnvFile_ReadsTheEnvBesideConfigJsonBeforeTheShell_EnvPath = join(workerDir, '.env');

    writeFileSync(envPath, [
      `# ${testKey}=commented`,
      `OLD_${testKey}=look-alike`,
      `${testKey}="file-value"`,
      '',
    ].join('\n'), 'utf-8');

    Reflect.set(process.env, testKey, ' shell-value ');

    expect(readEnvValue(testKey, workerDir)).toBe('file-value');

    rmSync(envPath);

    expect(readEnvValue(testKey, workerDir)).toBe('shell-value');

    Reflect.deleteProperty(process.env, testKey);

    expect(readEnvValue(testKey, workerDir)).toBeUndefined();

    return;
  });

  it('writes in place with replacement patterns literally', () => {
    const envPath: Tests_Cli_Commands_EnvFile_EnvFile_WritesInPlaceWithReplacementPatternsLiterally_EnvPath = join(workerDir, '.env');

    writeFileSync(envPath, [
      `${testKey}=old`,
      'OTHER_VAR=hello',
      '',
    ].join('\n'), { mode: parseInt('644', 8) });

    writeEnvValue(testKey, 'a$&b$1c$$d', workerDir);

    expect(readFileSync(envPath, 'utf-8')).toBe([
      `${testKey}=a$&b$1c$$d`,
      'OTHER_VAR=hello',
      '',
    ].join('\n'));

    writeEnvValue('NEW_VAR', 'x', workerDir);

    expect(readFileSync(envPath, 'utf-8')).toBe([
      `${testKey}=a$&b$1c$$d`,
      'OTHER_VAR=hello',
      'NEW_VAR=x',
      '',
    ].join('\n'));

    if (process.platform !== 'win32') {
      expect(statSync(envPath)['mode'].toString(8).slice(-3)).toBe('600');
    }

    expect(readdirSync(workerDir)).toEqual(['.env']);

    return;
  });

  it('replaces an indented key in place', () => {
    const envPath: Tests_Cli_Commands_EnvFile_EnvFile_ReplacesAnIndentedKeyInPlace_EnvPath = join(workerDir, '.env');

    writeFileSync(envPath, [
      `  ${testKey}=old`,
      'OTHER_VAR=hello',
      '',
    ].join('\n'), 'utf-8');

    expect(readEnvValue(testKey, workerDir)).toBe('old');

    writeEnvValue(testKey, 'new', workerDir);

    expect(readFileSync(envPath, 'utf-8')).toBe([
      `${testKey}=new`,
      'OTHER_VAR=hello',
      '',
    ].join('\n'));

    expect(readEnvValue(testKey, workerDir)).toBe('new');

    return;
  });

  it('parses values the same way as Nova loadEnv', () => {
    const cases: Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_Cases = [
      [
        `export ${testKey}=exported-token`,
        undefined,
      ],
      [
        `${testKey}=plain-token # note`,
        'plain-token # note',
      ],
      [
        `${testKey}="has # hash" # note`,
        'has # hash',
      ],
      [
        `${testKey}='single # hash'`,
        'single # hash',
      ],
      [
        `${testKey}="say \\"hi\\" \\\\ done"`,
        'say "hi" \\ done',
      ],
      [
        `${testKey}="unterminated`,
        undefined,
      ],
      [
        `${testKey}="quoted" trailing`,
        undefined,
      ],
      [
        `  ${testKey}=indented  `,
        'indented',
      ],
      [
        [
          `${testKey}=first`,
          `${testKey}=second`,
        ].join('\r\n'),
        'first',
      ],
    ];

    for (const testCase of cases) {
      const caseDir: Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_CaseDir = join(tempRoot, `case-${String(cases.indexOf(testCase))}`);

      mkdirSync(caseDir, { recursive: true });
      writeFileSync(join(caseDir, '.env'), `${testCase[0]}\n`, 'utf-8');

      Reflect.deleteProperty(process.env, testKey);

      Bootstrap.loadEnv(caseDir);

      const novaValue: Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_NovaValue = process.env[testKey];

      Reflect.deleteProperty(process.env, testKey);

      expect(readEnvValue(testKey, caseDir)).toBe(testCase[1]);

      expect(readEnvValue(testKey, caseDir)).toBe(novaValue);
    }

    return;
  });

  it('sweeps stale temp files on the next write', () => {
    const staleTime: Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_StaleTime = new Date(Date.now() - (60 * 60 * 1000));

    const outsidePath: Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_OutsidePath = join(tempRoot, 'outside-secret.txt');

    for (const name of [
      '.env.aaaaaaaaaaaa.tmp',
      '.env.not-our-name.tmp',
      '.env.aaaaaaaaaaaaa.tmp',
      '.env.aaaaaaaaaaaa.tmp.bak',
      'x.env.aaaaaaaaaaaa.tmp',
      '.config.bbbbbbbbbbbb.tmp',
      'notes.tmp',
    ]) {
      writeFileSync(join(workerDir, name), 'leftover');
      utimesSync(join(workerDir, name), staleTime, staleTime);
    }

    writeFileSync(join(workerDir, '.env.cccccccccccc.tmp'), 'in progress');

    // A stale file reached through a symlink named like our temp file is never followed or deleted.
    writeFileSync(outsidePath, 'outside');
    utimesSync(outsidePath, staleTime, staleTime);
    symlinkSync(outsidePath, join(workerDir, '.env.dddddddddddd.tmp'));

    writeEnvValue(testKey, 'value', workerDir);

    const listed: Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_Listed = readdirSync(workerDir).sort();

    expect(listed).toEqual([
      '.config.bbbbbbbbbbbb.tmp',
      '.env',
      '.env.aaaaaaaaaaaa.tmp.bak',
      '.env.aaaaaaaaaaaaa.tmp',
      '.env.cccccccccccc.tmp',
      '.env.dddddddddddd.tmp',
      '.env.not-our-name.tmp',
      'notes.tmp',
      'x.env.aaaaaaaaaaaa.tmp',
    ]);

    expect(readFileSync(outsidePath, 'utf-8')).toBe('outside');

    const newDir: Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_NewDir = join(configRoot, 'beta');

    writeEnvValue(testKey, 'value', newDir);

    if (process.platform !== 'win32') {
      expect(statSync(newDir)['mode'].toString(8).slice(-3)).toBe('700');
    }

    return;
  });

  it('reminds once about a key left in the shared env', () => {
    const stderrSpy: Tests_Cli_Commands_EnvFile_EnvFile_RemindsOnceAboutAKeyLeftInTheSharedEnv_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    writeFileSync(join(configRoot, '.env'), `${testKey}=shared-secret-value\n`, 'utf-8');

    expect(readEnvValue(testKey, workerDir)).toBeUndefined();

    readEnvValue(testKey, workerDir);

    expect(stderrSpy).toHaveBeenCalledTimes(1);

    expect(stderrSpy).toHaveBeenCalledWith(`${testKey} is in "${join(configRoot, '.env')}", which isn't read for this Worker anymore. Move it into "${join(workerDir, '.env')}".\n`);

    const written: Tests_Cli_Commands_EnvFile_EnvFile_RemindsOnceAboutAKeyLeftInTheSharedEnv_Written = stderrSpy.mock.calls.map((call) => String(call[0])).join('');

    expect(written).not.toContain('shared-secret-value');

    return;
  });

  it('stays quiet when the worker env has the key', () => {
    const stderrSpy: Tests_Cli_Commands_EnvFile_EnvFile_StaysQuietWhenTheWorkerEnvHasTheKey_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    writeFileSync(join(configRoot, '.env'), `${testKey}=shared\n`, 'utf-8');
    writeFileSync(join(workerDir, '.env'), `${testKey}=worker\n`, 'utf-8');

    expect(readEnvValue(testKey, workerDir)).toBe('worker');

    rmSync(join(workerDir, '.env'));

    expect(readEnvValue(testKey, configRoot)).toBe('shared');

    expect(stderrSpy).not.toHaveBeenCalled();

    return;
  });

  return;
});
