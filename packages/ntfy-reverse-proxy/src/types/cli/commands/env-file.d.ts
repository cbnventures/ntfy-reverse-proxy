import type { Stats } from 'node:fs';

/**
 * CLI - Commands - Env File.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_WarnedSharedRootKeys = Set<string>;

/**
 * CLI - Commands - Env File - Get Env File Path.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_GetEnvFilePath_ConfigDir = string;

export type Cli_Commands_EnvFile_GetEnvFilePath_Returns = string;

/**
 * CLI - Commands - Env File - Stale Temp File Age Ms.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_StaleTempFileAgeMs = number;

/**
 * CLI - Commands - Env File - Is Env Value Tail.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_IsEnvValueTail_Tail = string;

export type Cli_Commands_EnvFile_IsEnvValueTail_Returns = boolean;

export type Cli_Commands_EnvFile_IsEnvValueTail_TrimmedTail = string;

/**
 * CLI - Commands - Env File - Make Private Dir.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_MakePrivateDir_DirPath = string;

export type Cli_Commands_EnvFile_MakePrivateDir_Returns = void;

export type Cli_Commands_EnvFile_MakePrivateDir_PrivateMode = number;

export type Cli_Commands_EnvFile_MakePrivateDir_FirstCreated = string | undefined;

export type Cli_Commands_EnvFile_MakePrivateDir_Stop = string;

export type Cli_Commands_EnvFile_MakePrivateDir_Current = string;

/**
 * CLI - Commands - Env File - Parse Env Content.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_ParseEnvContent_Content = string;

export type Cli_Commands_EnvFile_ParseEnvContent_Returns = Map<string, string>;

export type Cli_Commands_EnvFile_ParseEnvContent_Entries = Map<string, string>;

export type Cli_Commands_EnvFile_ParseEnvContent_TrimmedLine = string;

export type Cli_Commands_EnvFile_ParseEnvContent_Match = RegExpMatchArray | null;

export type Cli_Commands_EnvFile_ParseEnvContent_Key = string;

export type Cli_Commands_EnvFile_ParseEnvContent_Value = string | undefined;

/**
 * CLI - Commands - Env File - Parse Env Value.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_ParseEnvValue_RawValue = string;

export type Cli_Commands_EnvFile_ParseEnvValue_Returns = string | undefined;

export type Cli_Commands_EnvFile_ParseEnvValue_TrimmedValue = string;

export type Cli_Commands_EnvFile_ParseEnvValue_SingleQuoteEnd = number;

export type Cli_Commands_EnvFile_ParseEnvValue_Result = string;

export type Cli_Commands_EnvFile_ParseEnvValue_Escaped = boolean;

export type Cli_Commands_EnvFile_ParseEnvValue_Position = number;

/**
 * CLI - Commands - Env File - Read Env File Entries.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_ReadEnvFileEntries_EnvFilePath = string;

export type Cli_Commands_EnvFile_ReadEnvFileEntries_Returns = Map<string, string>;

/**
 * CLI - Commands - Env File - Read Env File Value.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_ReadEnvFileValue_EnvFilePath = string;

export type Cli_Commands_EnvFile_ReadEnvFileValue_Key = string;

export type Cli_Commands_EnvFile_ReadEnvFileValue_Returns = string | undefined;

export type Cli_Commands_EnvFile_ReadEnvFileValue_Value = string | undefined;

/**
 * CLI - Commands - Env File - Read Env Value.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_ReadEnvValue_Key = string;

export type Cli_Commands_EnvFile_ReadEnvValue_ConfigDir = string;

export type Cli_Commands_EnvFile_ReadEnvValue_Returns = string | undefined;

export type Cli_Commands_EnvFile_ReadEnvValue_EnvFilePath = string;

export type Cli_Commands_EnvFile_ReadEnvValue_FileValue = string | undefined;

export type Cli_Commands_EnvFile_ReadEnvValue_ShellValue = string | undefined;

/**
 * CLI - Commands - Env File - Sweep Stale Temp Files.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_SweepStaleTempFiles_DirPath = string;

export type Cli_Commands_EnvFile_SweepStaleTempFiles_Pattern = RegExp;

export type Cli_Commands_EnvFile_SweepStaleTempFiles_Returns = void;

export type Cli_Commands_EnvFile_SweepStaleTempFiles_Names = string[];

export type Cli_Commands_EnvFile_SweepStaleTempFiles_Cutoff = number;

export type Cli_Commands_EnvFile_SweepStaleTempFiles_TempPath = string;

export type Cli_Commands_EnvFile_SweepStaleTempFiles_TempStats = Stats;

/**
 * CLI - Commands - Env File - Warn About Shared Root Key.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_WarnAboutSharedRootKey_EnvFilePath = string;

export type Cli_Commands_EnvFile_WarnAboutSharedRootKey_Key = string;

export type Cli_Commands_EnvFile_WarnAboutSharedRootKey_Returns = void;

export type Cli_Commands_EnvFile_WarnAboutSharedRootKey_SharedEnvPath = string;

export type Cli_Commands_EnvFile_WarnAboutSharedRootKey_WarningKey = string;

/**
 * CLI - Commands - Env File - Write Env Value.
 *
 * @since 2.7.0
 */
export type Cli_Commands_EnvFile_WriteEnvValue_Key = string;

export type Cli_Commands_EnvFile_WriteEnvValue_Value = string;

export type Cli_Commands_EnvFile_WriteEnvValue_ConfigDir = string;

export type Cli_Commands_EnvFile_WriteEnvValue_Returns = void;

export type Cli_Commands_EnvFile_WriteEnvValue_EnvFilePath = string;

export type Cli_Commands_EnvFile_WriteEnvValue_Line = string;

export type Cli_Commands_EnvFile_WriteEnvValue_Content = string;

export type Cli_Commands_EnvFile_WriteEnvValue_Regex = RegExp;

export type Cli_Commands_EnvFile_WriteEnvValue_TemporaryPath = string;
