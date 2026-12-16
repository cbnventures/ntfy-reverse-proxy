import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { Logger } from '@cbnventures/nova/toolkit';
import prompts from 'prompts';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { createWorkerFolder } from '../../cli/commands/config-io.js';
import { createProgram } from '../../cli/index.js';
import {
  APP_NAME,
  DEFAULT_WORKER_FOLDER,
  workerFolderNameRule,
} from '../../lib/item.js';

import type {
  Tests_Cli_Index_CliWorker_AddsTheWorkerFlagToDeployHints_InfoSpy,
  Tests_Cli_Index_CliWorker_ConfigHome,
  Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Command,
  Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Pending,
  Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Program,
  Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Texts,
  Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_Args,
  Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_Commands,
  Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_ErrorSpy,
  Tests_Cli_Index_CliWorker_HandlesEdgeCases_ErrorSpy,
  Tests_Cli_Index_CliWorker_HandlesEdgeCases_InfoSpy,
  Tests_Cli_Index_CliWorker_HandlesEdgeCases_InvalidConfigPath,
  Tests_Cli_Index_CliWorker_HandlesEdgeCases_RootDir,
  Tests_Cli_Index_CliWorker_HandlesEdgeCases_WarnSpy,
  Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_AlphaConfigPath,
  Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_BetaConfigPath,
  Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_StdoutSpy,
  Tests_Cli_Index_CliWorker_ManagesFolders_InfoSpy,
  Tests_Cli_Index_CliWorker_ManagesFolders_StdoutSpy,
  Tests_Cli_Index_CliWorker_MigratesLegacyRoot_InfoSpy,
  Tests_Cli_Index_CliWorker_MigratesLegacyRoot_RootDir,
  Tests_Cli_Index_CliWorker_NotesWhichWorkerFolderIsUsedWhenSeveralExist_AlphaConfigPath,
  Tests_Cli_Index_CliWorker_NotesWhichWorkerFolderIsUsedWhenSeveralExist_StderrSpy,
  Tests_Cli_Index_CliWorker_OriginalAppData,
  Tests_Cli_Index_CliWorker_OriginalCwd,
  Tests_Cli_Index_CliWorker_OriginalExitCode,
  Tests_Cli_Index_CliWorker_OriginalXdg,
  Tests_Cli_Index_CliWorker_PrevalidatesDelete_ErrorSpy,
  Tests_Cli_Index_CliWorker_RejectsAMistypedWorkerFolder_ErrorSpy,
  Tests_Cli_Index_CliWorker_TempRoot,
  Tests_Cli_Index_CliWorker_UsesTheEnvNextToAConfigPath_CustomConfigPath,
  Tests_Cli_Index_CliWorker_UsesTheEnvNextToAConfigPath_CustomDir,
  Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_OriginalIsTty,
  Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptMessage,
  Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptQuestion,
  Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptsMock,
  Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_WarnSpy,
  Tests_Cli_Index_CliWorker_WorkDir,
  Tests_Cli_Index_Prompts_PromptsDefault,
} from '../../types/tests/cli/index.test.d.ts';

vi.mock('prompts', () => {
  const promptsDefault: Tests_Cli_Index_Prompts_PromptsDefault = vi.fn();

  return {
    default: promptsDefault,
  };
});

/**
 * Tests - CLI - Worker.
 *
 * @since 2.7.0
 */
describe('cliWorker', () => {
  let tempRoot: Tests_Cli_Index_CliWorker_TempRoot = '';
  let configHome: Tests_Cli_Index_CliWorker_ConfigHome = '';
  let workDir: Tests_Cli_Index_CliWorker_WorkDir = '';
  let originalCwd: Tests_Cli_Index_CliWorker_OriginalCwd = '';
  let originalXdg: Tests_Cli_Index_CliWorker_OriginalXdg = undefined;
  let originalAppData: Tests_Cli_Index_CliWorker_OriginalAppData = undefined;
  let originalExitCode: Tests_Cli_Index_CliWorker_OriginalExitCode = undefined;

  beforeEach(() => {
    originalCwd = process.cwd();
    originalXdg = process.env['XDG_CONFIG_HOME'];
    originalAppData = process.env['APPDATA'];
    originalExitCode = process.exitCode;

    tempRoot = mkdtempSync(join(tmpdir(), 'nrp-cli-index-test-'));
    configHome = join(tempRoot, 'xdg-config');
    workDir = join(tempRoot, 'work');

    mkdirSync(workDir, { recursive: true });

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    process.chdir(workDir);
    process.exitCode = undefined;

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    process.chdir(originalCwd);
    process.exitCode = originalExitCode;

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

    if (tempRoot !== '' && existsSync(tempRoot) === true) {
      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('manages folders', async () => {
    const infoSpy: Tests_Cli_Index_CliWorker_ManagesFolders_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const stdoutSpy: Tests_Cli_Index_CliWorker_ManagesFolders_StdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'create',
      'alpha',
    ]);

    expect(existsSync(join(configHome, APP_NAME, 'alpha', 'config.json'))).toBe(true);

    expect(process.exitCode).toBeUndefined();

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'list',
    ]);

    expect(stdoutSpy).toHaveBeenCalledWith(`alpha  ${join(configHome, APP_NAME, 'alpha')}  (current)\n`);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'validate',
      '--worker',
      'alpha',
    ]);

    expect(infoSpy).toHaveBeenCalledWith('Config is valid.');

    expect(process.exitCode).toBeUndefined();

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'rename',
      'alpha',
      'beta',
    ]);

    expect(existsSync(join(configHome, APP_NAME, 'beta', 'config.json'))).toBe(true);

    expect(existsSync(join(configHome, APP_NAME, 'alpha'))).toBe(false);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'delete',
      'beta',
      '--yes',
    ]);

    expect(existsSync(join(configHome, APP_NAME, 'beta'))).toBe(false);

    expect(process.exitCode).toBeUndefined();

    return;
  });

  it('migrates legacy root', async () => {
    const infoSpy: Tests_Cli_Index_CliWorker_MigratesLegacyRoot_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const rootDir: Tests_Cli_Index_CliWorker_MigratesLegacyRoot_RootDir = join(configHome, APP_NAME);

    mkdirSync(rootDir, { recursive: true });
    writeFileSync(join(rootDir, 'config.json'), '{}', 'utf-8');

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'migrate',
    ]);

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, 'config.json'))).toBe(true);

    expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('Moved config.json'));

    return;
  });

  it('prevalidates delete', async () => {
    const errorSpy: Tests_Cli_Index_CliWorker_PrevalidatesDelete_ErrorSpy = vi.spyOn(Logger, 'error').mockImplementation(() => undefined);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'delete',
      'nonexistent',
    ]);

    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Worker folder "nonexistent" does not exist.'));

    expect(process.exitCode).toBe(1);

    return;
  });

  it('explains a bad worker folder name in plain words', async () => {
    const errorSpy: Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_ErrorSpy = vi.spyOn(Logger, 'error').mockImplementation(() => undefined);
    const commands: Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_Commands = [
      [
        'rename',
        'Bad Name',
        'alpha',
      ],
      [
        'rename',
        'alpha',
        'Bad Name',
      ],
      [
        'delete',
        'Bad Name',
        '--yes',
      ],
      [
        'migrate',
        'Bad Name',
      ],
    ];

    createWorkerFolder('alpha');

    for (const command of commands) {
      const args: Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_Args = [
        'node',
        'ntfy-reverse-proxy',
        'worker',
        ...command,
      ];

      errorSpy.mockClear();
      process.exitCode = undefined;

      await createProgram().parseAsync(args);

      expect(errorSpy).toHaveBeenCalledWith(`Invalid worker folder name "Bad Name". ${workerFolderNameRule}`);

      expect(process.exitCode).toBe(1);
    }

    expect(existsSync(join(configHome, APP_NAME, 'alpha', 'config.json'))).toBe(true);

    return;
  });

  it('handles edge cases', async () => {
    const infoSpy: Tests_Cli_Index_CliWorker_HandlesEdgeCases_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const warnSpy: Tests_Cli_Index_CliWorker_HandlesEdgeCases_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);
    const errorSpy: Tests_Cli_Index_CliWorker_HandlesEdgeCases_ErrorSpy = vi.spyOn(Logger, 'error').mockImplementation(() => undefined);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'list',
    ]);

    expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('No worker folders found'));

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'migrate',
    ]);

    expect(infoSpy).toHaveBeenCalledWith('No old config files found to move.');

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'create',
      'Bad Name',
    ]);

    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Invalid worker folder name'));

    process.exitCode = undefined;

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'rename',
      'missing',
      'target',
    ]);

    expect(process.exitCode).toBe(1);

    process.exitCode = undefined;

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'create',
      'gamma',
    ]);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'generate',
      '--worker',
      'gamma',
    ]);

    expect(existsSync(join(configHome, APP_NAME, 'gamma', 'wrangler.toml'))).toBe(true);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'delete',
      'gamma',
    ]);

    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('without "--yes" in non-interactive mode'));

    process.exitCode = undefined;

    const rootDir: Tests_Cli_Index_CliWorker_HandlesEdgeCases_RootDir = join(configHome, APP_NAME);

    writeFileSync(join(rootDir, 'config.json'), '{}', 'utf-8');

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'migrate',
      'gamma',
    ]);

    expect(warnSpy).toHaveBeenCalledWith(`Left config.json in "${rootDir}" because "${join(rootDir, 'gamma')}" already has a config.json.`);

    expect(existsSync(join(rootDir, 'config.json'))).toBe(true);

    const invalidConfigPath: Tests_Cli_Index_CliWorker_HandlesEdgeCases_InvalidConfigPath = join(workDir, 'bad.json');

    writeFileSync(invalidConfigPath, '{}', 'utf-8');

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'validate',
      '--config',
      invalidConfigPath,
    ]);

    expect(process.exitCode).toBe(1);

    process.exitCode = undefined;

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'server',
      'remove',
      'missing-srv',
      '--worker',
      'gamma',
    ]);

    expect(process.exitCode).toBe(1);

    process.exitCode = undefined;

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'context',
      'remove',
      'missing-ctx',
      '--worker',
      'gamma',
    ]);

    expect(process.exitCode).toBe(1);

    return;
  });

  it('notes which worker folder is used when several exist', async () => {
    const alphaConfigPath: Tests_Cli_Index_CliWorker_NotesWhichWorkerFolderIsUsedWhenSeveralExist_AlphaConfigPath = createWorkerFolder('alpha');

    createWorkerFolder('beta');

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    const stderrSpy: Tests_Cli_Index_CliWorker_NotesWhichWorkerFolderIsUsedWhenSeveralExist_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'validate',
    ]);

    expect(stderrSpy).toHaveBeenCalledWith(`Using worker folder "alpha" at "${dirname(alphaConfigPath)}". 2 worker folders exist; add "--worker <name>" to pick one.\n`);

    stderrSpy.mockClear();

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'validate',
      '--worker',
      'beta',
    ]);

    expect(stderrSpy).not.toHaveBeenCalled();

    return;
  });

  it('rejects a mistyped worker folder', async () => {
    const errorSpy: Tests_Cli_Index_CliWorker_RejectsAMistypedWorkerFolder_ErrorSpy = vi.spyOn(Logger, 'error').mockImplementation(() => undefined);

    createWorkerFolder('alpha');

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'validate',
      '--worker',
      'alpah',
    ]);

    expect(process.exitCode).toBe(1);

    expect(errorSpy).toHaveBeenCalledWith('Worker folder "alpah" does not exist. Run "npx ntfy-reverse-proxy worker list".');

    expect(existsSync(join(configHome, APP_NAME, 'alpah'))).toBe(false);

    return;
  });

  it('adds the worker flag to deploy hints', async () => {
    const infoSpy: Tests_Cli_Index_CliWorker_AddsTheWorkerFlagToDeployHints_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    createWorkerFolder('docs-edge');

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'context',
      'remove',
      'GitHub Status',
      '--worker',
      'docs-edge',
    ]);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'server',
      'remove',
      'fallback',
      '--worker',
      'docs-edge',
    ]);

    expect(process.exitCode).toBeUndefined();

    expect(infoSpy).toHaveBeenCalledWith('Context "GitHub Status" removed. Run "npx ntfy-reverse-proxy deploy --worker docs-edge" to apply.');

    expect(infoSpy).toHaveBeenCalledWith('Server "fallback" removed. Run "npx ntfy-reverse-proxy deploy --worker docs-edge" to apply.');

    return;
  });

  it('lists worker folders with names and the current one', async () => {
    const alphaConfigPath: Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_AlphaConfigPath = createWorkerFolder('alpha');
    const betaConfigPath: Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_BetaConfigPath = createWorkerFolder('beta');
    const stdoutSpy: Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_StdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);

    await createProgram().parseAsync([
      'node',
      'ntfy-reverse-proxy',
      'worker',
      'list',
    ]);

    expect(stdoutSpy).toHaveBeenCalledWith(`alpha  ${dirname(alphaConfigPath)}  (current)\n`);

    expect(stdoutSpy).toHaveBeenCalledWith(`beta  ${dirname(betaConfigPath)}\n`);

    return;
  });

  it('warns about secrets when deleting in a terminal', async () => {
    const promptsMock: Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptsMock = vi.mocked(prompts);
    const warnSpy: Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);
    const originalIsTty: Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_OriginalIsTty = process.stdin.isTTY;

    createWorkerFolder('alpha');

    promptsMock.mockClear();

    promptsMock.mockResolvedValueOnce({ confirmed: false });

    Object.defineProperty(process.stdin, 'isTTY', {
      configurable: true,
      value: true,
    });

    try {
      await createProgram().parseAsync([
        'node',
        'ntfy-reverse-proxy',
        'worker',
        'delete',
        'alpha',
      ]);
    } finally {
      Object.defineProperty(process.stdin, 'isTTY', {
        configurable: true,
        value: originalIsTty,
      });
    }

    const promptQuestion: Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptQuestion = promptsMock.mock.calls[0]![0] as Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptQuestion;
    const promptMessage: Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptMessage = promptQuestion['message'];

    expect(promptMessage).toContain('"alpha" (currently in use)');

    expect(promptMessage).toContain('.env');

    expect(promptMessage).toContain('API token');

    expect(promptMessage).toContain('deployed Worker stays');

    expect(warnSpy).toHaveBeenCalledWith('Deletion cancelled.');

    expect(existsSync(join(configHome, APP_NAME, 'alpha', 'config.json'))).toBe(true);

    return;
  });

  it('uses the env next to a config path', async () => {
    const customDir: Tests_Cli_Index_CliWorker_UsesTheEnvNextToAConfigPath_CustomDir = join(tempRoot, 'custom');
    const customConfigPath: Tests_Cli_Index_CliWorker_UsesTheEnvNextToAConfigPath_CustomConfigPath = join(customDir, 'config.json');

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    mkdirSync(customDir, { recursive: true });

    writeFileSync(customConfigPath, readFileSync(createWorkerFolder('alpha'), 'utf-8'), 'utf-8');
    writeFileSync(join(customDir, '.env'), 'NRP_TEST_CUSTOM_KEY=from-custom\n', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'NRP_TEST_CWD_KEY=from-cwd\n', 'utf-8');

    try {
      await createProgram().parseAsync([
        'node',
        'ntfy-reverse-proxy',
        'validate',
        '--config',
        customConfigPath,
      ]);

      expect(process.exitCode).toBeUndefined();

      expect(process.env['NRP_TEST_CUSTOM_KEY']).toBe('from-custom');

      expect(process.env['NRP_TEST_CWD_KEY']).toBeUndefined();
    } finally {
      Reflect.deleteProperty(process.env, 'NRP_TEST_CUSTOM_KEY');
      Reflect.deleteProperty(process.env, 'NRP_TEST_CWD_KEY');
    }

    return;
  });

  it('describes worker options in plain words', () => {
    const program: Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Program = createProgram();
    const texts: Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Texts = [];
    const pending: Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Pending = [program];

    while (pending['length'] > 0) {
      const command: Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Command = pending.pop()!;

      texts.push(command.description());

      for (const option of command.options) {
        texts.push(option.description);
      }

      pending.push(...command.commands);
    }

    expect(texts.filter((text) => text.includes('XDG') || text.toLowerCase().includes('legacy'))).toEqual([]);

    expect(texts).toContain('Worker folder to use');

    expect(texts).toContain('Move old config files into a worker folder (default: "default")');

    return;
  });

  return;
});
