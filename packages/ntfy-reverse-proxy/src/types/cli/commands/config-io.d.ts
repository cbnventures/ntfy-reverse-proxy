import type { Bootstrap } from '@cbnventures/nova/toolkit';

import type { Lib_Schema_ConfigSchema } from '../../lib/schema.d.ts';

/**
 * CLI - Commands - Config IO.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_LoadedEnvEntryOriginalValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadedEnvEntryLoadedValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadedEnvEntry = {
  originalValue: Cli_Commands_ConfigIo_LoadedEnvEntryOriginalValue;
  loadedValue: Cli_Commands_ConfigIo_LoadedEnvEntryLoadedValue;
};

export type Cli_Commands_ConfigIo_LoadedEnvEntries = Map<string, Cli_Commands_ConfigIo_LoadedEnvEntry>;

export type Cli_Commands_ConfigIo_PairedConfigEntries = string[];

/**
 * CLI - Commands - Config IO - Assert Valid Worker Folder Name.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_AssertValidWorkerFolderName_FolderName = string;

export type Cli_Commands_ConfigIo_AssertValidWorkerFolderName_Returns = void;

/**
 * CLI - Commands - Config IO - Build Starter Config.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_BuildStarterConfig_SampleConfig = Lib_Schema_ConfigSchema;

export type Cli_Commands_ConfigIo_BuildStarterConfig_FolderName = string;

export type Cli_Commands_ConfigIo_BuildStarterConfig_Returns = Lib_Schema_ConfigSchema;

export type Cli_Commands_ConfigIo_BuildStarterConfig_CandidateWorkerName = string;

export type Cli_Commands_ConfigIo_BuildStarterConfig_WorkerName = string;

/**
 * CLI - Commands - Config IO - Create Worker Folder.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_Returns = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath = string;

/**
 * CLI - Commands - Config IO - Delete Worker Folder.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName = string;

export type Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns = void;

/**
 * CLI - Commands - Config IO - Discover Config Dirs.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns = string[];

/**
 * CLI - Commands - Config IO - Find Active Config Dir.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_FindActiveConfigDir_Returns = string | undefined;

/**
 * CLI - Commands - Config IO - Get Created Worker Folder Message.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_FolderName = string;

export type Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_ConfigPath = string;

export type Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_Returns = string;

/**
 * CLI - Commands - Config IO - Get Delete Worker Folder Prompt.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName = string;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse = boolean;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns = string;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote = string;

/**
 * CLI - Commands - Config IO - Get Deploy Hint.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_GetDeployHint_ConfigPath = string;

export type Cli_Commands_ConfigIo_GetDeployHint_Returns = string;

export type Cli_Commands_ConfigIo_GetDeployHint_FolderName = string | undefined;

/**
 * CLI - Commands - Config IO - Get Migrate Skipped Message.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultTargetPath = string;

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultSkipped = string[];

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultTakenEntries = string[];

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result = {
  targetPath: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultTargetPath;
  skipped: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultSkipped;
  takenEntries: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultTakenEntries;
};

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns = string;

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames = string;

/**
 * CLI - Commands - Config IO - Get Worker Folder Name.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigPath = string;

export type Cli_Commands_ConfigIo_GetWorkerFolderName_Returns = string | undefined;

export type Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigRoot = string;

export type Cli_Commands_ConfigIo_GetWorkerFolderName_FolderDir = string;

export type Cli_Commands_ConfigIo_GetWorkerFolderName_FolderName = string;

/**
 * CLI - Commands - Config IO - Has Legacy Root Config.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns = boolean;

export type Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir = string;

/**
 * CLI - Commands - Config IO - List Worker Folders.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_ListWorkerFolders_Returns = string[];

/**
 * CLI - Commands - Config IO - Load Config.
 *
 * @since 2.0.0
 */
export type Cli_Commands_ConfigIo_LoadConfig_Returns = unknown;

export type Cli_Commands_ConfigIo_LoadConfig_ConfigPath = string;

export type Cli_Commands_ConfigIo_LoadConfig_ConfigRaw = string;

export type Cli_Commands_ConfigIo_LoadConfig_Parsed = unknown;

/**
 * CLI - Commands - Config IO - Load Env For Config.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_Returns = void;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedKey = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntryOriginalValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntryLoadedValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntry = {
  originalValue: Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntryOriginalValue;
  loadedValue: Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntryLoadedValue;
};

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_SkippedKeys = Set<string>;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv = Record<string, string | undefined>;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue = string | undefined;

/**
 * CLI - Commands - Config IO - Make Private Config Root.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_MakePrivateConfigRoot_Returns = void;

/**
 * CLI - Commands - Config IO - Migrate Legacy Root Config.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns_TakenEntries = string[];

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns = ReturnType<typeof Bootstrap.migrateRootConfigToSubdir> & {
  takenEntries: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns_TakenEntries;
};

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries = string[];

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_HasRootEntries = boolean;

/**
 * CLI - Commands - Config IO - Normalize Config.
 *
 * @since 2.0.0
 */
export type Cli_Commands_ConfigIo_NormalizeConfig_Returns = Lib_Schema_ConfigSchema;

export type Cli_Commands_ConfigIo_NormalizeConfig_Config = Lib_Schema_ConfigSchema;

export type Cli_Commands_ConfigIo_NormalizeConfig_SortedServers = Lib_Schema_ConfigSchema['servers'];

export type Cli_Commands_ConfigIo_NormalizeConfig_SortedContexts = Lib_Schema_ConfigSchema['contexts'];

/**
 * CLI - Commands - Config IO - Rename Worker Folder.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_RenameWorkerFolder_OldName = string;

export type Cli_Commands_ConfigIo_RenameWorkerFolder_NewName = string;

export type Cli_Commands_ConfigIo_RenameWorkerFolder_Returns = string;

/**
 * CLI - Commands - Config IO - Resolve Active Config Path.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderConfigPath = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir = string | undefined;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath = string;

/**
 * CLI - Commands - Config IO - Save Config.
 *
 * @since 2.0.0
 */
export type Cli_Commands_ConfigIo_SaveConfig_Returns = void;

export type Cli_Commands_ConfigIo_SaveConfig_ConfigPath = string;

export type Cli_Commands_ConfigIo_SaveConfig_Config = Lib_Schema_ConfigSchema;

export type Cli_Commands_ConfigIo_SaveConfig_ResolvedPath = string;

/**
 * CLI - Commands - Config IO - Write Config File.
 *
 * @since 2.7.0
 */
export type Cli_Commands_ConfigIo_WriteConfigFile_ConfigPath = string;

export type Cli_Commands_ConfigIo_WriteConfigFile_Content = string;

export type Cli_Commands_ConfigIo_WriteConfigFile_Returns = void;

export type Cli_Commands_ConfigIo_WriteConfigFile_TemporaryPath = string;
