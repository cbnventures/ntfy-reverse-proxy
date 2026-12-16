import prompts from 'prompts';

import type { Mock, vi } from 'vitest';

/**
 * Tests - CLI - Menu - Interactive - @cbnventures/nova/toolkit.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Bootstrap_GetConfigSubdirPath = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Bootstrap_IsValidConfigSubdirName = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Bootstrap = {
  getConfigSubdirPath: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Bootstrap_GetConfigSubdirPath;
  isValidConfigSubdirName: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Bootstrap_IsValidConfigSubdirName;
};

export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_CliHeader_Render = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_CliHeader = {
  render: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_CliHeader_Render;
};

export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger_Info = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger_Warn = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger_Error = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger = {
  info: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger_Info;
  warn: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger_Warn;
  error: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger_Error;
};

/**
 * Tests - CLI - Menu - Interactive - Chalk.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_Chalk_ChalkDefault = Record<string, (input: string) => string>;

/**
 * Tests - CLI - Menu - Interactive - Chalk Identity.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_ChalkIdentity_S = string;

export type Tests_Cli_Menu_Interactive_ChalkIdentity_Returns = string;

/**
 * Tests - CLI - Menu - Interactive - ../../../cli/commands/config-io.js.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_CreateWorkerFolder = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_DeleteWorkerFolder = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_DiscoverConfigDirs = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetCreatedWorkerFolderMessage = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetDeleteWorkerFolderPrompt = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetDeployHint = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetMigrateSkippedMessage = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetWorkerFolderName = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_HasLegacyRootConfig = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_ListWorkerFolders = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_LoadEnvForConfig = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_MigrateLegacyRootConfig = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_RenameWorkerFolder = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_ResolveActiveConfigPath = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Menu - Interactive - ../../../cli/commands/context.js.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_AddContext = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_EditContext = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_FormatAllowedFrom = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateId = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateSecretPath = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateToken = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_ListContexts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_ParseAllowedFrom = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsContextJs_RemoveContext = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Menu - Interactive - ../../../cli/commands/deploy.js.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_CliCommandsDeployJs_Deploy = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Menu - Interactive - ../../../cli/commands/server.js.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_CliCommandsServerJs_AddServer = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsServerJs_EditServer = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsServerJs_ListServers = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsServerJs_RemoveServer = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Menu - Interactive - ../../../cli/commands/settings.js.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_CliCommandsSettingsJs_GetSettings = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_CliCommandsSettingsJs_UpdateSettings = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir1 = string | undefined;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir2 = string | undefined;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_OsTmpDir = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir1Path = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir2Path = string;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Add Context Offers Email Only With A Base Domain.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_SettingsModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_SettingsModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_GetSettings = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Call = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Context Action Menu Includes Go Back As Last Choice.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Call = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Choices = Record<string, unknown>[];

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_LastChoice = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Context Edit Select Includes Go Back As Last Choice.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Call = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Choices = Record<string, unknown>[];

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_LastChoice = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Ctrl C At Context Edit Interpreter Aborts Without Writing.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_ContextModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_ContextModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_EditContext = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Call = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Ctrl C At Context Edit Mode Aborts After Answering 4 Prior Prompts.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_ContextModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_ContextModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_EditContext = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Ctrl C At Server Edit Select Returns To Server Menu.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Call = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Email Context Edit Prompts For A Replacement ID.
 *
 * @since 2.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ContextModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ContextModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ListContexts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_EditContext = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_GenerateId = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Email Context Edit Saves The Parsed Sender List.
 *
 * @since 2.6.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ContextModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ContextModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ListContexts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_EditContext = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_FormatAllowedFrom = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ParseAllowedFrom = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Call = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Exits On Ctrl C At Config Dir Selection.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_MockPrompts = ReturnType<typeof vi['fn']>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Exports The Interactive Menu Function.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_ExportsTheInteractiveMenuFunction_ExportedType = string;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Http Context Edit Adds A Secret Path And Logs Its URL.
 *
 * @since 2.6.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ContextModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ContextModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_EditContext = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ToolkitModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ToolkitModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Logger = Record<string, ReturnType<typeof vi['fn']>>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Call = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Http Context Edit Logs The Workers Dev Secret Url Without A Base Domain.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_SettingsModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_SettingsModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_GetSettings = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_ToolkitModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_ToolkitModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Logger = Record<string, ReturnType<typeof vi['fn']>>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Manages Worker Folders.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ConfigIoUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ConfigIo = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ToolkitUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Toolkit = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Logger = Record<string, ReturnType<typeof vi['fn']>>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_HasLegacyRootConfig = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigrateLegacyRootConfig = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ListWorkerFolders = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_RenameWorkerFolder = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeleteWorkerFolder = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DiscoverConfigDirs = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ResolveActiveConfigPath = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigratePrompt = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigrateValidator = (value: unknown) => boolean | string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeleteConfirmPrompt = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_GetDeleteWorkerFolderPrompt = Mock;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeletePickPrompt = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ManagePrompt = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ExpectedMigratedPath = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ExpectedRenamedPath = string;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Selects Config From Multiple Directories.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Call = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Server Action Menu Includes Go Back As Last Choice.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Call = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Choices = Record<string, unknown>[];

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_LastChoice = Record<string, unknown>;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Settings Accept An Empty Base Domain For Workers Dev.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_SettingsModuleUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_SettingsModule = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_GetSettings = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_UpdateSettings = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Call = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Validate = (value: string) => boolean | string;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Switches And Handles Folder Edge Cases.
 *
 * @since 2.7.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Prompts_Default = typeof prompts;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Prompts = {
  default: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Prompts_Default;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_PromptsDefaultUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_MockPrompts = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ConfigIoUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ConfigIo = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ToolkitUnknown = unknown;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Toolkit = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Logger = Record<string, ReturnType<typeof vi['fn']>>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreateWorkerFolder = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_DiscoverConfigDirs = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_HasLegacyRootConfig = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ListWorkerFolders = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_DeleteWorkerFolder = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ResolveActiveConfigPath = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreatePrompt = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreateValidator = (value: unknown) => boolean | string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_RenamePrompt = Record<string, unknown>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_RenameValidator = (value: unknown) => boolean | string;

/**
 * Tests - CLI - Menu - Interactive - Prompts.
 *
 * @since 2.0.0
 */
export type Tests_Cli_Menu_Interactive_Prompts_PromptsDefault = ReturnType<typeof vi['fn']>;
