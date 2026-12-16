import { randomBytes } from 'node:crypto';
import {
  chmodSync,
  existsSync,
  lstatSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import {
  basename,
  dirname,
  join,
  resolve,
} from 'node:path';

import { Bootstrap } from '@cbnventures/nova/toolkit';

import {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  legacyRootConfigEntries,
  workerFolderNameRule,
} from '../../lib/item.js';
import { getConfigSamplePath } from '../../lib/package-runtime.js';
import { LIB_REGEX_CONFIG_TEMP_FILE, LIB_REGEX_WORKER_NAME } from '../../lib/regex.js';
import { configSchema } from '../../lib/schema.js';
import {
  getEnvFilePath,
  makePrivateDir,
  readEnvFileEntries,
  sweepStaleTempFiles,
} from './env-file.js';

import type {
  Cli_Commands_ConfigIo_AssertValidWorkerFolderName_FolderName,
  Cli_Commands_ConfigIo_AssertValidWorkerFolderName_Returns,
  Cli_Commands_ConfigIo_BuildStarterConfig_CandidateWorkerName,
  Cli_Commands_ConfigIo_BuildStarterConfig_FolderName,
  Cli_Commands_ConfigIo_BuildStarterConfig_Returns,
  Cli_Commands_ConfigIo_BuildStarterConfig_SampleConfig,
  Cli_Commands_ConfigIo_BuildStarterConfig_WorkerName,
  Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath,
  Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir,
  Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName,
  Cli_Commands_ConfigIo_CreateWorkerFolder_Returns,
  Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath,
  Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName,
  Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns,
  Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns,
  Cli_Commands_ConfigIo_FindActiveConfigDir_Returns,
  Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_ConfigPath,
  Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_FolderName,
  Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_Returns,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns,
  Cli_Commands_ConfigIo_GetDeployHint_ConfigPath,
  Cli_Commands_ConfigIo_GetDeployHint_FolderName,
  Cli_Commands_ConfigIo_GetDeployHint_Returns,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns,
  Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigPath,
  Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigRoot,
  Cli_Commands_ConfigIo_GetWorkerFolderName_FolderDir,
  Cli_Commands_ConfigIo_GetWorkerFolderName_FolderName,
  Cli_Commands_ConfigIo_GetWorkerFolderName_Returns,
  Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir,
  Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns,
  Cli_Commands_ConfigIo_ListWorkerFolders_Returns,
  Cli_Commands_ConfigIo_LoadConfig_ConfigPath,
  Cli_Commands_ConfigIo_LoadConfig_Returns,
  Cli_Commands_ConfigIo_LoadedEnvEntries,
  Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv,
  Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue,
  Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntry,
  Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedKey,
  Cli_Commands_ConfigIo_LoadEnvForConfig_Returns,
  Cli_Commands_ConfigIo_LoadEnvForConfig_SkippedKeys,
  Cli_Commands_ConfigIo_MakePrivateConfigRoot_Returns,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_HasRootEntries,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath,
  Cli_Commands_ConfigIo_NormalizeConfig_Config,
  Cli_Commands_ConfigIo_NormalizeConfig_Returns,
  Cli_Commands_ConfigIo_NormalizeConfig_SortedContexts,
  Cli_Commands_ConfigIo_NormalizeConfig_SortedServers,
  Cli_Commands_ConfigIo_PairedConfigEntries,
  Cli_Commands_ConfigIo_RenameWorkerFolder_NewName,
  Cli_Commands_ConfigIo_RenameWorkerFolder_OldName,
  Cli_Commands_ConfigIo_RenameWorkerFolder_Returns,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderConfigPath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder,
  Cli_Commands_ConfigIo_SaveConfig_Config,
  Cli_Commands_ConfigIo_SaveConfig_ConfigPath,
  Cli_Commands_ConfigIo_SaveConfig_ResolvedPath,
  Cli_Commands_ConfigIo_SaveConfig_Returns,
  Cli_Commands_ConfigIo_WriteConfigFile_ConfigPath,
  Cli_Commands_ConfigIo_WriteConfigFile_Content,
  Cli_Commands_ConfigIo_WriteConfigFile_Returns,
  Cli_Commands_ConfigIo_WriteConfigFile_TemporaryPath,
} from '../../types/cli/commands/config-io.d.ts';

/**
 * CLI - Commands - Config IO - Loaded Env Entries.
 *
 * Tracks environment keys populated from worker .env files alongside their
 * prior values so switching worker folders restores the shell environment.
 *
 * @since 2.7.0
 */
const loadedEnvEntries: Cli_Commands_ConfigIo_LoadedEnvEntries = new Map();

/**
 * CLI - Commands - Config IO - Assert Valid Worker Folder Name.
 *
 * Throws the plain-words folder name rule before Nova sees a bad name, so every
 * worker command and menu action explains the rule the same way.
 *
 * @param {Cli_Commands_ConfigIo_AssertValidWorkerFolderName_FolderName} folderName - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_AssertValidWorkerFolderName_Returns}
 *
 * @since 2.7.0
 */
function assertValidWorkerFolderName(folderName: Cli_Commands_ConfigIo_AssertValidWorkerFolderName_FolderName): Cli_Commands_ConfigIo_AssertValidWorkerFolderName_Returns {
  if (Bootstrap.isValidConfigSubdirName(folderName) === false) {
    throw new Error(`Invalid worker folder name "${folderName}". ${workerFolderNameRule}`);
  }

  return;
}

/**
 * CLI - Commands - Config IO - Build Starter Config.
 *
 * Sets settings.worker_name from the worker folder name so each folder deploys to its
 * own Worker: "_" becomes "-" and trailing "-" go. A name that still isn't a valid
 * Worker name keeps the sample's worker_name.
 *
 * @param {Cli_Commands_ConfigIo_BuildStarterConfig_SampleConfig} sampleConfig - Sample config.
 * @param {Cli_Commands_ConfigIo_BuildStarterConfig_FolderName}   folderName   - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_BuildStarterConfig_Returns}
 *
 * @since 2.7.0
 */
function buildStarterConfig(
  sampleConfig: Cli_Commands_ConfigIo_BuildStarterConfig_SampleConfig,
  folderName: Cli_Commands_ConfigIo_BuildStarterConfig_FolderName,
): Cli_Commands_ConfigIo_BuildStarterConfig_Returns {
  let candidateWorkerName: Cli_Commands_ConfigIo_BuildStarterConfig_CandidateWorkerName = folderName.replaceAll('_', '-');

  while (candidateWorkerName.endsWith('-') === true) {
    candidateWorkerName = candidateWorkerName.slice(0, -1);
  }

  const workerName: Cli_Commands_ConfigIo_BuildStarterConfig_WorkerName = (LIB_REGEX_WORKER_NAME.test(candidateWorkerName) === true) ? candidateWorkerName : sampleConfig['settings']['worker_name'];

  return {
    ...sampleConfig,
    settings: {
      ...sampleConfig['settings'],
      worker_name: workerName,
    },
  };
}

/**
 * CLI - Commands - Config IO - Make Private Config Root.
 *
 * Creates the app's config folder readable only by its owner before Nova's discovery
 * would create it with default permissions. An existing folder keeps its mode.
 *
 * @returns {Cli_Commands_ConfigIo_MakePrivateConfigRoot_Returns}
 *
 * @since 2.7.0
 */
function makePrivateConfigRoot(): Cli_Commands_ConfigIo_MakePrivateConfigRoot_Returns {
  makePrivateDir(dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER)));

  return;
}

/**
 * CLI - Commands - Config IO - Discover Config Dirs.
 *
 * Searches the working directory, project root, XDG root config directory,
 * and named XDG worker subdirectories for existing config.json files.
 *
 * @returns {Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns}
 *
 * @since 2.7.0
 */
function discoverConfigDirs(): Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns {
  makePrivateConfigRoot();

  return Bootstrap.resolveFileDirs(APP_NAME, CONFIG_FILE_NAME, [
    'cwd',
    'project-root',
    'config-dir',
    'config-subdirs',
  ]);
}

/**
 * CLI - Commands - Config IO - List Worker Folders.
 *
 * Returns sorted absolute paths to named worker folders under the user's XDG
 * config directory that contain a config.json file.
 *
 * @returns {Cli_Commands_ConfigIo_ListWorkerFolders_Returns}
 *
 * @since 2.7.0
 */
function listWorkerFolders(): Cli_Commands_ConfigIo_ListWorkerFolders_Returns {
  return Bootstrap.listConfigSubdirs(APP_NAME, CONFIG_FILE_NAME);
}

/**
 * CLI - Commands - Config IO - Create Worker Folder.
 *
 * Validates a worker folder slug via Nova Bootstrap, creates the named XDG
 * subdirectory readable only by its owner, and seeds config.json from config.sample.json.
 *
 * @param {Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName} folderName - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_CreateWorkerFolder_Returns}
 *
 * @since 2.7.0
 */
function createWorkerFolder(folderName: Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName): Cli_Commands_ConfigIo_CreateWorkerFolder_Returns {
  assertValidWorkerFolderName(folderName);

  // A worker folder holds its .env secrets, so it is created readable only by its owner.
  makePrivateDir(Bootstrap.getConfigSubdirPath(APP_NAME, folderName));

  const folderDir: Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir = Bootstrap.getConfigSubdir(APP_NAME, folderName);
  const configPath: Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath = join(folderDir, CONFIG_FILE_NAME);

  if (existsSync(configPath) === true) {
    throw new Error(`Worker folder "${folderName}" already has a "config.json" at "${configPath}".`);
  }

  const samplePath: Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath = getConfigSamplePath();

  saveConfig(configPath, buildStarterConfig(configSchema.parse(loadConfig(samplePath)), folderName));

  return configPath;
}

/**
 * CLI - Commands - Config IO - Has Legacy Root Config.
 *
 * Checks whether any legacy un-namespaced root configuration entry exists
 * directly inside the app's XDG config root without creating directories.
 *
 * @returns {Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns}
 *
 * @since 2.7.0
 */
function hasLegacyRootConfig(): Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns {
  let configDir: Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir = '';

  try {
    configDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER));
  } catch {
    return false;
  }

  if (existsSync(configDir) === false) {
    return false;
  }

  return legacyRootConfigEntries.some((entry) => existsSync(join(configDir, entry)) === true);
}

/**
 * CLI - Commands - Config IO - Paired Config Entries.
 *
 * config.json and the .env holding its secrets, which always move together, so a
 * migration never leaves a config without its .env or the other way round.
 *
 * @since 2.7.0
 */
const pairedConfigEntries: Cli_Commands_ConfigIo_PairedConfigEntries = [
  CONFIG_FILE_NAME,
  '.env',
];

/**
 * CLI - Commands - Config IO - Migrate Legacy Root Config.
 *
 * Moves legacy root config files into a named worker folder. When the folder
 * already has a config.json or .env, every old file stays at the root, so a
 * config.json never ends up apart from its .env or the files built from it.
 *
 * @param {Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder} [targetFolder] - Target folder.
 *
 * @returns {Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns}
 *
 * @since 2.7.0
 */
function migrateLegacyRootConfig(targetFolder: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder = DEFAULT_WORKER_FOLDER): Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns {
  assertValidWorkerFolderName(targetFolder);

  const targetPath: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath = Bootstrap.getConfigSubdirPath(APP_NAME, targetFolder);
  const rootDir: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir = dirname(targetPath);
  const takenEntries: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries = pairedConfigEntries.filter((entry) => {
    // lstat, unlike existsSync, sees a symlink whose target is gone, so it still counts as taken.
    try {
      lstatSync(join(targetPath, entry));

      return true;
    } catch {
      return false;
    }
  });

  if (takenEntries.length === 0) {
    const hasRootEntries: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_HasRootEntries = legacyRootConfigEntries.some((entry) => existsSync(join(rootDir, entry)) === true);

    // Created before the move, so the .env never sits in a folder others can read.
    if (hasRootEntries === true) {
      makePrivateDir(targetPath);
    }

    return {
      ...Bootstrap.migrateRootConfigToSubdir(APP_NAME, targetFolder, [...legacyRootConfigEntries]),
      takenEntries,
    };
  }

  return {
    targetPath,
    moved: [],
    skipped: legacyRootConfigEntries.filter((entry) => existsSync(join(rootDir, entry)) === true),
    missing: legacyRootConfigEntries.filter((entry) => existsSync(join(rootDir, entry)) === false),
    takenEntries,
  };
}

/**
 * CLI - Commands - Config IO - Get Migrate Skipped Message.
 *
 * The warning after a migration that skipped files. When the target already had a
 * config.json or .env, it names the files left at the root and why.
 *
 * @param {Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result} result - Result.
 *
 * @returns {Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns}
 *
 * @since 2.7.0
 */
function getMigrateSkippedMessage(result: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result): Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns {
  if (result['takenEntries'].length === 0) {
    return `Skipped existing entries in "${result['targetPath']}": ${result['skipped'].join(', ')}.`;
  }

  const leftNames: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames = (result['skipped'].length > 1) ? `${result['skipped'].slice(0, -1).join(', ')} and ${result['skipped'][result['skipped'].length - 1] ?? ''}` : (result['skipped'][0] ?? '');

  return `Left ${leftNames} in "${dirname(result['targetPath'])}" because "${result['targetPath']}" already has a ${result['takenEntries'].join(' and a ')}.`;
}

/**
 * CLI - Commands - Config IO - Rename Worker Folder.
 *
 * Validates both slugs and atomically renames an existing named XDG worker
 * folder without overwriting existing destinations or following symlinks.
 *
 * @param {Cli_Commands_ConfigIo_RenameWorkerFolder_OldName} oldName - Old name.
 * @param {Cli_Commands_ConfigIo_RenameWorkerFolder_NewName} newName - New name.
 *
 * @returns {Cli_Commands_ConfigIo_RenameWorkerFolder_Returns}
 *
 * @since 2.7.0
 */
function renameWorkerFolder(
  oldName: Cli_Commands_ConfigIo_RenameWorkerFolder_OldName,
  newName: Cli_Commands_ConfigIo_RenameWorkerFolder_NewName,
): Cli_Commands_ConfigIo_RenameWorkerFolder_Returns {
  assertValidWorkerFolderName(oldName);
  assertValidWorkerFolderName(newName);

  return Bootstrap.renameConfigSubdir(APP_NAME, oldName, newName);
}

/**
 * CLI - Commands - Config IO - Delete Worker Folder.
 *
 * Validates the folder slug and deletes an existing named XDG worker folder
 * and its nested files cleanly without following external symlinks.
 *
 * @param {Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName} folderName - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns}
 *
 * @since 2.7.0
 */
function deleteWorkerFolder(folderName: Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName): Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns {
  assertValidWorkerFolderName(folderName);

  Bootstrap.deleteConfigSubdir(APP_NAME, folderName);

  return;
}

/**
 * CLI - Commands - Config IO - Load Env For Config.
 *
 * Loads only the .env beside the active config.json, after undoing what the
 * previous folder's .env set, so one Worker's secrets never reach another.
 * NODE_* keys are skipped with a warning naming the key, never its value.
 *
 * @param {Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_ConfigIo_LoadEnvForConfig_Returns}
 *
 * @since 2.7.0
 */
function loadEnvForConfig(configDir: Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir): Cli_Commands_ConfigIo_LoadEnvForConfig_Returns {
  for (const loadedEnvPair of loadedEnvEntries) {
    const loadedKey: Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedKey = loadedEnvPair[0];
    const loadedEntry: Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntry = loadedEnvPair[1];

    if (process.env[loadedKey] === loadedEntry['loadedValue']) {
      if (loadedEntry['originalValue'] === undefined) {
        Reflect.deleteProperty(process.env, loadedKey);
      } else {
        Reflect.set(process.env, loadedKey, loadedEntry['originalValue']);
      }
    }
  }

  loadedEnvEntries.clear();

  const envFilePath: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath = getEnvFilePath(configDir);
  const skippedKeys: Cli_Commands_ConfigIo_LoadEnvForConfig_SkippedKeys = new Set([...readEnvFileEntries(envFilePath).keys()].filter((key) => key.startsWith('NODE_') === true));
  const beforeEnv: Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv = { ...process.env };

  try {
    Bootstrap.loadEnv(configDir);
  } finally {
    for (const envPair of Object.entries(process.env)) {
      const envKey: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey = envPair[0];
      const envValue: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue = envPair[1];

      if (beforeEnv[envKey] === envValue) {
        continue;
      }

      // NODE_OPTIONS and other NODE_* keys change how every Node.js child process (Wrangler included) starts.
      if (envKey.startsWith('NODE_') === true) {
        if (beforeEnv[envKey] === undefined) {
          Reflect.deleteProperty(process.env, envKey);
        } else {
          Reflect.set(process.env, envKey, beforeEnv[envKey]);
        }

        skippedKeys.add(envKey);

        continue;
      }

      loadedEnvEntries.set(envKey, {
        originalValue: beforeEnv[envKey],
        loadedValue: envValue,
      });
    }

    for (const skippedKey of skippedKeys) {
      // stderr keeps command output clean for scripts. The value is never printed.
      process.stderr.write(`Skipped ${skippedKey} in "${envFilePath}". The CLI doesn't load NODE_* keys from a worker .env.\n`);
    }
  }

  return;
}

/**
 * CLI - Commands - Config IO - Resolve Active Config Path.
 *
 * Resolves the target config.json path from an explicit path, an existing
 * worker folder, or Bootstrap discovery, seeding into the default worker
 * folder from config.sample.json on first run when no config exists yet.
 *
 * @param {Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath} [explicitPath] - Explicit path.
 * @param {Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder} [workerFolder] - Worker folder.
 *
 * @returns {Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns}
 *
 * @since 2.7.0
 */
function resolveActiveConfigPath(
  explicitPath?: Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath,
  workerFolder?: Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder,
): Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns {
  if (explicitPath !== undefined && explicitPath.trim() !== '') {
    return resolve(explicitPath);
  }

  if (workerFolder !== undefined && workerFolder.trim() !== '') {
    assertValidWorkerFolderName(workerFolder);

    const folderDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir = Bootstrap.getConfigSubdirPath(APP_NAME, workerFolder);
    const folderConfigPath: Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderConfigPath = join(folderDir, CONFIG_FILE_NAME);

    if (existsSync(folderConfigPath) === false) {
      throw new Error(`Worker folder "${workerFolder}" does not exist. Run "npx ${APP_NAME} worker list".`);
    }

    return folderConfigPath;
  }

  const discoveredDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir = findActiveConfigDir();

  if (discoveredDir !== undefined) {
    return join(discoveredDir, CONFIG_FILE_NAME);
  }

  // The first-run folder holds the .env secrets too, so it is created readable only by its owner.
  makePrivateDir(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER));

  const defaultDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir = Bootstrap.getConfigSubdir(APP_NAME, DEFAULT_WORKER_FOLDER);
  const configPath: Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath = join(defaultDir, CONFIG_FILE_NAME);
  const samplePath: Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath = getConfigSamplePath();

  if (existsSync(configPath) === false) {
    // Written owner-only from the start, since servers and tokens go in next.
    writeConfigFile(configPath, readFileSync(samplePath, 'utf-8'));

    // stderr keeps command output clean for scripts.
    process.stderr.write(`${getCreatedWorkerFolderMessage(DEFAULT_WORKER_FOLDER, configPath)}\n`);
  }

  return configPath;
}

/**
 * CLI - Commands - Config IO - Load Config.
 *
 * Reads and parses the JSON configuration file from disk. Returns unknown
 * because the parsed JSON has not been schema-validated; callers must run
 * configSchema.parse() or configSchema.safeParse() before operating on the result.
 *
 * @returns {Cli_Commands_ConfigIo_LoadConfig_Returns}
 *
 * @since 2.0.0
 */
function loadConfig(configPath: Cli_Commands_ConfigIo_LoadConfig_ConfigPath): Cli_Commands_ConfigIo_LoadConfig_Returns {
  return JSON.parse(readFileSync(configPath, 'utf-8'));
}

/**
 * CLI - Commands - Config IO - Normalize Config.
 *
 * Reorders top-level keys to match the interactive menu order
 * and sorts servers and contexts alphabetically by name.
 *
 * @returns {Cli_Commands_ConfigIo_NormalizeConfig_Returns}
 *
 * @since 2.0.0
 */
function normalizeConfig(config: Cli_Commands_ConfigIo_NormalizeConfig_Config): Cli_Commands_ConfigIo_NormalizeConfig_Returns {
  const sortedServers: Cli_Commands_ConfigIo_NormalizeConfig_SortedServers = [...config['servers']].sort(
    (a, b) => a['name'].localeCompare(b['name']),
  );

  const sortedContexts: Cli_Commands_ConfigIo_NormalizeConfig_SortedContexts = [...config['contexts']].sort(
    (a, b) => a['name'].localeCompare(b['name']),
  );

  return {
    servers: sortedServers,
    contexts: sortedContexts,
    settings: config['settings'],
  };
}

/**
 * CLI - Commands - Config IO - Save Config.
 *
 * Normalizes key ordering and serializes the configuration
 * object to JSON, then writes it to disk.
 *
 * @returns {Cli_Commands_ConfigIo_SaveConfig_Returns}
 *
 * @since 2.0.0
 */
function saveConfig(configPath: Cli_Commands_ConfigIo_SaveConfig_ConfigPath, config: Cli_Commands_ConfigIo_SaveConfig_Config): Cli_Commands_ConfigIo_SaveConfig_Returns {
  const resolvedPath: Cli_Commands_ConfigIo_SaveConfig_ResolvedPath = resolve(configPath);

  makePrivateDir(dirname(resolvedPath));
  writeConfigFile(resolvedPath, `${JSON.stringify(normalizeConfig(config), null, 2)}\n`);

  return;
}

/**
 * CLI - Commands - Config IO - Write Config File.
 *
 * Replaces config.json through an owner-only temporary file renamed over it, so the file
 * holding server and context tokens is never half written or readable by others.
 * Temporary files left by an earlier interrupted write are swept first.
 *
 * @param {Cli_Commands_ConfigIo_WriteConfigFile_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_ConfigIo_WriteConfigFile_Content}    content    - Content.
 *
 * @returns {Cli_Commands_ConfigIo_WriteConfigFile_Returns}
 *
 * @since 2.7.0
 */
function writeConfigFile(configPath: Cli_Commands_ConfigIo_WriteConfigFile_ConfigPath, content: Cli_Commands_ConfigIo_WriteConfigFile_Content): Cli_Commands_ConfigIo_WriteConfigFile_Returns {
  sweepStaleTempFiles(dirname(configPath), LIB_REGEX_CONFIG_TEMP_FILE);

  const temporaryPath: Cli_Commands_ConfigIo_WriteConfigFile_TemporaryPath = join(dirname(configPath), `.${CONFIG_FILE_NAME}.${randomBytes(6).toString('hex')}.tmp`);

  try {
    writeFileSync(temporaryPath, content, {
      mode: parseInt('600', 8),
      flag: 'wx',
    });

    // The mode above is narrowed by the umask only, never widened, but chmod makes it exact.
    chmodSync(temporaryPath, parseInt('600', 8));

    renameSync(temporaryPath, configPath);
  } catch (error) {
    rmSync(temporaryPath, { force: true });

    throw error;
  }

  return;
}

/**
 * CLI - Commands - Config IO - Find Active Config Dir.
 *
 * Returns the folder whose config.json commands use when no --worker or --config
 * is given, searching the working directory, project root, and worker folders
 * without creating anything.
 *
 * @returns {Cli_Commands_ConfigIo_FindActiveConfigDir_Returns}
 *
 * @since 2.7.0
 */
function findActiveConfigDir(): Cli_Commands_ConfigIo_FindActiveConfigDir_Returns {
  makePrivateConfigRoot();

  return Bootstrap.resolveFileDir(APP_NAME, CONFIG_FILE_NAME, [
    'cwd',
    'project-root',
    'config-dir',
    'config-subdirs',
  ]);
}

/**
 * CLI - Commands - Config IO - Get Worker Folder Name.
 *
 * Returns the worker folder name when config.json sits directly inside a worker
 * folder, or undefined for a config.json anywhere else.
 *
 * @param {Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_GetWorkerFolderName_Returns}
 *
 * @since 2.7.0
 */
function getWorkerFolderName(configPath: Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigPath): Cli_Commands_ConfigIo_GetWorkerFolderName_Returns {
  let configRoot: Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigRoot = '';

  try {
    configRoot = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER));
  } catch {
    return undefined;
  }

  const folderDir: Cli_Commands_ConfigIo_GetWorkerFolderName_FolderDir = dirname(resolve(configPath));
  const folderName: Cli_Commands_ConfigIo_GetWorkerFolderName_FolderName = basename(folderDir);

  if (dirname(folderDir) !== resolve(configRoot) || Bootstrap.isValidConfigSubdirName(folderName) === false) {
    return undefined;
  }

  return folderName;
}

/**
 * CLI - Commands - Config IO - Get Deploy Hint.
 *
 * Builds the "Run deploy to apply" hint, adding --worker when the change was
 * made in a worker folder so the hint deploys the same Worker.
 *
 * @param {Cli_Commands_ConfigIo_GetDeployHint_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_GetDeployHint_Returns}
 *
 * @since 2.7.0
 */
function getDeployHint(configPath: Cli_Commands_ConfigIo_GetDeployHint_ConfigPath): Cli_Commands_ConfigIo_GetDeployHint_Returns {
  const folderName: Cli_Commands_ConfigIo_GetDeployHint_FolderName = getWorkerFolderName(configPath);

  if (folderName === undefined) {
    return `Run "npx ${APP_NAME} deploy" to apply.`;
  }

  return `Run "npx ${APP_NAME} deploy --worker ${folderName}" to apply.`;
}

/**
 * CLI - Commands - Config IO - Get Delete Worker Folder Prompt.
 *
 * Builds the delete confirmation, which says the folder's .env secrets go too
 * and that the deployed Worker stays.
 *
 * @param {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName} folderName - Folder name.
 * @param {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse}      inUse      - In use.
 *
 * @returns {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns}
 *
 * @since 2.7.0
 */
function getDeleteWorkerFolderPrompt(
  folderName: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName,
  inUse: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse,
): Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns {
  const inUseNote: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote = (inUse === true) ? ' (currently in use)' : '';

  return [
    `Delete worker folder "${folderName}"${inUseNote}?`,
    'Its .env file goes too, with the Cloudflare API token and any other secrets in it.',
    'The deployed Worker stays on Cloudflare.',
  ].join(' ');
}

/**
 * CLI - Commands - Config IO - Get Created Worker Folder Message.
 *
 * The one line shown wherever a worker folder is created, whether by the worker
 * create command, the menu, or the first run.
 *
 * @param {Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_FolderName} folderName - Folder name.
 * @param {Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_Returns}
 *
 * @since 2.7.0
 */
function getCreatedWorkerFolderMessage(
  folderName: Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_FolderName,
  configPath: Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_ConfigPath,
): Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_Returns {
  return `Created worker folder "${folderName}" at "${configPath}".`;
}

export {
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
  hasLegacyRootConfig,
  listWorkerFolders,
  loadConfig,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
  saveConfig,
  writeConfigFile,
};
