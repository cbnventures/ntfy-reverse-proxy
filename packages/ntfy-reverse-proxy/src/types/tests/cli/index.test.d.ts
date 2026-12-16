import type { Command } from 'commander';
import type { Mock, MockInstance } from 'vitest';

/**
 * Tests - CLI - Index - CliWorker.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_TempRoot = string;

export type Tests_Cli_Index_CliWorker_ConfigHome = string;

export type Tests_Cli_Index_CliWorker_WorkDir = string;

export type Tests_Cli_Index_CliWorker_OriginalCwd = string;

export type Tests_Cli_Index_CliWorker_OriginalXdg = string | undefined;

export type Tests_Cli_Index_CliWorker_OriginalAppData = string | undefined;

export type Tests_Cli_Index_CliWorker_OriginalExitCode = typeof process.exitCode;

/**
 * Tests - CLI - Index - CliWorker - Adds The Worker Flag To Deploy Hints.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_AddsTheWorkerFlagToDeployHints_InfoSpy = MockInstance;

/**
 * Tests - CLI - Index - CliWorker - Describes Worker Options In Plain Words.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Program = Command;

export type Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Texts = string[];

export type Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Pending = Command[];

export type Tests_Cli_Index_CliWorker_DescribesWorkerOptionsInPlainWords_Command = Command;

/**
 * Tests - CLI - Index - CliWorker - Explains A Bad Worker Folder Name In Plain Words.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_ErrorSpy = MockInstance;

export type Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_Commands = string[][];

export type Tests_Cli_Index_CliWorker_ExplainsABadWorkerFolderNameInPlainWords_Args = string[];

/**
 * Tests - CLI - Index - CliWorker - Handles Edge Cases.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_HandlesEdgeCases_InfoSpy = MockInstance;

export type Tests_Cli_Index_CliWorker_HandlesEdgeCases_WarnSpy = MockInstance;

export type Tests_Cli_Index_CliWorker_HandlesEdgeCases_ErrorSpy = MockInstance;

export type Tests_Cli_Index_CliWorker_HandlesEdgeCases_RootDir = string;

export type Tests_Cli_Index_CliWorker_HandlesEdgeCases_InvalidConfigPath = string;

/**
 * Tests - CLI - Index - CliWorker - Lists Worker Folders With Names And The Current One.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_AlphaConfigPath = string;

export type Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_BetaConfigPath = string;

export type Tests_Cli_Index_CliWorker_ListsWorkerFoldersWithNamesAndTheCurrentOne_StdoutSpy = MockInstance;

/**
 * Tests - CLI - Index - CliWorker - Manages Folders.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_ManagesFolders_InfoSpy = MockInstance;

export type Tests_Cli_Index_CliWorker_ManagesFolders_StdoutSpy = MockInstance;

/**
 * Tests - CLI - Index - CliWorker - Migrates Legacy Root.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_MigratesLegacyRoot_InfoSpy = MockInstance;

export type Tests_Cli_Index_CliWorker_MigratesLegacyRoot_RootDir = string;

/**
 * Tests - CLI - Index - CliWorker - Notes Which Worker Folder Is Used When Several Exist.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_NotesWhichWorkerFolderIsUsedWhenSeveralExist_AlphaConfigPath = string;

export type Tests_Cli_Index_CliWorker_NotesWhichWorkerFolderIsUsedWhenSeveralExist_StderrSpy = MockInstance;

/**
 * Tests - CLI - Index - CliWorker - Prevalidates Delete.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_PrevalidatesDelete_ErrorSpy = MockInstance;

/**
 * Tests - CLI - Index - CliWorker - Rejects A Mistyped Worker Folder.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_RejectsAMistypedWorkerFolder_ErrorSpy = MockInstance;

/**
 * Tests - CLI - Index - CliWorker - Uses The Env Next To A Config Path.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_UsesTheEnvNextToAConfigPath_CustomDir = string;

export type Tests_Cli_Index_CliWorker_UsesTheEnvNextToAConfigPath_CustomConfigPath = string;

/**
 * Tests - CLI - Index - CliWorker - Warns About Secrets When Deleting In A Terminal.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptsMock = Mock;

export type Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_WarnSpy = MockInstance;

export type Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_OriginalIsTty = boolean | undefined;

export type Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptQuestionMessage = string;

export type Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptQuestion = {
  message: Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptQuestionMessage;
};

export type Tests_Cli_Index_CliWorker_WarnsAboutSecretsWhenDeletingInATerminal_PromptMessage = string;

/**
 * Tests - CLI - Index - Prompts.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Index_Prompts_PromptsDefault = Mock;
