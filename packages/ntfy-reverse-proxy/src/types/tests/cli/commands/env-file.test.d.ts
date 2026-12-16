import type { MockInstance } from 'vitest';

/**
 * Tests - CLI - Commands - Env File - Env File.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_EnvFile_EnvFile_TestKey = string;

export type Tests_Cli_Commands_EnvFile_EnvFile_TempRoot = string;

export type Tests_Cli_Commands_EnvFile_EnvFile_ConfigRoot = string;

export type Tests_Cli_Commands_EnvFile_EnvFile_WorkerDir = string;

export type Tests_Cli_Commands_EnvFile_EnvFile_OriginalXdg = string | undefined;

export type Tests_Cli_Commands_EnvFile_EnvFile_OriginalAppData = string | undefined;

export type Tests_Cli_Commands_EnvFile_EnvFile_OriginalShellValue = string | undefined;

/**
 * Tests - CLI - Commands - Env File - Env File - Parses Values The Same Way As Nova Load Env.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_Cases = [string, string | undefined][];

export type Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_CaseDir = string;

export type Tests_Cli_Commands_EnvFile_EnvFile_ParsesValuesTheSameWayAsNovaLoadEnv_NovaValue = string | undefined;

/**
 * Tests - CLI - Commands - Env File - Env File - Reads The Env Beside Config Json Before The Shell.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_EnvFile_EnvFile_ReadsTheEnvBesideConfigJsonBeforeTheShell_EnvPath = string;

/**
 * Tests - CLI - Commands - Env File - Env File - Reminds Once About A Key Left In The Shared Env.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_EnvFile_EnvFile_RemindsOnceAboutAKeyLeftInTheSharedEnv_StderrSpy = MockInstance;

export type Tests_Cli_Commands_EnvFile_EnvFile_RemindsOnceAboutAKeyLeftInTheSharedEnv_Written = string;

/**
 * Tests - CLI - Commands - Env File - Env File - Replaces An Indented Key In Place.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_EnvFile_EnvFile_ReplacesAnIndentedKeyInPlace_EnvPath = string;

/**
 * Tests - CLI - Commands - Env File - Env File - Stays Quiet When The Worker Env Has The Key.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_EnvFile_EnvFile_StaysQuietWhenTheWorkerEnvHasTheKey_StderrSpy = MockInstance;

/**
 * Tests - CLI - Commands - Env File - Env File - Sweeps Stale Temp Files On The Next Write.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_StaleTime = Date;

export type Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_OutsidePath = string;

export type Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_Listed = string[];

export type Tests_Cli_Commands_EnvFile_EnvFile_SweepsStaleTempFilesOnTheNextWrite_NewDir = string;

/**
 * Tests - CLI - Commands - Env File - Env File - Writes In Place With Replacement Patterns Literally.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_EnvFile_EnvFile_WritesInPlaceWithReplacementPatternsLiterally_EnvPath = string;
