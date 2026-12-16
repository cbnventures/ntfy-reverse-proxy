import {
  existsSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';

import { interactiveMenu } from '../../../cli/menu/interactive.js';

import type {
  Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Bootstrap,
  Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_CliHeader,
  Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger,
  Tests_Cli_Menu_Interactive_Chalk_ChalkDefault,
  Tests_Cli_Menu_Interactive_ChalkIdentity_Returns,
  Tests_Cli_Menu_Interactive_ChalkIdentity_S,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_CreateWorkerFolder,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_DeleteWorkerFolder,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_DiscoverConfigDirs,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetCreatedWorkerFolderMessage,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetDeleteWorkerFolderPrompt,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetDeployHint,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetMigrateSkippedMessage,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetWorkerFolderName,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_HasLegacyRootConfig,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_ListWorkerFolders,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_LoadEnvForConfig,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_MigrateLegacyRootConfig,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_RenameWorkerFolder,
  Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_ResolveActiveConfigPath,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_AddContext,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_EditContext,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_FormatAllowedFrom,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateId,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateSecretPath,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateToken,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_ListContexts,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_ParseAllowedFrom,
  Tests_Cli_Menu_Interactive_CliCommandsContextJs_RemoveContext,
  Tests_Cli_Menu_Interactive_CliCommandsDeployJs_Deploy,
  Tests_Cli_Menu_Interactive_CliCommandsServerJs_AddServer,
  Tests_Cli_Menu_Interactive_CliCommandsServerJs_EditServer,
  Tests_Cli_Menu_Interactive_CliCommandsServerJs_ListServers,
  Tests_Cli_Menu_Interactive_CliCommandsServerJs_RemoveServer,
  Tests_Cli_Menu_Interactive_CliCommandsSettingsJs_GetSettings,
  Tests_Cli_Menu_Interactive_CliCommandsSettingsJs_UpdateSettings,
  Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_GetSettings,
  Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_SettingsModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_SettingsModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Choices,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_LastChoice,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Choices,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_LastChoice,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_ContextModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_ContextModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_EditContext,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_ContextModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_ContextModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_EditContext,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ContextModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ContextModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_EditContext,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_GenerateId,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ListContexts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ContextModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ContextModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_EditContext,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_FormatAllowedFrom,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ListContexts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ParseAllowedFrom,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ExportsTheInteractiveMenuFunction_ExportedType,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ContextModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ContextModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_EditContext,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Logger,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ToolkitModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ToolkitModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_GetSettings,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Logger,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_SettingsModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_SettingsModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_ToolkitModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_ToolkitModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ConfigIo,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ConfigIoUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeleteConfirmPrompt,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeletePickPrompt,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeleteWorkerFolder,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DiscoverConfigDirs,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ExpectedMigratedPath,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ExpectedRenamedPath,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_GetDeleteWorkerFolderPrompt,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_HasLegacyRootConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ListWorkerFolders,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Logger,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ManagePrompt,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigrateLegacyRootConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigratePrompt,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigrateValidator,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_RenameWorkerFolder,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ResolveActiveConfigPath,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Toolkit,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ToolkitUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_OsTmpDir,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Choices,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_LastChoice,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Call,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_GetSettings,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_SettingsModule,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_SettingsModuleUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_UpdateSettings,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Validate,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ConfigIo,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ConfigIoUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreatePrompt,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreateValidator,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreateWorkerFolder,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_DeleteWorkerFolder,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_DiscoverConfigDirs,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_HasLegacyRootConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ListWorkerFolders,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Logger,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_MockPrompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Prompts,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_PromptsDefaultUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_RenamePrompt,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_RenameValidator,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ResolveActiveConfigPath,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Toolkit,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ToolkitUnknown,
  Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir1,
  Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir1Path,
  Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir2,
  Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir2Path,
  Tests_Cli_Menu_Interactive_Prompts_PromptsDefault,
} from '../../../types/tests/cli/menu/interactive.test.d.ts';

function chalkIdentity(s: Tests_Cli_Menu_Interactive_ChalkIdentity_S): Tests_Cli_Menu_Interactive_ChalkIdentity_Returns {
  return s;
}

vi.mock('prompts', () => {
  const promptsDefault: Tests_Cli_Menu_Interactive_Prompts_PromptsDefault = vi.fn();

  return {
    default: promptsDefault,
  };
});

vi.mock('chalk', () => {
  const chalkDefault: Tests_Cli_Menu_Interactive_Chalk_ChalkDefault = {
    cyan: chalkIdentity,
    dim: chalkIdentity,
    magentaBright: chalkIdentity,
    yellow: chalkIdentity,
  };

  return {
    default: chalkDefault,
  };
});

vi.mock('@cbnventures/nova/toolkit', () => {
  const bootstrap: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Bootstrap = {
    getConfigSubdirPath: vi.fn((_appName, name) => join('/tmp/mock-xdg', String(name))),
    isValidConfigSubdirName: vi.fn((name) => [
      'valid-slug',
      'default',
      'renamed-worker',
    ].includes(String(name))),
  };

  const cliHeader: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_CliHeader = {
    render: vi.fn().mockReturnValue(''),
  };

  const logger: Tests_Cli_Menu_Interactive_CbnventuresNovaToolkit_Logger = {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  };

  return {
    Bootstrap: bootstrap,
    CLIHeader: cliHeader,
    Logger: logger,
  };
});

vi.mock('../../../cli/commands/config-io.js', () => {
  const createWorkerFolder: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_CreateWorkerFolder = vi.fn();
  const deleteWorkerFolder: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_DeleteWorkerFolder = vi.fn();
  const discoverConfigDirs: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_DiscoverConfigDirs = vi.fn().mockReturnValue([]);
  const getCreatedWorkerFolderMessage: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetCreatedWorkerFolderMessage = vi.fn((folderName, configPath) => `Created worker folder "${String(folderName)}" at "${String(configPath)}".`);
  const getDeleteWorkerFolderPrompt: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetDeleteWorkerFolderPrompt = vi.fn().mockReturnValue('mock delete prompt');
  const getDeployHint: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetDeployHint = vi.fn().mockReturnValue('Run "npx ntfy-reverse-proxy deploy" to apply.');
  const getMigrateSkippedMessage: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetMigrateSkippedMessage = vi.fn().mockReturnValue('mock skipped message');
  const getWorkerFolderName: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_GetWorkerFolderName = vi.fn().mockReturnValue(undefined);
  const hasLegacyRootConfig: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_HasLegacyRootConfig = vi.fn().mockReturnValue(false);
  const listWorkerFolders: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_ListWorkerFolders = vi.fn().mockReturnValue([]);
  const loadEnvForConfig: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_LoadEnvForConfig = vi.fn();
  const migrateLegacyRootConfig: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_MigrateLegacyRootConfig = vi.fn();
  const renameWorkerFolder: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_RenameWorkerFolder = vi.fn();
  const resolveActiveConfigPath: Tests_Cli_Menu_Interactive_CliCommandsConfigIoJs_ResolveActiveConfigPath = vi.fn().mockReturnValue('/tmp/mock-default/config.json');

  return {
    createWorkerFolder,
    deleteWorkerFolder,
    discoverConfigDirs,
    getCreatedWorkerFolderMessage,
    getDeleteWorkerFolderPrompt,
    getDeployHint,
    getMigrateSkippedMessage,
    getWorkerFolderName,
    hasLegacyRootConfig,
    listWorkerFolders,
    loadEnvForConfig,
    migrateLegacyRootConfig,
    renameWorkerFolder,
    resolveActiveConfigPath,
  };
});

vi.mock('../../../cli/commands/context.js', () => {
  const addContext: Tests_Cli_Menu_Interactive_CliCommandsContextJs_AddContext = vi.fn();
  const editContext: Tests_Cli_Menu_Interactive_CliCommandsContextJs_EditContext = vi.fn();
  const formatAllowedFrom: Tests_Cli_Menu_Interactive_CliCommandsContextJs_FormatAllowedFrom = vi.fn().mockReturnValue('');
  const generateId: Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateId = vi.fn().mockReturnValue('test-id');
  const generateSecretPath: Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateSecretPath = vi.fn().mockReturnValue('abcdefghijklmnopqrstuvwxyz0123456789abcdefghijkl');
  const generateToken: Tests_Cli_Menu_Interactive_CliCommandsContextJs_GenerateToken = vi.fn().mockReturnValue('tk_test');
  const listContexts: Tests_Cli_Menu_Interactive_CliCommandsContextJs_ListContexts = vi.fn().mockReturnValue([{
    name: 'Test Context',
    type: 'http',
    id: 'ctx-1',
    interpreter: 'plain-text',
    topic: 'test-topic',
    error_topic: undefined,
    error_events: undefined,
    mode: 'send-once',
    show_visitor_info: false,
    primary_server: 'Server A',
    servers: ['Server A'],
    token: 'tk_ctx',
  }]);
  const parseAllowedFrom: Tests_Cli_Menu_Interactive_CliCommandsContextJs_ParseAllowedFrom = vi.fn().mockReturnValue(undefined);
  const removeContext: Tests_Cli_Menu_Interactive_CliCommandsContextJs_RemoveContext = vi.fn();

  return {
    addContext,
    editContext,
    formatAllowedFrom,
    generateId,
    generateSecretPath,
    generateToken,
    listContexts,
    parseAllowedFrom,
    removeContext,
  };
});

vi.mock('../../../cli/commands/server.js', () => {
  const addServer: Tests_Cli_Menu_Interactive_CliCommandsServerJs_AddServer = vi.fn();
  const editServer: Tests_Cli_Menu_Interactive_CliCommandsServerJs_EditServer = vi.fn();
  const listServers: Tests_Cli_Menu_Interactive_CliCommandsServerJs_ListServers = vi.fn().mockReturnValue([{
    name: 'Server A',
    server: 'https://ntfy.example.com',
    token: 'tk_srv',
  }]);
  const removeServer: Tests_Cli_Menu_Interactive_CliCommandsServerJs_RemoveServer = vi.fn();

  return {
    addServer,
    editServer,
    listServers,
    removeServer,
  };
});

vi.mock('../../../cli/commands/settings.js', () => {
  const getSettings: Tests_Cli_Menu_Interactive_CliCommandsSettingsJs_GetSettings = vi.fn().mockReturnValue({
    worker_name: 'test-worker',
    base_domain: 'test.example.com',
    show_response_output: false,
  });
  const updateSettings: Tests_Cli_Menu_Interactive_CliCommandsSettingsJs_UpdateSettings = vi.fn();

  return {
    getSettings,
    updateSettings,
  };
});

vi.mock('../../../cli/commands/deploy.js', () => {
  const deploy: Tests_Cli_Menu_Interactive_CliCommandsDeployJs_Deploy = vi.fn();

  return {
    deploy,
  };
});

/**
 * Tests - CLI - Menu - Interactive - Menu.
 *
 * @since 2.0.0
 */
describe('interactiveMenu', () => {
  let tempDir1: Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir1 = undefined;
  let tempDir2: Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir2 = undefined;

  beforeEach(() => {
    vi.clearAllMocks();

    const osTmpDir: Tests_Cli_Menu_Interactive_InteractiveMenu_OsTmpDir = tmpdir();
    const tempDir1Path: Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir1Path = join(osTmpDir, 'nrp-test-');
    const tempDir2Path: Tests_Cli_Menu_Interactive_InteractiveMenu_TempDir2Path = join(osTmpDir, 'nrp-test-');

    tempDir1 = mkdtempSync(tempDir1Path);
    tempDir2 = mkdtempSync(tempDir2Path);

    return;
  });

  afterEach(() => {
    if (tempDir1 !== undefined && existsSync(tempDir1) === true) {
      rmSync(tempDir1, { recursive: true });
    }

    if (tempDir2 !== undefined && existsSync(tempDir2) === true) {
      rmSync(tempDir2, { recursive: true });
    }

    return;
  });

  it('exports the interactiveMenu function', () => {
    const exportedType: Tests_Cli_Menu_Interactive_InteractiveMenu_ExportsTheInteractiveMenuFunction_ExportedType = typeof interactiveMenu;

    expect(exportedType).toBe('function');

    return;
  });

  it('selects config from multiple directories', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_MockPrompts;

    mockPrompts
      .mockResolvedValueOnce({ target: join(tempDir1!, 'config.json') })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([
      tempDir1!,
      tempDir2!,
    ]);

    expect(prompts['default']).toHaveBeenCalledTimes(2);

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Call = mockPrompts.mock.calls[0]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_SelectsConfigFromMultipleDirectories_Call;

    expect(call['message']).toContain('Select a worker folder');

    expect(call['choices']).toHaveLength(4);

    return;
  });

  it('exits on Ctrl+C at config dir selection', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_ExitsOnCtrlCAtConfigDirSelection_MockPrompts;

    mockPrompts.mockResolvedValueOnce({ target: undefined });

    await interactiveMenu([
      tempDir1!,
      tempDir2!,
    ]);

    expect(prompts['default']).toHaveBeenCalledTimes(1);

    return;
  });

  it('server action menu includes Go back as last choice', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_MockPrompts;

    mockPrompts
      .mockResolvedValueOnce({ action: 'servers' })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Call = mockPrompts.mock.calls[1]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Call;
    const choices: Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Choices = call['choices'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_Choices;
    const lastChoice: Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_LastChoice = choices[choices['length'] - 1] as Tests_Cli_Menu_Interactive_InteractiveMenu_ServerActionMenuIncludesGoBackAsLastChoice_LastChoice;

    expect(lastChoice['title']).toBe('Go back');

    expect(lastChoice['value']).toBe('back');

    return;
  });

  it('context action menu includes Go back as last choice', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_MockPrompts;

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Call = mockPrompts.mock.calls[1]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Call;
    const choices: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Choices = call['choices'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_Choices;
    const lastChoice: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_LastChoice = choices[choices['length'] - 1] as Tests_Cli_Menu_Interactive_InteractiveMenu_ContextActionMenuIncludesGoBackAsLastChoice_LastChoice;

    expect(lastChoice['title']).toBe('Go back');

    expect(lastChoice['value']).toBe('back');

    return;
  });

  it('context edit select includes Go back as last choice', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_MockPrompts;

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'edit' })
      .mockResolvedValueOnce({ name: 'back' })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Call = mockPrompts.mock.calls[2]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Call;
    const choices: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Choices = call['choices'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_Choices;
    const lastChoice: Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_LastChoice = choices[choices['length'] - 1] as Tests_Cli_Menu_Interactive_InteractiveMenu_ContextEditSelectIncludesGoBackAsLastChoice_LastChoice;

    expect(lastChoice['title']).toBe('Go back');

    expect(lastChoice['value']).toBe('back');

    return;
  });

  it('email context edit prompts for a replacement id', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_MockPrompts;
    const contextModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ContextModuleUnknown = await import('../../../cli/commands/context.js');
    const contextModule: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ContextModule = contextModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ContextModule;
    const listContexts: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ListContexts = contextModule['listContexts'] as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_ListContexts;
    const editContext: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_EditContext = contextModule['editContext'] as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_EditContext;
    const generateId: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_GenerateId = contextModule['generateId'] as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditPromptsForAReplacementId_GenerateId;

    listContexts.mockReturnValueOnce([{
      name: 'Test Email',
      type: 'email',
      id: 'old-email',
      interpreter: 'plain-text',
      topic: 'email-topic',
      error_topic: undefined,
      error_events: undefined,
      mode: 'send-once',
      show_visitor_info: false,
      primary_server: 'Server A',
      servers: ['Server A'],
      allowed_from: undefined,
    }]);

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'edit' })
      .mockResolvedValueOnce({ name: 'Test Email' })
      .mockResolvedValueOnce({ keepId: false })
      .mockResolvedValueOnce({ id: 'new-email' })
      .mockResolvedValueOnce({ interpreter: 'plain-text' })
      .mockResolvedValueOnce({ topic: 'email-topic' })
      .mockResolvedValueOnce({ error_topic: '' })
      .mockResolvedValueOnce({
        error_events: [
          'authentication',
          'interpretation',
        ],
      })
      .mockResolvedValueOnce({ mode: 'send-once' })
      .mockResolvedValueOnce({ show_visitor_info: false })
      .mockResolvedValueOnce({ primary_server: 'Server A' })
      .mockResolvedValueOnce({ selectedServers: ['Server A'] })
      .mockResolvedValueOnce({ allowed_from: '' })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    expect(editContext).toHaveBeenCalledWith(expect.any(String), 'Test Email', expect.objectContaining({ id: 'new-email' }));

    expect(generateId).not.toHaveBeenCalled();

    return;
  });

  it('Ctrl+C at context edit interpreter aborts without writing', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_MockPrompts;

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'edit' })
      .mockResolvedValueOnce({ name: 'Test Context' })
      .mockResolvedValueOnce({ keepId: true })
      .mockResolvedValueOnce({ interpreter: undefined })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const contextModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_ContextModuleUnknown = await import('../../../cli/commands/context.js');
    const contextModule: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_ContextModule = contextModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_ContextModule;
    const editContext: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_EditContext = contextModule['editContext'] as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_EditContext;

    expect(editContext).not.toHaveBeenCalled();

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Call = mockPrompts.mock.calls[5]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditInterpreterAbortsWithoutWriting_Call;

    expect(call['message']).toContain('Manage Contexts');

    return;
  });

  it('Ctrl+C at context edit mode aborts after answering 4 prior prompts', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_MockPrompts;

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'edit' })
      .mockResolvedValueOnce({ name: 'Test Context' })
      .mockResolvedValueOnce({ keepId: true })
      .mockResolvedValueOnce({ interpreter: 'plain-text' })
      .mockResolvedValueOnce({ topic: 'test-topic' })
      .mockResolvedValueOnce({ error_topic: '' })
      .mockResolvedValueOnce({ error_events: [] })
      .mockResolvedValueOnce({ mode: undefined })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const contextModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_ContextModuleUnknown = await import('../../../cli/commands/context.js');
    const contextModule: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_ContextModule = contextModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_ContextModule;
    const editContext: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_EditContext = contextModule['editContext'] as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtContextEditModeAbortsAfterAnswering4PriorPrompts_EditContext;

    expect(editContext).not.toHaveBeenCalled();

    return;
  });

  it('Ctrl+C at server edit select returns to server menu', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_MockPrompts;

    mockPrompts
      .mockResolvedValueOnce({ action: 'servers' })
      .mockResolvedValueOnce({ action: 'edit' })
      .mockResolvedValueOnce({ name: undefined })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Call = mockPrompts.mock.calls[3]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_CtrlCAtServerEditSelectReturnsToServerMenu_Call;

    expect(call['message']).toContain('Manage Servers');

    return;
  });

  it('email context edit saves the parsed sender list', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_MockPrompts;
    const contextModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ContextModuleUnknown = await import('../../../cli/commands/context.js');
    const contextModule: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ContextModule = contextModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ContextModule;
    const listContexts: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ListContexts = contextModule['listContexts'] as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ListContexts;
    const editContext: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_EditContext = contextModule['editContext'] as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_EditContext;
    const formatAllowedFrom: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_FormatAllowedFrom = contextModule['formatAllowedFrom'] as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_FormatAllowedFrom;
    const parseAllowedFrom: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ParseAllowedFrom = contextModule['parseAllowedFrom'] as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_ParseAllowedFrom;

    listContexts.mockReturnValueOnce([{
      name: 'Test Email',
      type: 'email',
      id: 'status',
      interpreter: 'statuspage',
      topic: 'email-topic',
      error_topic: undefined,
      error_events: undefined,
      mode: 'send-once',
      show_visitor_info: false,
      primary_server: 'Server A',
      servers: ['Server A'],
      allowed_from: [
        'alerts@example.com',
        '*@example.org',
      ],
    }]);

    formatAllowedFrom.mockReturnValueOnce('alerts@example.com, *@example.org');

    parseAllowedFrom.mockReturnValueOnce([
      'alerts@example.com',
      '*@example.org',
      '*@example.net',
    ]);

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'edit' })
      .mockResolvedValueOnce({ name: 'Test Email' })
      .mockResolvedValueOnce({ keepId: true })
      .mockResolvedValueOnce({ interpreter: 'statuspage' })
      .mockResolvedValueOnce({ topic: 'email-topic' })
      .mockResolvedValueOnce({ error_topic: '' })
      .mockResolvedValueOnce({ error_events: [] })
      .mockResolvedValueOnce({ mode: 'send-once' })
      .mockResolvedValueOnce({ show_visitor_info: false })
      .mockResolvedValueOnce({ primary_server: 'Server A' })
      .mockResolvedValueOnce({ selectedServers: ['Server A'] })
      .mockResolvedValueOnce({ allowed_from: 'alerts@example.com, *@example.org, *@example.net' })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Call = mockPrompts.mock.calls[12]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_EmailContextEditSavesTheParsedSenderList_Call;

    expect(call['initial']).toBe('alerts@example.com, *@example.org');

    expect(parseAllowedFrom).toHaveBeenCalledWith('alerts@example.com, *@example.org, *@example.net');

    expect(editContext).toHaveBeenCalledWith(expect.any(String), 'Test Email', expect.objectContaining({
      allowed_from: [
        'alerts@example.com',
        '*@example.org',
        '*@example.net',
      ],
    }));

    return;
  });

  it('http context edit adds a secret path and logs its URL', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_MockPrompts;
    const contextModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ContextModuleUnknown = await import('../../../cli/commands/context.js');
    const contextModule: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ContextModule = contextModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ContextModule;
    const editContext: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_EditContext = contextModule['editContext'] as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_EditContext;
    const toolkitModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ToolkitModuleUnknown = await import('@cbnventures/nova/toolkit');
    const toolkitModule: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ToolkitModule = toolkitModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_ToolkitModule;
    const logger: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Logger = toolkitModule['Logger'] as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Logger;

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'edit' })
      .mockResolvedValueOnce({ name: 'Test Context' })
      .mockResolvedValueOnce({ keepId: true })
      .mockResolvedValueOnce({ interpreter: 'statuspage' })
      .mockResolvedValueOnce({ topic: 'test-topic' })
      .mockResolvedValueOnce({ error_topic: '' })
      .mockResolvedValueOnce({ error_events: [] })
      .mockResolvedValueOnce({ mode: 'send-once' })
      .mockResolvedValueOnce({ show_visitor_info: false })
      .mockResolvedValueOnce({ primary_server: 'Server A' })
      .mockResolvedValueOnce({ selectedServers: ['Server A'] })
      .mockResolvedValueOnce({ useSession: false })
      .mockResolvedValueOnce({ keepToken: true })
      .mockResolvedValueOnce({ addSecretPath: true })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Call = mockPrompts.mock.calls[14]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditAddsASecretPathAndLogsItsURL_Call;

    expect(call['message']).toBe('Use a secret URL path? (for senders that cannot send headers, such as Statuspage)');

    expect(call['initial']).toBe(false);

    expect(editContext).toHaveBeenCalledWith(expect.any(String), 'Test Context', expect.objectContaining({ secret_path: 'abcdefghijklmnopqrstuvwxyz0123456789abcdefghijkl' }));

    expect(logger['info']).toHaveBeenCalledWith('  Secret URL: https://ctx-1.test.example.com/inbound/abcdefghijklmnopqrstuvwxyz0123456789abcdefghijkl');

    return;
  });

  it('settings accept an empty base domain for workers.dev', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_MockPrompts;
    const settingsModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_SettingsModuleUnknown = await import('../../../cli/commands/settings.js');
    const settingsModule: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_SettingsModule = settingsModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_SettingsModule;
    const getSettings: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_GetSettings = settingsModule['getSettings'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_GetSettings;
    const updateSettings: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_UpdateSettings = settingsModule['updateSettings'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_UpdateSettings;

    mockPrompts
      .mockResolvedValueOnce({ action: 'settings' })
      .mockResolvedValueOnce({ worker_name: 'test-worker' })
      .mockResolvedValueOnce({ base_domain: '  ' })
      .mockResolvedValueOnce({ show_response_output: false })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([tempDir1!]);

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Call = mockPrompts.mock.calls[2]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Call;
    const validate: Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Validate = call['validate'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SettingsAcceptAnEmptyBaseDomainForWorkersDev_Validate;

    expect(call['message']).toBe('Base domain (leave empty to use the free workers.dev address):');

    expect(validate('')).toBe(true);

    expect(validate('Not A Domain')).toBe('Enter a domain such as ntfy.example.com, or leave it empty');

    expect(getSettings).toHaveBeenCalled();

    expect(updateSettings).toHaveBeenCalledWith(expect.any(String), {
      worker_name: 'test-worker',
      base_domain: undefined,
      show_response_output: false,
    });

    return;
  });

  it('http context edit logs the workers.dev secret url without a base domain', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_MockPrompts;
    const settingsModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_SettingsModuleUnknown = await import('../../../cli/commands/settings.js');
    const settingsModule: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_SettingsModule = settingsModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_SettingsModule;
    const getSettings: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_GetSettings = settingsModule['getSettings'] as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_GetSettings;
    const toolkitModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_ToolkitModuleUnknown = await import('@cbnventures/nova/toolkit');
    const toolkitModule: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_ToolkitModule = toolkitModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_ToolkitModule;
    const logger: Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Logger = toolkitModule['Logger'] as Tests_Cli_Menu_Interactive_InteractiveMenu_HttpContextEditLogsTheWorkersDevSecretUrlWithoutABaseDomain_Logger;

    getSettings.mockReturnValue({
      worker_name: 'test-worker',
      show_response_output: false,
    });

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'edit' })
      .mockResolvedValueOnce({ name: 'Test Context' })
      .mockResolvedValueOnce({ keepId: true })
      .mockResolvedValueOnce({ interpreter: 'statuspage' })
      .mockResolvedValueOnce({ topic: 'test-topic' })
      .mockResolvedValueOnce({ error_topic: '' })
      .mockResolvedValueOnce({ error_events: [] })
      .mockResolvedValueOnce({ mode: 'send-once' })
      .mockResolvedValueOnce({ show_visitor_info: false })
      .mockResolvedValueOnce({ primary_server: 'Server A' })
      .mockResolvedValueOnce({ selectedServers: ['Server A'] })
      .mockResolvedValueOnce({ useSession: false })
      .mockResolvedValueOnce({ keepToken: true })
      .mockResolvedValueOnce({ addSecretPath: true })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    try {
      await interactiveMenu([tempDir1!]);
    } finally {
      getSettings.mockReturnValue({
        worker_name: 'test-worker',
        base_domain: 'test.example.com',
        show_response_output: false,
      });
    }

    expect(logger['info']).toHaveBeenCalledWith('  Secret URL: https://test-worker.<your-subdomain>.workers.dev/ctx-1/inbound/abcdefghijklmnopqrstuvwxyz0123456789abcdefghijkl');

    return;
  });

  it('add context offers email only with a base domain', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_MockPrompts;
    const settingsModuleUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_SettingsModuleUnknown = await import('../../../cli/commands/settings.js');
    const settingsModule: Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_SettingsModule = settingsModuleUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_SettingsModule;
    const getSettings: Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_GetSettings = settingsModule['getSettings'] as Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_GetSettings;

    getSettings.mockReturnValue({
      worker_name: 'test-worker',
      show_response_output: false,
    });

    mockPrompts
      .mockResolvedValueOnce({ action: 'contexts' })
      .mockResolvedValueOnce({ action: 'add' })
      .mockResolvedValueOnce({ contextType: undefined })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    try {
      await interactiveMenu([tempDir1!]);
    } finally {
      getSettings.mockReturnValue({
        worker_name: 'test-worker',
        base_domain: 'test.example.com',
        show_response_output: false,
      });
    }

    const call: Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Call = mockPrompts.mock.calls[2]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_AddContextOffersEmailOnlyWithABaseDomain_Call;

    expect(call['choices']).toEqual([
      {
        title: 'HTTP',
        value: 'http',
      },
      {
        title: 'Email',
        value: 'email',
        description: 'Needs a base domain. Set one in Settings first.',
        disabled: true,
      },
    ]);

    return;
  });

  it('manages worker folders', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MockPrompts;
    const configIoUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ConfigIoUnknown = await import('../../../cli/commands/config-io.js');
    const configIo: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ConfigIo = configIoUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ConfigIo;
    const toolkitUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ToolkitUnknown = await import('@cbnventures/nova/toolkit');
    const toolkit: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Toolkit = toolkitUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Toolkit;
    const logger: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Logger = toolkit['Logger'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_Logger;
    const hasLegacyRootConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_HasLegacyRootConfig = configIo['hasLegacyRootConfig'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_HasLegacyRootConfig;
    const migrateLegacyRootConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigrateLegacyRootConfig = configIo['migrateLegacyRootConfig'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigrateLegacyRootConfig;
    const listWorkerFolders: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ListWorkerFolders = configIo['listWorkerFolders'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ListWorkerFolders;
    const renameWorkerFolder: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_RenameWorkerFolder = configIo['renameWorkerFolder'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_RenameWorkerFolder;
    const deleteWorkerFolder: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeleteWorkerFolder = configIo['deleteWorkerFolder'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeleteWorkerFolder;
    const discoverConfigDirs: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DiscoverConfigDirs = configIo['discoverConfigDirs'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DiscoverConfigDirs;
    const resolveActiveConfigPath: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ResolveActiveConfigPath = configIo['resolveActiveConfigPath'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ResolveActiveConfigPath;

    writeFileSync(join(tempDir2!, 'config.json'), '{}', 'utf-8');

    hasLegacyRootConfig.mockReturnValueOnce(true).mockReturnValue(false);

    migrateLegacyRootConfig.mockReturnValueOnce({
      targetPath: tempDir2!,
      moved: ['config.json'],
      skipped: [],
      takenEntries: [],
    });

    listWorkerFolders.mockReturnValue([tempDir2!]);

    renameWorkerFolder.mockReturnValueOnce(tempDir1!);

    discoverConfigDirs.mockReturnValueOnce([tempDir1!]);

    resolveActiveConfigPath.mockReturnValueOnce(join(tempDir1!, 'config.json'));

    mockPrompts

      // Migrate active config from tempDir1 -> tempDir2
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'migrate' })
      .mockResolvedValueOnce({ targetFolder: 'default' })

      // Rename active folder tempDir2 -> tempDir1
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'rename' })
      .mockResolvedValueOnce({ folderDir: tempDir2! })
      .mockResolvedValueOnce({ newName: 'renamed-worker' })

      // Delete active folder tempDir1
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'delete' })
      .mockResolvedValueOnce({ folderDir: tempDir1! })
      .mockResolvedValueOnce({ confirmed: true })
      .mockResolvedValueOnce({ action: 'exit' });

    listWorkerFolders
      .mockReturnValueOnce([tempDir2!])
      .mockReturnValueOnce([tempDir1!]);

    await interactiveMenu([tempDir1!]);

    const migratePrompt: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigratePrompt = mockPrompts.mock.calls[2]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigratePrompt;
    const migrateValidator: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigrateValidator = migratePrompt['validate'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_MigrateValidator;

    expect(migrateValidator('valid-slug')).toBe(true);

    expect(migrateValidator('Bad Slug')).toBeTypeOf('string');

    const deleteConfirmPrompt: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeleteConfirmPrompt = mockPrompts.mock.calls[10]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeleteConfirmPrompt;

    expect(deleteConfirmPrompt['initial']).toBe(false);

    expect(deleteConfirmPrompt['message']).toBe('mock delete prompt');

    const getDeleteWorkerFolderPrompt: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_GetDeleteWorkerFolderPrompt = configIo['getDeleteWorkerFolderPrompt'] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_GetDeleteWorkerFolderPrompt;

    expect(getDeleteWorkerFolderPrompt).toHaveBeenCalledWith(basename(tempDir1!), true);

    const deletePickPrompt: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeletePickPrompt = mockPrompts.mock.calls[9]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_DeletePickPrompt;

    expect(deletePickPrompt['choices']).toEqual([expect.objectContaining({ title: `${basename(tempDir1!)} (${tempDir1!}) (current)` })]);

    const managePrompt: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ManagePrompt = mockPrompts.mock.calls[1]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ManagePrompt;

    expect(managePrompt['choices']).toEqual([
      expect.objectContaining({ title: 'Move Old Config Files into a Worker Folder (old files found)' }),
      expect.objectContaining({ title: 'Rename Worker Folder' }),
      expect.objectContaining({ title: 'Delete Worker Folder' }),
      expect.objectContaining({ title: 'Go back' }),
    ]);

    const expectedMigratedPath: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ExpectedMigratedPath = join(tempDir2!, 'config.json');
    const expectedRenamedPath: Tests_Cli_Menu_Interactive_InteractiveMenu_ManagesWorkerFolders_ExpectedRenamedPath = join(tempDir1!, 'config.json');

    expect(logger['info']).toHaveBeenCalledWith(`Switched active worker config to "${expectedMigratedPath}".`);

    expect(logger['info']).toHaveBeenCalledWith(`Switched active worker config to "${expectedRenamedPath}".`);

    expect(deleteWorkerFolder).toHaveBeenCalledTimes(1);

    return;
  });

  it('switches and handles folder edge cases', async () => {
    const prompts: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Prompts = await import('prompts');
    const promptsDefaultUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_PromptsDefaultUnknown = prompts['default'];
    const mockPrompts: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_MockPrompts = promptsDefaultUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_MockPrompts;
    const configIoUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ConfigIoUnknown = await import('../../../cli/commands/config-io.js');
    const configIo: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ConfigIo = configIoUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ConfigIo;
    const toolkitUnknown: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ToolkitUnknown = await import('@cbnventures/nova/toolkit');
    const toolkit: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Toolkit = toolkitUnknown as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Toolkit;
    const logger: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Logger = toolkit['Logger'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_Logger;
    const createWorkerFolder: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreateWorkerFolder = configIo['createWorkerFolder'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreateWorkerFolder;
    const discoverConfigDirs: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_DiscoverConfigDirs = configIo['discoverConfigDirs'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_DiscoverConfigDirs;
    const hasLegacyRootConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_HasLegacyRootConfig = configIo['hasLegacyRootConfig'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_HasLegacyRootConfig;
    const listWorkerFolders: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ListWorkerFolders = configIo['listWorkerFolders'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ListWorkerFolders;
    const deleteWorkerFolder: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_DeleteWorkerFolder = configIo['deleteWorkerFolder'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_DeleteWorkerFolder;
    const resolveActiveConfigPath: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ResolveActiveConfigPath = configIo['resolveActiveConfigPath'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_ResolveActiveConfigPath;

    createWorkerFolder.mockReturnValueOnce(join(tempDir2!, 'config.json'));

    discoverConfigDirs
      .mockReturnValueOnce([tempDir1!])
      .mockReturnValueOnce([]);

    hasLegacyRootConfig.mockReturnValue(false);

    listWorkerFolders
      .mockReturnValueOnce([])
      .mockReturnValueOnce([tempDir2!])
      .mockReturnValueOnce([tempDir2!])
      .mockReturnValueOnce([tempDir2!]);

    resolveActiveConfigPath.mockReturnValue(join(tempDir1!, 'config.json'));

    mockPrompts

      // Switch Worker Folder -> create new worker folder
      .mockResolvedValueOnce({ action: 'switch-worker' })
      .mockResolvedValueOnce({ target: '__create__' })
      .mockResolvedValueOnce({ folderName: 'valid-slug' })

      // Manage Worker Folders -> migrate when no legacy files
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'migrate' })

      // Manage Worker Folders -> rename when no folders exist
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'rename' })

      // Manage Worker Folders -> rename validator check then cancel
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'rename' })
      .mockResolvedValueOnce({ folderDir: tempDir2! })
      .mockResolvedValueOnce({ newName: undefined })

      // Manage Worker Folders -> delete cancelled
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'delete' })
      .mockResolvedValueOnce({ folderDir: tempDir2! })
      .mockResolvedValueOnce({ confirmed: false })

      // Manage Worker Folders -> delete last active folder (0 remaining)
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'delete' })
      .mockResolvedValueOnce({ folderDir: tempDir2! })
      .mockResolvedValueOnce({ confirmed: true })

      // Manage Worker Folders -> back
      .mockResolvedValueOnce({ action: 'manage-workers' })
      .mockResolvedValueOnce({ action: 'back' })
      .mockResolvedValueOnce({ action: 'exit' });

    await interactiveMenu([]);

    const createPrompt: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreatePrompt = mockPrompts.mock.calls[2]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreatePrompt;
    const createValidator: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreateValidator = createPrompt['validate'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_CreateValidator;

    expect(createValidator('valid-slug')).toBe(true);

    expect(createValidator('Bad Slug')).toBeTypeOf('string');

    const renamePrompt: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_RenamePrompt = mockPrompts.mock.calls[10]![0] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_RenamePrompt;
    const renameValidator: Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_RenameValidator = renamePrompt['validate'] as Tests_Cli_Menu_Interactive_InteractiveMenu_SwitchesAndHandlesFolderEdgeCases_RenameValidator;

    expect(renameValidator('valid-slug')).toBe(true);

    expect(renameValidator('Bad Slug')).toBeTypeOf('string');

    expect(logger['info']).toHaveBeenCalledWith('No old config files found to move.');

    expect(logger['info']).toHaveBeenCalledWith('No worker folders found.');

    expect(logger['warn']).toHaveBeenCalledWith('Deletion cancelled.');

    expect(logger['info']).toHaveBeenCalledWith(expect.stringContaining('No worker folders left. Switched to a new "default" worker folder at'));

    expect(deleteWorkerFolder).toHaveBeenCalledTimes(1);

    return;
  });

  return;
});
