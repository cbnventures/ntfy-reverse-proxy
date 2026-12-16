import type { Bootstrap } from '@cbnventures/nova/toolkit';
import type { MockInstance } from 'vitest';

/**
 * Tests - CLI - Commands - Config IO - ConfigIo.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_TempRoot = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ConfigHome = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WorkDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalCwd = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalXdg = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalAppData = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalToken = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_OriginalCloudflareToken = string | undefined;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Counts A Dangling Symlink In The Target Folder As Taken.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResultTargetPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResultMoved = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResultSkipped = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResultTakenEntries = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResult = {
  targetPath: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResultTargetPath;
  moved: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResultMoved;
  skipped: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResultSkipped;
  takenEntries: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_GammaResultTakenEntries;
};

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResultTargetPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResultMoved = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResultSkipped = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResultTakenEntries = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResult = {
  targetPath: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResultTargetPath;
  moved: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResultMoved;
  skipped: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResultSkipped;
  takenEntries: Tests_Cli_Commands_ConfigIo_ConfigIo_CountsADanglingSymlinkInTheTargetFolderAsTaken_DeltaResultTakenEntries;
};

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Creates Worker Folders Readable Only By Their Owner.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_StderrSpy = MockInstance;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesWorkerFoldersReadableOnlyByTheirOwner_FolderMode = number;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Derives A Valid Worker Name From The Folder Name.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_DerivesAValidWorkerNameFromTheFolderName_FolderPath = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Explains The Worker Folder Name Rule.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsTheWorkerFolderNameRule_InvalidName = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Keeps The Mode Of A Folder Picked With Config.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_PickedDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_PickedPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTheModeOfAFolderPickedWithConfig_NestedPath = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Keeps Track Of Keys Loaded Before An Env File Fails.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerADir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerBDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnv = typeof Bootstrap.loadEnv;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnvSpy = MockInstance<typeof Bootstrap.loadEnv>;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Leaves Every Old File When The Target Folder Has A Config Or Env.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResultTargetPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResultMoved = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResultSkipped = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResultTakenEntries = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResult = {
  targetPath: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResultTargetPath;
  moved: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResultMoved;
  skipped: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResultSkipped;
  takenEntries: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_AlphaResultTakenEntries;
};

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResultTargetPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResultMoved = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResultSkipped = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResultTakenEntries = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResult = {
  targetPath: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResultTargetPath;
  moved: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResultMoved;
  skipped: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResultSkipped;
  takenEntries: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesEveryOldFileWhenTheTargetFolderHasAConfigOrEnv_BetaResultTakenEntries;
};

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Loads Only The Env Next To Config JSON.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToConfigJson_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToConfigJson_WorkerDir = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Loads The Env Beside A Legacy Root Config.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsTheEnvBesideALegacyRootConfig_RootDir = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Manages Worker Folders.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_CreatedPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_ParsedSettingsWorkerName = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_ParsedSettingsBaseDomain = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_ParsedSettingsShowResponseOutput = boolean;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_ParsedSettings = {
  worker_name: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_ParsedSettingsWorkerName;
  base_domain: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_ParsedSettingsBaseDomain;
  show_response_output: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_ParsedSettingsShowResponseOutput;
};

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Parsed = {
  settings: Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_ParsedSettings;
};

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Listed = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_Discovered = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ManagesWorkerFolders_RenamedDir = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Migrates Legacy Root.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_BeforeCheck = boolean;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResultTargetPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResultMoved = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResultSkipped = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResult = {
  targetPath: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResultTargetPath;
  moved: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResultMoved;
  skipped: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRoot_MigrateResultSkipped;
};

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Names The Worker Folder In Deploy Hints.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_NamesTheWorkerFolderInDeployHints_HintConfigPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_NamesTheWorkerFolderInDeployHints_LooseConfigPath = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Rejects A Missing Worker Folder Without Creating It.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_RejectsAMissingWorkerFolderWithoutCreatingIt_MissingDir = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Resets Previous Worker Env On Switch.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerADir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerBDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviousWorkerEnvOnSwitch_WorkerCDir = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Resolves Explicit And Worker Paths.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitTarget = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitResolved = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_WorkerResolved = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExpectedWorkerDir = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Seeds Default Folder.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_StderrSpy = MockInstance;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_ResolvedPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_ExpectedPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultFolder_SeededMode = number;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Skips Node Keys From A Worker Env.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_OriginalNodeOptions = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_OriginalNodeTestKey = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_WorkerDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_StderrSpy = MockInstance;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SkipsNodeKeysFromAWorkerEnv_Written = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Sweeps Stale Temp Files On The Next Config Write.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_CreatedPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_FolderDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_StaleTime = Date;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_OutsidePath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SweepsStaleTempFilesOnTheNextConfigWrite_Listed = string[];

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Warns About Secrets In The Delete Prompt.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_IdlePrompt = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_ActivePrompt = string;

/**
 * Tests - CLI - Commands - Config IO - ConfigIo - Writes Config JSON Readable Only By Its Owner.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedMode = number;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedContent = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_SavedMode = number;
