import {
  chmodSync,
  existsSync,
  lstatSync,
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
import { dirname, join, resolve } from 'node:path';

import { Bootstrap } from '@cbnventures/nova/toolkit';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  createWorkerFolder,
  deleteWorkerFolder,
  discoverConfigDirs,
  getDeleteWorkerFolderPrompt,
  getDeployHint,
  getMigrateSkippedMessage,
  getWorkerFolderName,
  hasLegacyRootConfig,
  listWorkerFolders,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
  saveConfig,
} from '../../../cli/commands/config-io.js';
import {
  APP_NAME,
  DEFAULT_WORKER_FOLDER,
  workerFolderNameRule,
} from '../../../lib/item.js';
import { getConfigSamplePath } from '../../../lib/package-runtime.js';
import { configSchema } from '../../../lib/schema.js';

import type {
  Tests_Cli_Commands_ConfigIo_ConfigIo_ConfigHome,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResult,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResult,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_FolderMode,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_StderrSpy,
  Tests_Cli_Commands_ConfigIo_ConfigIo_DerivesAValidWorkerNameFromTheFolderName_FolderPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsTheWorkerFolderNameRule_InvalidName,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_NestedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_PickedDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_PickedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnv,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnvSpy,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerADir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerBDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResult,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResult,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToConfigJson_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToConfigJson_WorkerDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsTheEnvBesideALegacyRootConfig_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_CreatedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Discovered,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Listed,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Parsed,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_RenamedDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_BeforeCheck,
  Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResult,
  Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_NamesTheWorkerFolderInDeployHints_HintConfigPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_NamesTheWorkerFolderInDeployHints_LooseConfigPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalAppData,
  Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalCloudflareToken,
  Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalCwd,
  Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalToken,
  Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalXdg,
  Tests_Cli_Commands_ConfigIo_ConfigIo_RejectsAMissingWorkerFolderWithoutCreatingIt_MissingDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerADir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerBDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerCDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExpectedWorkerDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitResolved,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitTarget,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_WorkerResolved,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_ExpectedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_ResolvedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_SeededMode,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_StderrSpy,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_OriginalNodeOptions,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_OriginalNodeTestKey,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_StderrSpy,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_WorkerDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_Written,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_CreatedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_FolderDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_Listed,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_OutsidePath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_StaleTime,
  Tests_Cli_Commands_ConfigIo_ConfigIo_TempRoot,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_ActivePrompt,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_IdlePrompt,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WorkDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedContent,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedMode,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_SavedMode,
} from '../../../types/tests/cli/commands/config-io.test.d.ts';

/**
 * Tests - CLI - Commands - Config IO - Config IO.
 *
 * @since 2.7.0
 */
describe('configIo', () => {
  let tempRoot: Tests_Cli_Commands_ConfigIo_ConfigIo_TempRoot = '';
  let configHome: Tests_Cli_Commands_ConfigIo_ConfigIo_ConfigHome = '';
  let workDir: Tests_Cli_Commands_ConfigIo_ConfigIo_WorkDir = '';
  let originalCwd: Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalCwd = '';
  let originalXdg: Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalXdg = undefined;
  let originalAppData: Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalAppData = undefined;
  let originalToken: Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalToken = undefined;
  let originalCloudflareToken: Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalCloudflareToken = undefined;

  beforeEach(() => {
    originalCwd = process.cwd();
    originalXdg = process.env['XDG_CONFIG_HOME'];
    originalAppData = process.env['APPDATA'];
    originalToken = process.env['NRP_TEST_ENV_KEY'];
    originalCloudflareToken = process.env['CLOUDFLARE_API_TOKEN'];

    tempRoot = mkdtempSync(join(tmpdir(), 'nrp-config-io-test-'));
    configHome = join(tempRoot, 'xdg-config');
    workDir = join(tempRoot, 'work');

    mkdirSync(workDir, { recursive: true });

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    Reflect.deleteProperty(process.env, 'NRP_TEST_ENV_KEY');
    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

    process.chdir(workDir);

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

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

    if (originalToken === undefined) {
      Reflect.deleteProperty(process.env, 'NRP_TEST_ENV_KEY');
    } else {
      Reflect.set(process.env, 'NRP_TEST_ENV_KEY', originalToken);
    }

    if (originalCloudflareToken === undefined) {
      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    } else {
      Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', originalCloudflareToken);
    }

    if (tempRoot !== '' && existsSync(tempRoot) === true) {
      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('seeds default folder', () => {
    const stderrSpy: Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
    const resolvedPath: Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_ResolvedPath = resolveActiveConfigPath();
    const expectedPath: Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_ExpectedPath = join(configHome, APP_NAME, DEFAULT_WORKER_FOLDER, 'config.json');

    expect(resolvedPath).toBe(expectedPath);

    expect(existsSync(expectedPath)).toBe(true);

    expect(stderrSpy).toHaveBeenCalledWith(`Created worker folder "${DEFAULT_WORKER_FOLDER}" at "${expectedPath}".\n`);

    expect(readFileSync(expectedPath, 'utf-8')).toBe(readFileSync(getConfigSamplePath(), 'utf-8'));

    expect(readdirSync(dirname(expectedPath))).toEqual(['config.json']);

    if (process.platform !== 'win32') {
      const seededMode: Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_SeededMode = statSync(expectedPath)['mode'] % parseInt('1000', 8);

      expect(seededMode).toBe(parseInt('600', 8));
    }

    stderrSpy.mockClear();

    resolveActiveConfigPath();

    expect(stderrSpy).not.toHaveBeenCalled();

    return;
  });

  it('resolves explicit and worker paths', () => {
    const explicitTarget: Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitTarget = join(workDir, 'custom', 'config.json');
    const explicitResolved: Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitResolved = resolveActiveConfigPath(explicitTarget);

    expect(explicitResolved).toBe(resolve(explicitTarget));

    createWorkerFolder('staging-worker');

    const workerResolved: Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_WorkerResolved = resolveActiveConfigPath(undefined, 'staging-worker');
    const expectedWorkerDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExpectedWorkerDir = join(configHome, APP_NAME, 'staging-worker');

    expect(workerResolved).toBe(join(expectedWorkerDir, 'config.json'));

    expect(() => resolveActiveConfigPath(undefined, '../escape')).toThrow('Invalid worker folder name');

    return;
  });

  it('rejects a missing worker folder without creating it', () => {
    const missingDir: Tests_Cli_Commands_ConfigIo_ConfigIo_RejectsAMissingWorkerFolderWithoutCreatingIt_MissingDir = join(configHome, APP_NAME, 'not-created-yet');

    expect(() => resolveActiveConfigPath(undefined, 'not-created-yet')).toThrow('Worker folder "not-created-yet" does not exist. Run "npx ntfy-reverse-proxy worker list".');

    expect(existsSync(missingDir)).toBe(false);

    return;
  });

  it('explains the worker folder name rule', () => {
    const invalidName: Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsTheWorkerFolderNameRule_InvalidName = 'Invalid Name';

    expect(workerFolderNameRule).toContain('64');

    expect(workerFolderNameRule).toContain('Windows');

    expect(() => createWorkerFolder(invalidName)).toThrow(`Invalid worker folder name "${invalidName}". ${workerFolderNameRule}`);

    expect(() => resolveActiveConfigPath(undefined, 'con')).toThrow(`Invalid worker folder name "con". ${workerFolderNameRule}`);

    return;
  });

  it('names the worker folder in deploy hints', () => {
    const hintConfigPath: Tests_Cli_Commands_ConfigIo_ConfigIo_NamesTheWorkerFolderInDeployHints_HintConfigPath = createWorkerFolder('hint-a');
    const looseConfigPath: Tests_Cli_Commands_ConfigIo_ConfigIo_NamesTheWorkerFolderInDeployHints_LooseConfigPath = join(workDir, 'config.json');

    expect(getWorkerFolderName(hintConfigPath)).toBe('hint-a');

    expect(getWorkerFolderName(looseConfigPath)).toBeUndefined();

    expect(getDeployHint(hintConfigPath)).toBe('Run "npx ntfy-reverse-proxy deploy --worker hint-a" to apply.');

    expect(getDeployHint(looseConfigPath)).toBe('Run "npx ntfy-reverse-proxy deploy" to apply.');

    return;
  });

  it('warns about secrets in the delete prompt', () => {
    const idlePrompt: Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_IdlePrompt = getDeleteWorkerFolderPrompt('client-a', false);
    const activePrompt: Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_ActivePrompt = getDeleteWorkerFolderPrompt('client-a', true);

    expect(idlePrompt).toContain('"client-a"');

    expect(idlePrompt).not.toContain('(currently in use)');

    expect(idlePrompt).toContain('.env');

    expect(idlePrompt).toContain('API token');

    expect(idlePrompt).toContain('other secrets');

    expect(idlePrompt).toContain('deployed Worker stays');

    expect(activePrompt).toContain('"client-a" (currently in use)');

    return;
  });

  it('writes config.json readable only by its owner', () => {
    const createdPath: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedPath = createWorkerFolder('mode-a');

    if (process.platform !== 'win32') {
      const createdMode: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedMode = statSync(createdPath)['mode'] % parseInt('1000', 8);

      expect(createdMode).toBe(parseInt('600', 8));
    }

    const createdContent: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedContent = readFileSync(createdPath, 'utf-8');

    writeFileSync(createdPath, '{}\n', { mode: parseInt('644', 8) });

    saveConfig(createdPath, configSchema.parse(JSON.parse(createdContent)));

    if (process.platform !== 'win32') {
      const savedMode: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_SavedMode = statSync(createdPath)['mode'] % parseInt('1000', 8);

      expect(savedMode).toBe(parseInt('600', 8));
    }

    expect(readFileSync(createdPath, 'utf-8')).toBe(createdContent);

    expect(readdirSync(dirname(createdPath))).toEqual(['config.json']);

    return;
  });

  it('creates worker folders readable only by their owner', () => {
    const stderrSpy: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_RootDir = join(configHome, APP_NAME);

    resolveActiveConfigPath();
    createWorkerFolder('private-a');

    rmSync(join(rootDir, DEFAULT_WORKER_FOLDER), {
      recursive: true,
      force: true,
    });

    writeFileSync(join(rootDir, 'config.json'), '{}\n', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'NRP_TEST_ENV_KEY=legacy\n', 'utf-8');

    migrateLegacyRootConfig('private-b');

    expect(existsSync(join(rootDir, 'private-b', 'config.json'))).toBe(true);

    expect(stderrSpy).toHaveBeenCalledTimes(1);

    if (process.platform !== 'win32') {
      for (const folderDir of [
        rootDir,
        join(rootDir, 'private-a'),
        join(rootDir, 'private-b'),
      ]) {
        const folderMode: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_FolderMode = statSync(folderDir)['mode'] % parseInt('1000', 8);

        expect(folderMode).toBe(parseInt('700', 8));
      }
    }

    return;
  });

  it('keeps the mode of a folder picked with config', () => {
    const pickedDir: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_PickedDir = join(workDir, 'picked');

    mkdirSync(pickedDir);
    chmodSync(pickedDir, parseInt('755', 8));

    const pickedPath: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_PickedPath = resolveActiveConfigPath(join(pickedDir, 'config.json'));
    const nestedPath: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_NestedPath = resolveActiveConfigPath(join(pickedDir, 'nested', 'config.json'));

    saveConfig(pickedPath, configSchema.parse(JSON.parse(readFileSync(getConfigSamplePath(), 'utf-8'))));
    saveConfig(nestedPath, configSchema.parse(JSON.parse(readFileSync(getConfigSamplePath(), 'utf-8'))));

    expect(existsSync(pickedPath)).toBe(true);

    expect(existsSync(nestedPath)).toBe(true);

    if (process.platform !== 'win32') {
      expect(statSync(pickedDir)['mode'] % parseInt('1000', 8)).toBe(parseInt('755', 8));

      expect(statSync(dirname(nestedPath))['mode'] % parseInt('1000', 8)).toBe(parseInt('700', 8));
    }

    return;
  });

  it('sweeps stale temp files on the next config write', () => {
    const createdPath: Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_CreatedPath = createWorkerFolder('sweep-a');
    const folderDir: Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_FolderDir = dirname(createdPath);
    const staleTime: Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_StaleTime = new Date(Date.now() - (60 * 60 * 1000));

    const outsidePath: Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_OutsidePath = join(tempRoot, 'outside-secret.txt');

    // ".config.<12 hex>.tmp" is the name older releases used, so it is still swept.
    for (const name of [
      '.config.json.aaaaaaaaaaaa.tmp',
      '.config.aaaaaaaaaaaa.tmp',
      '.config.not-our-name.tmp',
      '.config.json.aaaaaaaaaaaaa.tmp',
      '.config.json.aaaaaaaaaaaa.tmp.bak',
      'x.config.json.aaaaaaaaaaaa.tmp',
      '.env.bbbbbbbbbbbb.tmp',
      'notes.tmp',
    ]) {
      writeFileSync(join(folderDir, name), 'leftover');
      utimesSync(join(folderDir, name), staleTime, staleTime);
    }

    writeFileSync(join(folderDir, '.config.json.cccccccccccc.tmp'), 'in progress');

    // A stale file reached through a symlink named like our temp file is never followed or deleted.
    writeFileSync(outsidePath, 'outside');
    utimesSync(outsidePath, staleTime, staleTime);
    symlinkSync(outsidePath, join(folderDir, '.config.json.dddddddddddd.tmp'));

    saveConfig(createdPath, configSchema.parse(JSON.parse(readFileSync(createdPath, 'utf-8'))));

    const listed: Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_Listed = readdirSync(folderDir).sort();

    expect(listed).toEqual([
      '.config.json.aaaaaaaaaaaa.tmp.bak',
      '.config.json.aaaaaaaaaaaaa.tmp',
      '.config.json.cccccccccccc.tmp',
      '.config.json.dddddddddddd.tmp',
      '.config.not-our-name.tmp',
      '.env.bbbbbbbbbbbb.tmp',
      'config.json',
      'notes.tmp',
      'x.config.json.aaaaaaaaaaaa.tmp',
    ]);

    expect(readFileSync(outsidePath, 'utf-8')).toBe('outside');

    return;
  });

  it('skips node keys from a worker env', () => {
    const originalNodeOptions: Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_OriginalNodeOptions = process.env['NODE_OPTIONS'];
    const originalNodeTestKey: Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_OriginalNodeTestKey = process.env['NODE_NRP_TEST_KEY'];
    const workerDir: Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_WorkerDir = join(configHome, APP_NAME, 'node-keys');
    const stderrSpy: Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    mkdirSync(workerDir, { recursive: true });

    writeFileSync(join(workerDir, '.env'), [
      'NODE_OPTIONS=--require /tmp/attacker-secret.js',
      'NODE_NRP_TEST_KEY=attacker-secret-value',
      'NRP_TEST_ENV_KEY=from-worker',
      '',
    ].join('\n'), 'utf-8');

    Reflect.deleteProperty(process.env, 'NODE_NRP_TEST_KEY');

    try {
      loadEnvForConfig(workerDir);

      expect(process.env['NRP_TEST_ENV_KEY']).toBe('from-worker');

      expect(process.env['NODE_OPTIONS']).toBe(originalNodeOptions);

      expect(process.env['NODE_NRP_TEST_KEY']).toBeUndefined();

      expect(stderrSpy).toHaveBeenCalledTimes(2);

      expect(stderrSpy).toHaveBeenCalledWith(`Skipped NODE_OPTIONS in "${join(workerDir, '.env')}". The CLI doesn't load NODE_* keys from a worker .env.\n`);

      expect(stderrSpy).toHaveBeenCalledWith(`Skipped NODE_NRP_TEST_KEY in "${join(workerDir, '.env')}". The CLI doesn't load NODE_* keys from a worker .env.\n`);

      const written: Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_Written = stderrSpy.mock.calls.map((call) => String(call[0])).join('');

      expect(written).not.toContain('attacker-secret');
    } finally {
      if (originalNodeOptions === undefined) {
        Reflect.deleteProperty(process.env, 'NODE_OPTIONS');
      } else {
        Reflect.set(process.env, 'NODE_OPTIONS', originalNodeOptions);
      }

      if (originalNodeTestKey === undefined) {
        Reflect.deleteProperty(process.env, 'NODE_NRP_TEST_KEY');
      } else {
        Reflect.set(process.env, 'NODE_NRP_TEST_KEY', originalNodeTestKey);
      }
    }

    return;
  });

  it('derives a valid worker name from the folder name', () => {
    for (const folderCase of [
      [
        'client_b',
        'client-b',
      ],
      [
        'edge-',
        'edge',
      ],
      [
        'a_b__-',
        'a-b',
      ],
    ]) {
      const folderPath: Tests_Cli_Commands_ConfigIo_ConfigIo_DerivesAValidWorkerNameFromTheFolderName_FolderPath = createWorkerFolder(folderCase[0] ?? '');

      expect(configSchema.parse(JSON.parse(readFileSync(folderPath, 'utf-8')))['settings']['worker_name']).toBe(folderCase[1]);
    }

    return;
  });

  it('keeps track of keys loaded before an env file fails', () => {
    const workerADir: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerADir = join(configHome, APP_NAME, 'worker-a');
    const workerBDir: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerBDir = join(configHome, APP_NAME, 'worker-b');
    const loadEnv: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnv = Bootstrap['loadEnv'].bind(Bootstrap);

    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });

    writeFileSync(join(workerADir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

    const loadEnvSpy: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnvSpy = vi.spyOn(Bootstrap, 'loadEnv').mockImplementation((directory) => {
      loadEnv(directory);

      if (directory === workerADir) {
        throw new Error('Unreadable .env file.');
      }

      return;
    });

    try {
      expect(() => loadEnvForConfig(workerADir)).toThrow('Unreadable .env file.');

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-a-token');

      loadEnvSpy.mockRestore();

      loadEnvForConfig(workerBDir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();
    } finally {
      loadEnvSpy.mockRestore();
    }

    return;
  });

  it('manages worker folders', () => {
    const createdPath: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_CreatedPath = createWorkerFolder('client-a');
    const parsed: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Parsed = JSON.parse(readFileSync(createdPath, 'utf-8')) as Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Parsed;

    expect(createdPath).toBe(join(configHome, APP_NAME, 'client-a', 'config.json'));

    expect(parsed['settings']['worker_name']).toBe('client-a');

    expect(() => createWorkerFolder('client-a')).toThrow('already has a "config.json"');

    expect(() => createWorkerFolder('Bad Name')).toThrow('Invalid worker folder name');

    const listed: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Listed = listWorkerFolders();

    expect(listed).toEqual([join(configHome, APP_NAME, 'client-a')]);

    const discovered: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Discovered = discoverConfigDirs();

    expect(discovered).toContain(join(configHome, APP_NAME, 'client-a'));

    writeFileSync(join(configHome, APP_NAME, 'client-a', '.env'), 'CLOUDFLARE_API_TOKEN=client-token\n', 'utf-8');

    const renamedDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_RenamedDir = renameWorkerFolder('client-a', 'client-b');

    expect(renamedDir).toBe(join(configHome, APP_NAME, 'client-b'));

    expect(existsSync(join(renamedDir, 'config.json'))).toBe(true);

    expect(readFileSync(join(renamedDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=client-token\n');

    expect(existsSync(join(configHome, APP_NAME, 'client-a'))).toBe(false);

    deleteWorkerFolder('client-b');

    expect(existsSync(renamedDir)).toBe(false);

    expect(existsSync(join(renamedDir, '.env'))).toBe(false);

    expect(listWorkerFolders()).toEqual([]);

    return;
  });

  it('leaves every old file when the target folder has a config or env', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_RootDir = join(configHome, APP_NAME);
    const alphaDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaDir = dirname(createWorkerFolder('alpha'));
    const betaDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaDir = join(rootDir, 'beta');

    mkdirSync(join(rootDir, '.wrangler'), { recursive: true });
    writeFileSync(join(rootDir, 'config.json'), '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');
    writeFileSync(join(rootDir, 'wrangler.toml'), 'name = "legacy"\n', 'utf-8');

    const alphaResult: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResult = migrateLegacyRootConfig('alpha');

    expect(alphaResult['moved']).toEqual([]);

    expect(alphaResult['skipped']).toEqual([
      'config.json',
      '.env',
      'wrangler.toml',
      '.wrangler',
    ]);

    expect(alphaResult['takenEntries']).toEqual(['config.json']);

    expect(existsSync(join(alphaDir, '.env'))).toBe(false);

    expect(getMigrateSkippedMessage(alphaResult)).toBe(`Left config.json, .env, wrangler.toml and .wrangler in "${rootDir}" because "${alphaDir}" already has a config.json.`);

    mkdirSync(betaDir, { recursive: true });
    writeFileSync(join(betaDir, '.env'), 'CLOUDFLARE_API_TOKEN=beta\n', 'utf-8');
    rmSync(join(rootDir, 'wrangler.toml'));
    rmSync(join(rootDir, '.wrangler'), {
      recursive: true,
      force: true,
    });

    const betaResult: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResult = migrateLegacyRootConfig('beta');

    expect(betaResult['moved']).toEqual([]);

    expect(betaResult['takenEntries']).toEqual(['.env']);

    expect(existsSync(join(betaDir, 'config.json'))).toBe(false);

    expect(readFileSync(join(betaDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=beta\n');

    expect(readFileSync(join(rootDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=legacy\n');

    expect(getMigrateSkippedMessage(betaResult)).toBe(`Left config.json and .env in "${rootDir}" because "${betaDir}" already has a .env.`);

    writeFileSync(join(betaDir, 'config.json'), '{}', 'utf-8');

    expect(getMigrateSkippedMessage(migrateLegacyRootConfig('beta'))).toBe(`Left config.json and .env in "${rootDir}" because "${betaDir}" already has a config.json and a .env.`);

    return;
  });

  it('counts a dangling symlink in the target folder as taken', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_RootDir = join(configHome, APP_NAME);
    const gammaDir: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaDir = join(rootDir, 'gamma');
    const deltaDir: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaDir = join(rootDir, 'delta');

    mkdirSync(gammaDir, { recursive: true });
    mkdirSync(deltaDir, { recursive: true });
    writeFileSync(join(rootDir, 'config.json'), '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');
    symlinkSync(join(tempRoot, 'missing-config.json'), join(gammaDir, 'config.json'));
    symlinkSync(join(tempRoot, 'missing.env'), join(deltaDir, '.env'));

    const gammaResult: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResult = migrateLegacyRootConfig('gamma');
    const deltaResult: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResult = migrateLegacyRootConfig('delta');

    expect(gammaResult['moved']).toEqual([]);

    expect(gammaResult['takenEntries']).toEqual(['config.json']);

    expect(deltaResult['moved']).toEqual([]);

    expect(deltaResult['takenEntries']).toEqual(['.env']);

    expect(lstatSync(join(gammaDir, 'config.json')).isSymbolicLink()).toBe(true);

    expect(lstatSync(join(deltaDir, '.env')).isSymbolicLink()).toBe(true);

    expect(existsSync(join(gammaDir, '.env'))).toBe(false);

    expect(readFileSync(join(rootDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=legacy\n');

    expect(readFileSync(join(rootDir, 'config.json'), 'utf-8')).toBe('{}');

    return;
  });

  it('migrates legacy root', () => {
    const beforeCheck: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_BeforeCheck = hasLegacyRootConfig();

    expect(beforeCheck).toBe(false);

    expect(existsSync(join(configHome, APP_NAME))).toBe(false);

    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_RootDir = join(configHome, APP_NAME);

    mkdirSync(join(rootDir, '.wrangler'), { recursive: true });
    writeFileSync(join(rootDir, 'config.json'), '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=test\n', 'utf-8');
    writeFileSync(join(rootDir, 'wrangler.toml'), 'name = "legacy"\n', 'utf-8');
    writeFileSync(join(rootDir, '.wrangler', 'state.txt'), 'ok', 'utf-8');

    expect(hasLegacyRootConfig()).toBe(true);

    const migrateResult: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResult = migrateLegacyRootConfig();

    expect(migrateResult['targetPath']).toBe(join(rootDir, DEFAULT_WORKER_FOLDER));

    expect(migrateResult['moved']).toEqual([
      'config.json',
      '.env',
      'wrangler.toml',
      '.wrangler',
    ]);

    expect(migrateResult['skipped']).toEqual([]);

    expect(hasLegacyRootConfig()).toBe(false);

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, 'config.json'))).toBe(true);

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, '.env'))).toBe(true);

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, 'wrangler.toml'))).toBe(true);

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, '.wrangler', 'state.txt'))).toBe(true);

    return;
  });

  it('loads only the env next to config.json', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToConfigJson_RootDir = join(configHome, APP_NAME);
    const workerDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToConfigJson_WorkerDir = join(rootDir, 'prod');

    mkdirSync(workerDir, { recursive: true });
    writeFileSync(join(rootDir, '.env'), 'NRP_TEST_ENV_KEY=from-root\n', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'NRP_TEST_ENV_KEY=from-cwd\n', 'utf-8');

    loadEnvForConfig(workerDir);

    expect(process.env['NRP_TEST_ENV_KEY']).toBeUndefined();

    writeFileSync(join(workerDir, '.env'), 'NRP_TEST_ENV_KEY=from-worker\n', 'utf-8');

    loadEnvForConfig(workerDir);

    expect(process.env['NRP_TEST_ENV_KEY']).toBe('from-worker');

    return;
  });

  it('loads the env beside a legacy root config', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsTheEnvBesideALegacyRootConfig_RootDir = join(configHome, APP_NAME);

    mkdirSync(rootDir, { recursive: true });
    writeFileSync(join(rootDir, 'config.json'), '{}\n', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'NRP_TEST_ENV_KEY=from-root-sibling\n', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'NRP_TEST_ENV_KEY=from-cwd\n', 'utf-8');

    loadEnvForConfig(rootDir);

    expect(process.env['NRP_TEST_ENV_KEY']).toBe('from-root-sibling');

    return;
  });

  it('resets previous worker env on switch', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_RootDir = join(configHome, APP_NAME);
    const workerADir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerADir = join(rootDir, 'worker-a');
    const workerBDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerBDir = join(rootDir, 'worker-b');
    const workerCDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerCDir = join(rootDir, 'worker-c');

    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });
    mkdirSync(workerCDir, { recursive: true });

    writeFileSync(join(workerADir, '.env'), [
      'CLOUDFLARE_API_TOKEN=token-worker-a',
      'NRP_TEST_ENV_KEY=from-worker-a',
      '',
    ].join('\n'), 'utf-8');
    writeFileSync(join(workerCDir, '.env'), 'CLOUDFLARE_API_TOKEN=token-worker-c\n', 'utf-8');

    loadEnvForConfig(workerADir);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('token-worker-a');

    expect(process.env['NRP_TEST_ENV_KEY']).toBe('from-worker-a');

    // Switching to Worker B (no .env) must not leak Worker A's env keys.
    loadEnvForConfig(workerBDir);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

    expect(process.env['NRP_TEST_ENV_KEY']).toBeUndefined();

    // Switching to Worker C loads Worker C's token cleanly.
    loadEnvForConfig(workerCDir);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('token-worker-c');

    // Pre-existing shell environment variables are preserved across worker switches.
    loadEnvForConfig(workerBDir);

    Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', 'shell-token');

    loadEnvForConfig(workerADir);
    loadEnvForConfig(workerBDir);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('shell-token');

    return;
  });

  return;
});
