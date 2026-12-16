import type { Stats } from 'node:fs';

import type { Logger } from '@cbnventures/nova/toolkit';
import type { MockInstance, vi } from 'vitest';

import type { Runner as CloudflareClient } from '../../../../lib/cloudflare.js';
import type { Runner as PublicDnsAdapter } from '../../../../lib/public-dns.js';
import type { Lib_Schema_ConfigSchema, Lib_Schema_ContextConfig, Lib_Schema_SettingsConfig } from '../../../lib/schema.d.ts';
import type { Shared_CloudflareAccount, Shared_CloudflareZone } from '../../../shared.d.ts';

/**
 * Tests - CLI - Commands - Deploy.
 *
 * @since 2.5.0
 */
export type Tests_Cli_Commands_Deploy_ZoneInfo = Shared_CloudflareZone & {};

export type Tests_Cli_Commands_Deploy_Settings = Lib_Schema_SettingsConfig & {};

export type Tests_Cli_Commands_Deploy_Contexts = Array<Lib_Schema_ContextConfig & {}>;

export type Tests_Cli_Commands_Deploy_TwoAccounts = Shared_CloudflareAccount[];

export type Tests_Cli_Commands_Deploy_WorkersDevConfig = Lib_Schema_ConfigSchema & {};

/**
 * Tests - CLI - Commands - Deploy - Check Readiness - Confirms Custom Domains And Email Routing.
 *
 * @since 2.5.0
 */
export type Tests_Cli_Commands_Deploy_CheckReadiness_ConfirmsCustomDomainsAndEmailRouting_PendingSpy = MockInstance<typeof PublicDnsAdapter['findPendingRecords']>;

export type Tests_Cli_Commands_Deploy_CheckReadiness_ConfirmsCustomDomainsAndEmailRouting_InfoSpy = MockInstance<typeof Logger['info']>;

/**
 * Tests - CLI - Commands - Deploy - Check Readiness - Skips The Dns Checks When Public Dns Cannot Be Reached.
 *
 * @since 2.6.2
 */
export type Tests_Cli_Commands_Deploy_CheckReadiness_SkipsTheDnsChecksWhenPublicDnsCannotBeReached_WarnSpy = MockInstance<typeof Logger['warn']>;

/**
 * Tests - CLI - Commands - Deploy - Check Readiness - Warns About Pending Domains And Missing Email Routing.
 *
 * @since 2.5.0
 */
export type Tests_Cli_Commands_Deploy_CheckReadiness_WarnsAboutPendingDomainsAndMissingEmailRouting_WarnSpy = MockInstance<typeof Logger['warn']>;

/**
 * Tests - CLI - Commands - Deploy - Env Handling - Does Not Leak Worker Token Across Switches.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalCwd = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalXdg = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalAppData = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalToken = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_TempRoot = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_ConfigHome = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_RootDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerADir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerBDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerAConfigPath = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_ChildProcessModule = Record<string, unknown>;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnSyncMock = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnOptionsCwd = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnOptionsEnv = Record<string, string | undefined>;

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnOptions = {
  cwd?: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnOptionsCwd;
  env?: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnOptionsEnv;
};

export type Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnArgs = string[];

/**
 * Tests - CLI - Commands - Deploy - Env Handling - Ignores Cwd And Project Root Env Files For A Worker.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_OriginalCwd = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_OriginalToken = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_TempRoot = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_WorkDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_WorkerDir = string;

/**
 * Tests - CLI - Commands - Deploy - Env Handling - Keeps Prompted Token Out Of Process Env.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalCwd = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalXdg = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalAppData = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalToken = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_TempRoot = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ConfigHome = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_RootDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerADir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerBDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerAConfigPath = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_InfoSpy = MockInstance<typeof Logger['info']>;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ChildProcessModule = Record<string, unknown>;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnSyncMock = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ListAccountsSpy = MockInstance<typeof CloudflareClient['listAccounts']>;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SubdomainSpy = MockInstance<typeof CloudflareClient['getWorkersSubdomain']>;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnOptionsEnv = Record<string, string | undefined>;

export type Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnOptions = {
  env?: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnOptionsEnv;
};

/**
 * Tests - CLI - Commands - Deploy - Env Handling - Replaces The Env File Atomically When Saving The Token.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_TempRoot = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_EnvPath = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_InodeBefore = number;

export type Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_StatsAfter = Stats;

/**
 * Tests - CLI - Commands - Deploy - Env Handling - Saves And Reads Per Folder Env.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalCwd = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalXdg = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalAppData = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalToken = string | undefined;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_TempRoot = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_ConfigHome = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_RootDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkerDir = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_StderrSpy = MockInstance;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkerEnvPath = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_FileModeOctal = string;

/**
 * Tests - CLI - Commands - Deploy - Env Handling - Saves A Token With Replacement Patterns Literally.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_EnvHandling_SavesATokenWithReplacementPatternsLiterally_TempRoot = string;

export type Tests_Cli_Commands_Deploy_EnvHandling_SavesATokenWithReplacementPatternsLiterally_EnvPath = string;

/**
 * Tests - CLI - Commands - Deploy - node:child_process.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_NodeChildProcess_SpawnSync = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Commands - Deploy - Restore Env.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_RestoreEnv_Key = string;

export type Tests_Cli_Commands_Deploy_RestoreEnv_Value = string | undefined;

export type Tests_Cli_Commands_Deploy_RestoreEnv_Returns = void;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_OriginalXdg = string | undefined;

export type Tests_Cli_Commands_Deploy_WorkersDev_OriginalAppData = string | undefined;

export type Tests_Cli_Commands_Deploy_WorkersDev_OriginalToken = string | undefined;

export type Tests_Cli_Commands_Deploy_WorkersDev_OriginalAccountId = string | undefined;

export type Tests_Cli_Commands_Deploy_WorkersDev_TempRoot = string;

export type Tests_Cli_Commands_Deploy_WorkersDev_WorkerDir = string;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Asks Which Account To Use When Several Are Reachable.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_AsksWhichAccountToUseWhenSeveralAreReachable_AccountId = string | undefined;

export type Tests_Cli_Commands_Deploy_WorkersDev_AsksWhichAccountToUseWhenSeveralAreReachable_CancelledAccountId = string | undefined;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Builds The Workers Dev Url From The Account Subdomain.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_BuildsTheWorkersDevUrlFromTheAccountSubdomain_RegisteredUrl = string | undefined;

export type Tests_Cli_Commands_Deploy_WorkersDev_BuildsTheWorkersDevUrlFromTheAccountSubdomain_UnregisteredUrl = string | undefined;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Deploys To Workers Dev Without Looking Up A Zone.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_ConfigPath = string;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_InfoSpy = MockInstance<typeof Logger['info']>;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_FindZoneSpy = MockInstance<typeof CloudflareClient['findZone']>;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_PermissionsSpy = MockInstance<typeof CloudflareClient['findMissingPermissions']>;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_DomainsSpy = MockInstance<typeof CloudflareClient['listWorkerDomains']>;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_StdoutSpy = MockInstance<typeof process.stdout.write>;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_ChildProcessModule = Record<string, unknown>;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_SpawnSyncMock = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_Output = string;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_Toml = string;

export type Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_SpawnOptions = Record<string, Record<string, string | undefined>>;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Explains How To Choose An Account Without A Prompt.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_ExplainsHowToChooseAnAccountWithoutAPrompt_SeveralError = Promise<string | undefined>;

export type Tests_Cli_Commands_Deploy_WorkersDev_ExplainsHowToChooseAnAccountWithoutAPrompt_NoneError = Promise<string | undefined>;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Points To Account Api Tokens When Permissions Are Missing.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_PointsToAccountApiTokensWhenPermissionsAreMissing_ConfigPath = string;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Prefers The Configured Account From The Worker Env File Then The Shell.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_PrefersTheConfiguredAccountFromTheWorkerEnvFileThenTheShell_ShellAccountId = string | undefined;

export type Tests_Cli_Commands_Deploy_WorkersDev_PrefersTheConfiguredAccountFromTheWorkerEnvFileThenTheShell_FileAccountId = string | undefined;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Rejects A Configured Account Even When Only One Other Account Is Reachable.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_RejectsAConfiguredAccountEvenWhenOnlyOneOtherAccountIsReachable_UnreachableError = Promise<string | undefined>;

export type Tests_Cli_Commands_Deploy_WorkersDev_RejectsAConfiguredAccountEvenWhenOnlyOneOtherAccountIsReachable_MalformedError = Promise<string | undefined>;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Stops Before Wrangler When The Account Has No Workers Dev Subdomain.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_ConfigPath = string;

export type Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_KvSpy = MockInstance<typeof CloudflareClient['listKvNamespaces']>;

export type Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_ChildProcessModule = Record<string, unknown>;

export type Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_SpawnSyncMock = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev - Uses The Only Account The Token Can Reach.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDev_UsesTheOnlyAccountTheTokenCanReach_AccountId = string | undefined;
