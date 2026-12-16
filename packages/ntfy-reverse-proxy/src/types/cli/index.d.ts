import type { Command } from 'commander';

import type { Cli_Commands_Validate_ValidateConfig_Returns } from './commands/validate.d.ts';

/**
 * CLI - Index - Create Program.
 *
 * @since 2.7.0
 */
export type Cli_Index_CreateProgram_Returns = Command;

export type Cli_Index_CreateProgram_Program = Command;

export type Cli_Index_CreateProgram_WorkerCommand = Command;

export type Cli_Index_CreateProgram_Folders = string[];

export type Cli_Index_CreateProgram_ListActiveDir = string | undefined;

export type Cli_Index_CreateProgram_Current = boolean;

export type Cli_Index_CreateProgram_CurrentNote = string;

export type Cli_Index_CreateProgram_CreatedConfigPath = string;

export type Cli_Index_CreateProgram_TargetFolder = string;

export type Cli_Index_CreateProgram_MigrateResultTargetPath = string;

export type Cli_Index_CreateProgram_MigrateResultMoved = string[];

export type Cli_Index_CreateProgram_MigrateResultSkipped = string[];

export type Cli_Index_CreateProgram_MigrateResultTakenEntries = string[];

export type Cli_Index_CreateProgram_MigrateResult = {
  targetPath: Cli_Index_CreateProgram_MigrateResultTargetPath;
  moved: Cli_Index_CreateProgram_MigrateResultMoved;
  skipped: Cli_Index_CreateProgram_MigrateResultSkipped;
  takenEntries: Cli_Index_CreateProgram_MigrateResultTakenEntries;
};

export type Cli_Index_CreateProgram_NewDir = string;

export type Cli_Index_CreateProgram_TargetDir = string;

export type Cli_Index_CreateProgram_Confirmed = boolean;

export type Cli_Index_CreateProgram_DeleteActiveDir = string | undefined;

export type Cli_Index_CreateProgram_InUse = boolean;

export type Cli_Index_CreateProgram_CancelStateCancelled = boolean;

export type Cli_Index_CreateProgram_CancelState = {
  cancelled: Cli_Index_CreateProgram_CancelStateCancelled;
};

export type Cli_Index_CreateProgram_Answer = Record<string, unknown>;

export type Cli_Index_CreateProgram_ServerCommand = Command;

export type Cli_Index_CreateProgram_ServerConfigPath = string;

export type Cli_Index_CreateProgram_ContextCommand = Command;

export type Cli_Index_CreateProgram_ContextConfigPath = string;

export type Cli_Index_CreateProgram_ValidateConfigPath = string;

export type Cli_Index_CreateProgram_ValidateResult = { [Key in keyof Cli_Commands_Validate_ValidateConfig_Returns]: Cli_Commands_Validate_ValidateConfig_Returns[Key] };

export type Cli_Index_CreateProgram_GenerateConfigPath = string;

export type Cli_Index_CreateProgram_DeployConfigPath = string;

/**
 * CLI - Index - Is Direct Execution.
 *
 * @since 2.7.0
 */
export type Cli_Index_IsDirectExecution_Returns = boolean;

export type Cli_Index_IsDirectExecution_ModuleRealPath = string;

export type Cli_Index_IsDirectExecution_EntryRealPath = string;

/**
 * CLI - Index - Main.
 *
 * @since 2.0.0
 */
export type Cli_Index_Main_Argv = string[];

export type Cli_Index_Main_Returns = Promise<void>;

export type Cli_Index_Main_ConfigDirs = string[];

export type Cli_Index_Main_Program = Command;

/**
 * CLI - Index - Resolve Command Config.
 *
 * @since 2.7.0
 */
export type Cli_Index_ResolveCommandConfig_Options = Record<string, unknown>;

export type Cli_Index_ResolveCommandConfig_Returns = string;

export type Cli_Index_ResolveCommandConfig_ExplicitConfig = string | undefined;

export type Cli_Index_ResolveCommandConfig_WorkerFolder = string | undefined;

export type Cli_Index_ResolveCommandConfig_ConfigPath = string;

export type Cli_Index_ResolveCommandConfig_ConfigDirCount = number;

export type Cli_Index_ResolveCommandConfig_FolderName = string | undefined;
