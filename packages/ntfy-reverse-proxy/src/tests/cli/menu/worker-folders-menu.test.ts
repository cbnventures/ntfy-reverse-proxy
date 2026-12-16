import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { Logger } from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { createWorkerFolder } from '../../../cli/commands/config-io.js';
import { getWorkerConfigChoices, interactiveMenu } from '../../../cli/menu/interactive.js';
import { APP_NAME } from '../../../lib/item.js';

import type {
  Tests_Cli_Menu_WorkerFoldersMenu_OriginalAppData,
  Tests_Cli_Menu_WorkerFoldersMenu_OriginalCwd,
  Tests_Cli_Menu_WorkerFoldersMenu_OriginalToken,
  Tests_Cli_Menu_WorkerFoldersMenu_OriginalXdg,
  Tests_Cli_Menu_WorkerFoldersMenu_TempRoot,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkDir,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_AddsTheWorkerFlagToMenuDeployHints_AlphaConfig,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_AddsTheWorkerFlagToMenuDeployHints_InfoSpy,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_GoesBackFromTheWorkerPicker_AlphaConfig,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_LeavesOldFilesWhenMigratingIntoAFolderInUse_AlphaConfig,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_LeavesOldFilesWhenMigratingIntoAFolderInUse_RootDir,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_LeavesOldFilesWhenMigratingIntoAFolderInUse_WarnSpy,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_ListsWorkerChoicesWithNamesAndTheCurrentOne_AlphaConfig,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_ListsWorkerChoicesWithNamesAndTheCurrentOne_BetaConfig,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_ListsWorkerChoicesWithNamesAndTheCurrentOne_LooseDir,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_SwitchesAndCreates_BetaConfig,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_SwitchesAndCreates_FirstConfig,
  Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_SwitchesAndCreates_InfoSpy,
  Tests_Cli_Menu_WorkerFoldersMenu_XdgDir,
} from '../../../types/tests/cli/menu/worker-folders-menu.test.d.ts';

/**
 * Tests - CLI - Menu - Worker Folders Menu - Worker Folders Menu.
 *
 * @since 2.7.0
 */
describe('workerFoldersMenu', () => {
  let tempRoot: Tests_Cli_Menu_WorkerFoldersMenu_TempRoot = '';
  let originalXdg: Tests_Cli_Menu_WorkerFoldersMenu_OriginalXdg = undefined;
  let originalAppData: Tests_Cli_Menu_WorkerFoldersMenu_OriginalAppData = undefined;
  let originalCwd: Tests_Cli_Menu_WorkerFoldersMenu_OriginalCwd = '';
  let originalToken: Tests_Cli_Menu_WorkerFoldersMenu_OriginalToken = undefined;

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'nrp-menu-workers-'));
    originalXdg = process.env['XDG_CONFIG_HOME'];
    originalAppData = process.env['APPDATA'];
    originalCwd = process.cwd();
    originalToken = process.env['CLOUDFLARE_API_TOKEN'];

    const xdgDir: Tests_Cli_Menu_WorkerFoldersMenu_XdgDir = join(tempRoot, 'xdg');
    const workDir: Tests_Cli_Menu_WorkerFoldersMenu_WorkDir = join(tempRoot, 'work');

    mkdirSync(xdgDir, { recursive: true });
    mkdirSync(workDir, { recursive: true });

    Reflect.set(process.env, 'XDG_CONFIG_HOME', xdgDir);
    Reflect.set(process.env, 'APPDATA', xdgDir);

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

    process.chdir(workDir);

    vi.spyOn(process.stdout, 'write').mockImplementation(() => true);

    return;
  });

  afterEach(() => {
    process.chdir(originalCwd);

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

    if (originalToken === undefined) {
      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    } else {
      Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', originalToken);
    }

    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('leaves old files when migrating into a folder in use', async () => {
    const warnSpy: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_LeavesOldFilesWhenMigratingIntoAFolderInUse_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);
    const alphaConfig: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_LeavesOldFilesWhenMigratingIntoAFolderInUse_AlphaConfig = createWorkerFolder('alpha');
    const rootDir: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_LeavesOldFilesWhenMigratingIntoAFolderInUse_RootDir = join(tempRoot, 'xdg', APP_NAME);

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    writeFileSync(join(rootDir, 'config.json'), '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');

    prompts.inject([
      'manage-workers',
      'migrate',
      'alpha',
      'exit',
    ]);

    await interactiveMenu([dirname(alphaConfig)]);

    expect(warnSpy).toHaveBeenCalledWith(`Left config.json and .env in "${rootDir}" because "${dirname(alphaConfig)}" already has a config.json.`);

    expect(existsSync(join(rootDir, '.env'))).toBe(true);

    expect(existsSync(join(dirname(alphaConfig), '.env'))).toBe(false);

    return;
  });

  it('switches and creates', async () => {
    const infoSpy: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_SwitchesAndCreates_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const firstConfig: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_SwitchesAndCreates_FirstConfig = createWorkerFolder('alpha');

    prompts.inject([
      'switch-worker',
      '__create__',
      'beta',
      'exit',
    ]);

    await interactiveMenu([dirname(firstConfig)]);

    const betaConfig: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_SwitchesAndCreates_BetaConfig = join(tempRoot, 'xdg', APP_NAME, 'beta', 'config.json');

    expect(existsSync(betaConfig)).toBe(true);

    expect(infoSpy).toHaveBeenCalledWith(`Created worker folder "beta" at "${betaConfig}".`);

    return;
  });

  it('goes back from the worker picker', async () => {
    const alphaConfig: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_GoesBackFromTheWorkerPicker_AlphaConfig = createWorkerFolder('alpha');

    createWorkerFolder('beta');

    writeFileSync(join(dirname(alphaConfig), '.env'), 'CLOUDFLARE_API_TOKEN=alpha-token\n', 'utf-8');

    prompts.inject([
      'switch-worker',
      '__back__',
      'exit',
    ]);

    await interactiveMenu([dirname(alphaConfig)]);

    expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('alpha-token');

    return;
  });

  it('lists worker choices with names and the current one', () => {
    const alphaConfig: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_ListsWorkerChoicesWithNamesAndTheCurrentOne_AlphaConfig = createWorkerFolder('alpha');
    const betaConfig: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_ListsWorkerChoicesWithNamesAndTheCurrentOne_BetaConfig = createWorkerFolder('beta');
    const looseDir: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_ListsWorkerChoicesWithNamesAndTheCurrentOne_LooseDir = join(tempRoot, 'work');

    expect(getWorkerConfigChoices([
      looseDir,
      dirname(alphaConfig),
      dirname(betaConfig),
    ], alphaConfig)).toEqual([
      {
        title: join(looseDir, 'config.json'),
        value: join(looseDir, 'config.json'),
      },
      {
        title: `alpha (${dirname(alphaConfig)}) (current)`,
        value: alphaConfig,
      },
      {
        title: `beta (${dirname(betaConfig)})`,
        value: betaConfig,
      },
      {
        title: '+ Create new worker folder',
        value: '__create__',
      },
      {
        title: chalk.dim('Go back'),
        value: '__back__',
      },
    ]);

    expect(getWorkerConfigChoices([dirname(alphaConfig)])).toContainEqual({
      title: chalk.dim('Exit'),
      value: '__back__',
    });

    return;
  });

  it('adds the worker flag to menu deploy hints', async () => {
    const infoSpy: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_AddsTheWorkerFlagToMenuDeployHints_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const alphaConfig: Tests_Cli_Menu_WorkerFoldersMenu_WorkerFoldersMenu_AddsTheWorkerFlagToMenuDeployHints_AlphaConfig = createWorkerFolder('alpha');

    prompts.inject([
      'settings',
      'alpha',
      'example.com',
      false,
      'contexts',
      'remove',
      'GitHub Status',
      true,
      'back',
      'servers',
      'remove',
      'fallback',
      true,
      'back',
      'exit',
    ]);

    await interactiveMenu([dirname(alphaConfig)]);

    expect(infoSpy).toHaveBeenCalledWith('Settings updated. Run "npx ntfy-reverse-proxy deploy --worker alpha" to apply.');

    expect(infoSpy).toHaveBeenCalledWith('Context "GitHub Status" removed. Run "npx ntfy-reverse-proxy deploy --worker alpha" to apply.');

    expect(infoSpy).toHaveBeenCalledWith('Server "fallback" removed. Run "npx ntfy-reverse-proxy deploy --worker alpha" to apply.');

    return;
  });

  return;
});
