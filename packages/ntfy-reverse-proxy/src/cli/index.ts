#!/usr/bin/env node
import { existsSync, realpathSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { Bootstrap, Logger } from '@cbnventures/nova/toolkit';
import { Command } from 'commander';
import prompts from 'prompts';

import { APP_NAME, DEFAULT_WORKER_FOLDER } from '../lib/item.js';
import { getPackageVersion } from '../lib/package-runtime.js';
import {
  assertValidWorkerFolderName,
  createWorkerFolder,
  deleteWorkerFolder,
  discoverConfigDirs,
  findActiveConfigDir,
  getCreatedWorkerFolderMessage,
  getDeleteWorkerFolderPrompt,
  getDeployHint,
  getMigrateSkippedMessage,
  getWorkerFolderName,
  listWorkerFolders,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
} from './commands/config-io.js';
import { removeContext } from './commands/context.js';
import { deploy } from './commands/deploy.js';
import { generateWranglerToml, getWranglerTomlPath } from './commands/generate.js';
import { removeServer } from './commands/server.js';
import { validateConfig } from './commands/validate.js';
import { interactiveMenu } from './menu/interactive.js';

import type {
  Cli_Index_CreateProgram_Answer,
  Cli_Index_CreateProgram_CancelState,
  Cli_Index_CreateProgram_Confirmed,
  Cli_Index_CreateProgram_ContextCommand,
  Cli_Index_CreateProgram_ContextConfigPath,
  Cli_Index_CreateProgram_CreatedConfigPath,
  Cli_Index_CreateProgram_Current,
  Cli_Index_CreateProgram_CurrentNote,
  Cli_Index_CreateProgram_DeleteActiveDir,
  Cli_Index_CreateProgram_DeployConfigPath,
  Cli_Index_CreateProgram_Folders,
  Cli_Index_CreateProgram_GenerateConfigPath,
  Cli_Index_CreateProgram_InUse,
  Cli_Index_CreateProgram_ListActiveDir,
  Cli_Index_CreateProgram_MigrateResult,
  Cli_Index_CreateProgram_NewDir,
  Cli_Index_CreateProgram_Program,
  Cli_Index_CreateProgram_Returns,
  Cli_Index_CreateProgram_ServerCommand,
  Cli_Index_CreateProgram_ServerConfigPath,
  Cli_Index_CreateProgram_TargetDir,
  Cli_Index_CreateProgram_TargetFolder,
  Cli_Index_CreateProgram_ValidateConfigPath,
  Cli_Index_CreateProgram_ValidateResult,
  Cli_Index_CreateProgram_WorkerCommand,
  Cli_Index_IsDirectExecution_EntryRealPath,
  Cli_Index_IsDirectExecution_ModuleRealPath,
  Cli_Index_IsDirectExecution_Returns,
  Cli_Index_Main_Argv,
  Cli_Index_Main_ConfigDirs,
  Cli_Index_Main_Program,
  Cli_Index_Main_Returns,
  Cli_Index_ResolveCommandConfig_ConfigDirCount,
  Cli_Index_ResolveCommandConfig_ConfigPath,
  Cli_Index_ResolveCommandConfig_ExplicitConfig,
  Cli_Index_ResolveCommandConfig_FolderName,
  Cli_Index_ResolveCommandConfig_Options,
  Cli_Index_ResolveCommandConfig_Returns,
  Cli_Index_ResolveCommandConfig_WorkerFolder,
} from '../types/cli/index.d.ts';

/**
 * CLI - Resolve Command Config.
 *
 * Resolves the active config.json path from --config, --worker, or Bootstrap
 * discovery and loads only the .env beside the active config.json. When several
 * configs exist and no flag picks one, it notes on stderr which one is used.
 *
 * @param {Cli_Index_ResolveCommandConfig_Options} options - Options.
 *
 * @returns {Cli_Index_ResolveCommandConfig_Returns}
 *
 * @since 2.7.0
 */
function resolveCommandConfig(options: Cli_Index_ResolveCommandConfig_Options): Cli_Index_ResolveCommandConfig_Returns {
  const explicitConfig: Cli_Index_ResolveCommandConfig_ExplicitConfig = (typeof options['config'] === 'string') ? options['config'] : undefined;
  const workerFolder: Cli_Index_ResolveCommandConfig_WorkerFolder = (typeof options['worker'] === 'string') ? options['worker'] : undefined;
  const configPath: Cli_Index_ResolveCommandConfig_ConfigPath = resolveActiveConfigPath(explicitConfig, workerFolder);

  if (
    (
      explicitConfig === undefined
      || explicitConfig.trim() === ''
    )
    && (
      workerFolder === undefined
      || workerFolder.trim() === ''
    )
  ) {
    const configDirCount: Cli_Index_ResolveCommandConfig_ConfigDirCount = discoverConfigDirs()['length'];
    const folderName: Cli_Index_ResolveCommandConfig_FolderName = getWorkerFolderName(configPath);

    // stderr keeps command output clean for scripts.
    if (configDirCount > 1 && folderName !== undefined) {
      process.stderr.write(`Using worker folder "${folderName}" at "${dirname(configPath)}". ${String(configDirCount)} worker folders exist; add "--worker <name>" to pick one.\n`);
    } else if (configDirCount > 1) {
      process.stderr.write(`Using "${configPath}". ${String(configDirCount)} config files exist; add "--worker <name>" or "--config <path>" to pick one.\n`);
    }
  }

  loadEnvForConfig(dirname(resolve(configPath)));

  return configPath;
}

/**
 * CLI - Create Program.
 *
 * Builds the top-level Commander program for "ntfy-reverse-proxy" and "nrp"
 * with worker folder management, server/context commands, validation,
 * Wrangler generation, and Cloudflare Workers deployment.
 *
 * @returns {Cli_Index_CreateProgram_Returns}
 *
 * @since 2.7.0
 */
export function createProgram(): Cli_Index_CreateProgram_Returns {
  const program: Cli_Index_CreateProgram_Program = new Command();

  program
    .name(APP_NAME)
    .alias('nrp')
    .description('CLI management tool')
    .version(getPackageVersion());

  const workerCommand: Cli_Index_CreateProgram_WorkerCommand = program
    .command('worker')
    .description('Manage worker folders (one folder of settings per Worker)');

  workerCommand
    .command('list')
    .description('List worker folders and mark the one commands use by default')
    .action(() => {
      const folders: Cli_Index_CreateProgram_Folders = listWorkerFolders();

      if (folders.length === 0) {
        Logger.info(`No worker folders found. Run "npx ${APP_NAME} worker create <name>" to create one.`);

        return;
      }

      const listActiveDir: Cli_Index_CreateProgram_ListActiveDir = findActiveConfigDir();

      for (const folder of folders) {
        const current: Cli_Index_CreateProgram_Current = listActiveDir !== undefined && resolve(listActiveDir) === resolve(folder);
        const currentNote: Cli_Index_CreateProgram_CurrentNote = (current === true) ? '  (current)' : '';

        process.stdout.write(`${basename(folder)}  ${folder}${currentNote}\n`);
      }

      return;
    });

  workerCommand
    .command('create <name>')
    .description('Create a worker folder with a starter config.json')
    .action((name) => {
      try {
        const createdConfigPath: Cli_Index_CreateProgram_CreatedConfigPath = createWorkerFolder(String(name));

        Logger.info(getCreatedWorkerFolderMessage(String(name), createdConfigPath));
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('migrate [target]')
    .description(`Move old config files into a worker folder (default: "${DEFAULT_WORKER_FOLDER}")`)
    .action((target) => {
      try {
        const targetFolder: Cli_Index_CreateProgram_TargetFolder = (typeof target === 'string' && target.trim() !== '') ? target.trim() : DEFAULT_WORKER_FOLDER;
        const migrateResult: Cli_Index_CreateProgram_MigrateResult = migrateLegacyRootConfig(targetFolder);

        if (migrateResult['moved'].length > 0) {
          Logger.info(`Moved ${migrateResult['moved'].join(', ')} into "${migrateResult['targetPath']}".`);
        }

        if (migrateResult['skipped'].length > 0) {
          Logger.warn(getMigrateSkippedMessage(migrateResult));
        }

        if (migrateResult['moved'].length === 0 && migrateResult['skipped'].length === 0) {
          Logger.info('No old config files found to move.');
        }
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('rename <old> <new>')
    .description('Rename a worker folder')
    .action((oldName, newName) => {
      try {
        const newDir: Cli_Index_CreateProgram_NewDir = renameWorkerFolder(String(oldName), String(newName));

        Logger.info(`Renamed worker folder "${String(oldName)}" to "${String(newName)}" at "${newDir}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('delete <name>')
    .description('Delete a worker folder and its files, including its .env')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (name, options) => {
      try {
        assertValidWorkerFolderName(String(name));

        const targetDir: Cli_Index_CreateProgram_TargetDir = Bootstrap.getConfigSubdirPath(APP_NAME, String(name));

        if (existsSync(targetDir) === false) {
          throw new Error(`Worker folder "${String(name)}" does not exist.`);
        }

        const confirmed: Cli_Index_CreateProgram_Confirmed = options['yes'] === true;

        if (confirmed === false) {
          if (process.stdin.isTTY !== true) {
            throw new Error(`Refusing to delete worker folder "${String(name)}" without "--yes" in non-interactive mode.`);
          }

          const deleteActiveDir: Cli_Index_CreateProgram_DeleteActiveDir = findActiveConfigDir();
          const inUse: Cli_Index_CreateProgram_InUse = deleteActiveDir !== undefined && resolve(deleteActiveDir) === resolve(targetDir);
          const cancelState: Cli_Index_CreateProgram_CancelState = { cancelled: false };
          const answer: Cli_Index_CreateProgram_Answer = await prompts({
            type: 'confirm',
            name: 'confirmed',
            message: getDeleteWorkerFolderPrompt(String(name), inUse),
            initial: false,
          }, {
            onCancel: () => {
              Reflect.set(cancelState, 'cancelled', true);

              return false;
            },
          });

          if (cancelState['cancelled'] === true || answer['confirmed'] !== true) {
            Logger.warn('Deletion cancelled.');

            return;
          }
        }

        deleteWorkerFolder(String(name));

        Logger.info(`Deleted worker folder "${String(name)}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  const serverCommand: Cli_Index_CreateProgram_ServerCommand = program
    .command('server')
    .description('Manage servers');

  serverCommand
    .command('remove <name>')
    .description('Remove a server by name')
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Worker folder to use')
    .action((name, options) => {
      try {
        const serverConfigPath: Cli_Index_CreateProgram_ServerConfigPath = resolveCommandConfig(options);

        removeServer(serverConfigPath, String(name));

        Logger.info(`Server "${String(name)}" removed. ${getDeployHint(serverConfigPath)}`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  const contextCommand: Cli_Index_CreateProgram_ContextCommand = program
    .command('context')
    .description('Manage contexts');

  contextCommand
    .command('remove <name>')
    .description('Remove a context by name')
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Worker folder to use')
    .action((name, options) => {
      try {
        const contextConfigPath: Cli_Index_CreateProgram_ContextConfigPath = resolveCommandConfig(options);

        removeContext(contextConfigPath, String(name));

        Logger.info(`Context "${String(name)}" removed. ${getDeployHint(contextConfigPath)}`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  program
    .command('validate')
    .description('Validate config')
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Worker folder to use')
    .action((options) => {
      try {
        const validateConfigPath: Cli_Index_CreateProgram_ValidateConfigPath = resolveCommandConfig(options);
        const validateResult: Cli_Index_CreateProgram_ValidateResult = validateConfig(validateConfigPath);

        if (validateResult['valid'] === true) {
          Logger.info('Config is valid.');
        } else {
          Logger.error('Config is invalid:');

          for (const error of validateResult['errors']) {
            Logger.error(`  - ${error}`);
          }

          process.exitCode = 1;
        }
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  program
    .command('generate')
    .description('Generate wrangler.toml')
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Worker folder to use')
    .action((options) => {
      try {
        const generateConfigPath: Cli_Index_CreateProgram_GenerateConfigPath = resolveCommandConfig(options);

        generateWranglerToml(generateConfigPath);

        Logger.info(`Generated "wrangler.toml" at "${getWranglerTomlPath(generateConfigPath)}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  program
    .command('deploy')
    .description('Deploy to Cloudflare Workers')
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Worker folder to use')
    .action(async (options) => {
      try {
        const deployConfigPath: Cli_Index_CreateProgram_DeployConfigPath = resolveCommandConfig(options);

        await deploy(deployConfigPath);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  return program;
}

/**
 * CLI - Main.
 *
 * Launches the interactive menu when invoked with no arguments, or dispatches
 * the requested CLI subcommand through Commander.
 *
 * @param {Cli_Index_Main_Argv} [argv] - Argv.
 *
 * @returns {Cli_Index_Main_Returns}
 *
 * @since 2.0.0
 */
export async function main(argv: Cli_Index_Main_Argv = process.argv): Cli_Index_Main_Returns {
  if (argv.length <= 2) {
    resolveActiveConfigPath();

    const configDirs: Cli_Index_Main_ConfigDirs = discoverConfigDirs();

    await interactiveMenu(configDirs);

    return;
  }

  const program: Cli_Index_Main_Program = createProgram();

  await program.parseAsync(argv);

  return;
}

/**
 * CLI - Is Direct Execution.
 *
 * Compares symlink-resolved real paths for import.meta.url and process.argv[1]
 * so main() runs reliably when invoked through npm bin symlinks.
 *
 * @returns {Cli_Index_IsDirectExecution_Returns}
 *
 * @since 2.7.0
 */
function isDirectExecution(): Cli_Index_IsDirectExecution_Returns {
  if (process.argv[1] === undefined) {
    return false;
  }

  try {
    const moduleRealPath: Cli_Index_IsDirectExecution_ModuleRealPath = realpathSync(fileURLToPath(import.meta.url));
    const entryRealPath: Cli_Index_IsDirectExecution_EntryRealPath = realpathSync(resolve(process.argv[1]));

    return moduleRealPath === entryRealPath;
  } catch {
    return fileURLToPath(import.meta.url) === resolve(process.argv[1]);
  }
}

if (isDirectExecution() === true) {
  main().catch((error) => {
    Logger.error((error instanceof Error) ? error['message'] : String(error));
    process.exitCode = 1;

    return;
  });
}
