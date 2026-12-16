import { existsSync } from 'node:fs';
import {
  basename,
  dirname,
  join,
  resolve,
} from 'node:path';

import { Bootstrap, CLIHeader, Logger } from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';

import { buildContextUrl, hasCustomDomain } from '../../lib/context-url.js';
import {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  workerFolderNameRule,
} from '../../lib/item.js';
import { getPackageVersion } from '../../lib/package-runtime.js';
import {
  LIB_REGEX_BASE_DOMAIN,
  LIB_REGEX_NON_ALPHANUMERIC_ID,
  LIB_REGEX_WORKER_NAME,
} from '../../lib/regex.js';
import {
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
} from '../commands/config-io.js';
import {
  addContext, formatAllowedFrom, generateId, generateSecretPath, generateSessionSecret, generateToken, listContexts, parseAllowedFrom, removeContext,
} from '../commands/context.js';
import { deploy } from '../commands/deploy.js';
import { addServer, listServers, removeServer } from '../commands/server.js';
import { getSettings, updateSettings } from '../commands/settings.js';

import type {
  Cli_Menu_Interactive_AddContextFlow_AddedContext,
  Cli_Menu_Interactive_AddContextFlow_AddSettings,
  Cli_Menu_Interactive_AddContextFlow_AllowedFromResponse,
  Cli_Menu_Interactive_AddContextFlow_AutoId,
  Cli_Menu_Interactive_AddContextFlow_AutoToken,
  Cli_Menu_Interactive_AddContextFlow_ConfigPath,
  Cli_Menu_Interactive_AddContextFlow_ContextType,
  Cli_Menu_Interactive_AddContextFlow_EmailAllowed,
  Cli_Menu_Interactive_AddContextFlow_EmailInterpreters,
  Cli_Menu_Interactive_AddContextFlow_ErrorEvents,
  Cli_Menu_Interactive_AddContextFlow_ErrorEventsResponse,
  Cli_Menu_Interactive_AddContextFlow_ErrorTopic,
  Cli_Menu_Interactive_AddContextFlow_ErrorTopicResponse,
  Cli_Menu_Interactive_AddContextFlow_ErrorTopicString,
  Cli_Menu_Interactive_AddContextFlow_ErrorTopicTrimmed,
  Cli_Menu_Interactive_AddContextFlow_HttpInterpreters,
  Cli_Menu_Interactive_AddContextFlow_IdMessage,
  Cli_Menu_Interactive_AddContextFlow_IdResponse,
  Cli_Menu_Interactive_AddContextFlow_IdTrimmed,
  Cli_Menu_Interactive_AddContextFlow_Interpreter,
  Cli_Menu_Interactive_AddContextFlow_InterpreterChoices,
  Cli_Menu_Interactive_AddContextFlow_InterpreterResponse,
  Cli_Menu_Interactive_AddContextFlow_Mode,
  Cli_Menu_Interactive_AddContextFlow_ModeResponse,
  Cli_Menu_Interactive_AddContextFlow_Name,
  Cli_Menu_Interactive_AddContextFlow_NameResponse,
  Cli_Menu_Interactive_AddContextFlow_PrimaryServer,
  Cli_Menu_Interactive_AddContextFlow_PrimaryServerResponse,
  Cli_Menu_Interactive_AddContextFlow_RawAllowedFrom,
  Cli_Menu_Interactive_AddContextFlow_RawId,
  Cli_Menu_Interactive_AddContextFlow_RawIdString,
  Cli_Menu_Interactive_AddContextFlow_RawToken,
  Cli_Menu_Interactive_AddContextFlow_ResolvedAllowedFrom,
  Cli_Menu_Interactive_AddContextFlow_ResolvedErrorTopic,
  Cli_Menu_Interactive_AddContextFlow_ResolvedId,
  Cli_Menu_Interactive_AddContextFlow_ResolvedSecretPath,
  Cli_Menu_Interactive_AddContextFlow_ResolvedToken,
  Cli_Menu_Interactive_AddContextFlow_Returns,
  Cli_Menu_Interactive_AddContextFlow_SelectedServers,
  Cli_Menu_Interactive_AddContextFlow_SelectedServersResponse,
  Cli_Menu_Interactive_AddContextFlow_Servers,
  Cli_Menu_Interactive_AddContextFlow_ShowVisitorInfo,
  Cli_Menu_Interactive_AddContextFlow_ShowVisitorInfoResponse,
  Cli_Menu_Interactive_AddContextFlow_TokenResponse,
  Cli_Menu_Interactive_AddContextFlow_TokenTrimmed,
  Cli_Menu_Interactive_AddContextFlow_Topic,
  Cli_Menu_Interactive_AddContextFlow_TopicResponse,
  Cli_Menu_Interactive_AddContextFlow_TopicString,
  Cli_Menu_Interactive_AddContextFlow_Trimmed,
  Cli_Menu_Interactive_AddContextFlow_TypedErrorEvents,
  Cli_Menu_Interactive_AddContextFlow_TypedInterpreter,
  Cli_Menu_Interactive_AddContextFlow_TypedMode,
  Cli_Menu_Interactive_AddContextFlow_TypeResponse,
  Cli_Menu_Interactive_AddContextFlow_UseSecretPath,
  Cli_Menu_Interactive_AddContextFlow_UseSecretPathResponse,
  Cli_Menu_Interactive_AddContextFlow_UseSession,
  Cli_Menu_Interactive_AddContextFlow_UseSessionResponse,
  Cli_Menu_Interactive_AskPrompts_CancelState,
  Cli_Menu_Interactive_AskPrompts_Questions,
  Cli_Menu_Interactive_AskPrompts_Result,
  Cli_Menu_Interactive_AskPrompts_Returns,
  Cli_Menu_Interactive_ContextMenu_Action,
  Cli_Menu_Interactive_ContextMenu_AddNewToken,
  Cli_Menu_Interactive_ContextMenu_AddSecretPath,
  Cli_Menu_Interactive_ContextMenu_AddSecretPathResponse,
  Cli_Menu_Interactive_ContextMenu_AddToken,
  Cli_Menu_Interactive_ContextMenu_AddTokenResponse,
  Cli_Menu_Interactive_ContextMenu_AllowedFrom,
  Cli_Menu_Interactive_ContextMenu_AllowedFromResponse,
  Cli_Menu_Interactive_ContextMenu_ConfigPath,
  Cli_Menu_Interactive_ContextMenu_Confirmed,
  Cli_Menu_Interactive_ContextMenu_ConfirmResponse,
  Cli_Menu_Interactive_ContextMenu_Contexts,
  Cli_Menu_Interactive_ContextMenu_Current,
  Cli_Menu_Interactive_ContextMenu_CurrentAllowedFrom,
  Cli_Menu_Interactive_ContextMenu_CurrentErrorEvents,
  Cli_Menu_Interactive_ContextMenu_CurrentErrorTopic,
  Cli_Menu_Interactive_ContextMenu_EditedContext,
  Cli_Menu_Interactive_ContextMenu_EditErrorMessage,
  Cli_Menu_Interactive_ContextMenu_EditImport,
  Cli_Menu_Interactive_ContextMenu_EditServers,
  Cli_Menu_Interactive_ContextMenu_EditSettings,
  Cli_Menu_Interactive_ContextMenu_EmailChoices,
  Cli_Menu_Interactive_ContextMenu_EmailValues,
  Cli_Menu_Interactive_ContextMenu_ErrorEvents,
  Cli_Menu_Interactive_ContextMenu_ErrorEventsResponse,
  Cli_Menu_Interactive_ContextMenu_ErrorMessage,
  Cli_Menu_Interactive_ContextMenu_ErrorTopic,
  Cli_Menu_Interactive_ContextMenu_ErrorTopicResponse,
  Cli_Menu_Interactive_ContextMenu_ErrorTopicTrimmed,
  Cli_Menu_Interactive_ContextMenu_ErrorTopicValue,
  Cli_Menu_Interactive_ContextMenu_Exists,
  Cli_Menu_Interactive_ContextMenu_HttpChoices,
  Cli_Menu_Interactive_ContextMenu_HttpValues,
  Cli_Menu_Interactive_ContextMenu_Id,
  Cli_Menu_Interactive_ContextMenu_IdResponse,
  Cli_Menu_Interactive_ContextMenu_IdTrimmed,
  Cli_Menu_Interactive_ContextMenu_InMenu,
  Cli_Menu_Interactive_ContextMenu_Interpreter,
  Cli_Menu_Interactive_ContextMenu_InterpreterIdx,
  Cli_Menu_Interactive_ContextMenu_InterpreterInitial,
  Cli_Menu_Interactive_ContextMenu_InterpreterResponse,
  Cli_Menu_Interactive_ContextMenu_KeepId,
  Cli_Menu_Interactive_ContextMenu_KeepIdResponse,
  Cli_Menu_Interactive_ContextMenu_KeepToken,
  Cli_Menu_Interactive_ContextMenu_KeepTokenResponse,
  Cli_Menu_Interactive_ContextMenu_KnownChoices,
  Cli_Menu_Interactive_ContextMenu_KnownValues,
  Cli_Menu_Interactive_ContextMenu_Mode,
  Cli_Menu_Interactive_ContextMenu_ModeInitial,
  Cli_Menu_Interactive_ContextMenu_ModeResponse,
  Cli_Menu_Interactive_ContextMenu_Name,
  Cli_Menu_Interactive_ContextMenu_NewSecretPath,
  Cli_Menu_Interactive_ContextMenu_NewToken,
  Cli_Menu_Interactive_ContextMenu_PrimaryServer,
  Cli_Menu_Interactive_ContextMenu_PrimaryServerIdx,
  Cli_Menu_Interactive_ContextMenu_PrimaryServerInitial,
  Cli_Menu_Interactive_ContextMenu_PrimaryServerResponse,
  Cli_Menu_Interactive_ContextMenu_RawId,
  Cli_Menu_Interactive_ContextMenu_RemoveContexts,
  Cli_Menu_Interactive_ContextMenu_RemoveErrorMessage,
  Cli_Menu_Interactive_ContextMenu_RemoveName,
  Cli_Menu_Interactive_ContextMenu_RemoveSelectResponse,
  Cli_Menu_Interactive_ContextMenu_ResolvedAllowedFrom,
  Cli_Menu_Interactive_ContextMenu_ResolvedErrorTopic,
  Cli_Menu_Interactive_ContextMenu_Response,
  Cli_Menu_Interactive_ContextMenu_Returns,
  Cli_Menu_Interactive_ContextMenu_SecretPathAction,
  Cli_Menu_Interactive_ContextMenu_SecretPathActionResponse,
  Cli_Menu_Interactive_ContextMenu_SelectedServers,
  Cli_Menu_Interactive_ContextMenu_SelectedServersResponse,
  Cli_Menu_Interactive_ContextMenu_SelectResponse,
  Cli_Menu_Interactive_ContextMenu_ServerChoices,
  Cli_Menu_Interactive_ContextMenu_Servers,
  Cli_Menu_Interactive_ContextMenu_ShowVisitorInfo,
  Cli_Menu_Interactive_ContextMenu_ShowVisitorInfoResponse,
  Cli_Menu_Interactive_ContextMenu_Topic,
  Cli_Menu_Interactive_ContextMenu_TopicResponse,
  Cli_Menu_Interactive_ContextMenu_Updates,
  Cli_Menu_Interactive_ContextMenu_UseSession,
  Cli_Menu_Interactive_ContextMenu_UseSessionResponse,
  Cli_Menu_Interactive_GetWorkerConfigChoices_ConfigDirs,
  Cli_Menu_Interactive_GetWorkerConfigChoices_ConfigPath,
  Cli_Menu_Interactive_GetWorkerConfigChoices_Current,
  Cli_Menu_Interactive_GetWorkerConfigChoices_CurrentConfigPath,
  Cli_Menu_Interactive_GetWorkerConfigChoices_FolderName,
  Cli_Menu_Interactive_GetWorkerConfigChoices_Label,
  Cli_Menu_Interactive_GetWorkerConfigChoices_Returns,
  Cli_Menu_Interactive_InteractiveMenu_Action,
  Cli_Menu_Interactive_InteractiveMenu_ConfigDirs,
  Cli_Menu_Interactive_InteractiveMenu_ConfigPath,
  Cli_Menu_Interactive_InteractiveMenu_ErrorMessage,
  Cli_Menu_Interactive_InteractiveMenu_Header,
  Cli_Menu_Interactive_InteractiveMenu_ManagedNextPath,
  Cli_Menu_Interactive_InteractiveMenu_Response,
  Cli_Menu_Interactive_InteractiveMenu_Returns,
  Cli_Menu_Interactive_InteractiveMenu_Running,
  Cli_Menu_Interactive_InteractiveMenu_SwitchedNextPath,
  Cli_Menu_Interactive_InteractiveMenu_Version,
  Cli_Menu_Interactive_ManageWorkerFolders_Action,
  Cli_Menu_Interactive_ManageWorkerFolders_ActionChoice,
  Cli_Menu_Interactive_ManageWorkerFolders_ActiveConfigPath,
  Cli_Menu_Interactive_ManageWorkerFolders_CandidateDir,
  Cli_Menu_Interactive_ManageWorkerFolders_ConfirmAnswer,
  Cli_Menu_Interactive_ManageWorkerFolders_DeletePickFolder,
  Cli_Menu_Interactive_ManageWorkerFolders_Folders,
  Cli_Menu_Interactive_ManageWorkerFolders_LegacyPresent,
  Cli_Menu_Interactive_ManageWorkerFolders_MigratedConfig,
  Cli_Menu_Interactive_ManageWorkerFolders_NewDir,
  Cli_Menu_Interactive_ManageWorkerFolders_NewName,
  Cli_Menu_Interactive_ManageWorkerFolders_NewNameAnswer,
  Cli_Menu_Interactive_ManageWorkerFolders_NextConfigPath,
  Cli_Menu_Interactive_ManageWorkerFolders_OldFolderDir,
  Cli_Menu_Interactive_ManageWorkerFolders_OldName,
  Cli_Menu_Interactive_ManageWorkerFolders_PickFolder,
  Cli_Menu_Interactive_ManageWorkerFolders_RemainingConfigs,
  Cli_Menu_Interactive_ManageWorkerFolders_RenamedConfig,
  Cli_Menu_Interactive_ManageWorkerFolders_Result,
  Cli_Menu_Interactive_ManageWorkerFolders_Returns,
  Cli_Menu_Interactive_ManageWorkerFolders_TargetAnswer,
  Cli_Menu_Interactive_ManageWorkerFolders_TargetFolderDir,
  Cli_Menu_Interactive_ManageWorkerFolders_TargetName,
  Cli_Menu_Interactive_PickOrCreateWorkerConfig_CandidateConfig,
  Cli_Menu_Interactive_PickOrCreateWorkerConfig_ConfigDirs,
  Cli_Menu_Interactive_PickOrCreateWorkerConfig_CreatedName,
  Cli_Menu_Interactive_PickOrCreateWorkerConfig_CreatedPath,
  Cli_Menu_Interactive_PickOrCreateWorkerConfig_CurrentConfigPath,
  Cli_Menu_Interactive_PickOrCreateWorkerConfig_FolderAnswer,
  Cli_Menu_Interactive_PickOrCreateWorkerConfig_Pick,
  Cli_Menu_Interactive_PickOrCreateWorkerConfig_Returns,
  Cli_Menu_Interactive_ServerMenu_Action,
  Cli_Menu_Interactive_ServerMenu_Answers,
  Cli_Menu_Interactive_ServerMenu_AnswersName,
  Cli_Menu_Interactive_ServerMenu_AnswersServer,
  Cli_Menu_Interactive_ServerMenu_AnswersToken,
  Cli_Menu_Interactive_ServerMenu_ConfigPath,
  Cli_Menu_Interactive_ServerMenu_Confirmed,
  Cli_Menu_Interactive_ServerMenu_ConfirmResponse,
  Cli_Menu_Interactive_ServerMenu_Current,
  Cli_Menu_Interactive_ServerMenu_CurrentServer,
  Cli_Menu_Interactive_ServerMenu_EditErrorMessage,
  Cli_Menu_Interactive_ServerMenu_EditImport,
  Cli_Menu_Interactive_ServerMenu_EditUpdates,
  Cli_Menu_Interactive_ServerMenu_EditUrlInstance,
  Cli_Menu_Interactive_ServerMenu_ErrorMessage,
  Cli_Menu_Interactive_ServerMenu_InMenu,
  Cli_Menu_Interactive_ServerMenu_Name,
  Cli_Menu_Interactive_ServerMenu_RemoveErrorMessage,
  Cli_Menu_Interactive_ServerMenu_RemoveName,
  Cli_Menu_Interactive_ServerMenu_RemoveSelectResponse,
  Cli_Menu_Interactive_ServerMenu_RemoveServers,
  Cli_Menu_Interactive_ServerMenu_Response,
  Cli_Menu_Interactive_ServerMenu_Returns,
  Cli_Menu_Interactive_ServerMenu_SelectResponse,
  Cli_Menu_Interactive_ServerMenu_Servers,
  Cli_Menu_Interactive_ServerMenu_ServerUrl,
  Cli_Menu_Interactive_ServerMenu_ServerUrlTrimmed,
  Cli_Menu_Interactive_ServerMenu_StartsWithTk,
  Cli_Menu_Interactive_ServerMenu_TokenTrimmed,
  Cli_Menu_Interactive_ServerMenu_TokenValue,
  Cli_Menu_Interactive_ServerMenu_TrimmedEmpty,
  Cli_Menu_Interactive_ServerMenu_Updates,
  Cli_Menu_Interactive_ServerMenu_UpdatesServerString,
  Cli_Menu_Interactive_ServerMenu_UpdatesTokenString,
  Cli_Menu_Interactive_ServerMenu_UrlInstance,
  Cli_Menu_Interactive_SettingsFlow_BaseDomain,
  Cli_Menu_Interactive_SettingsFlow_BaseDomainResponse,
  Cli_Menu_Interactive_SettingsFlow_ConfigPath,
  Cli_Menu_Interactive_SettingsFlow_CurrentSettings,
  Cli_Menu_Interactive_SettingsFlow_ErrorMessage,
  Cli_Menu_Interactive_SettingsFlow_Returns,
  Cli_Menu_Interactive_SettingsFlow_ShowResponseOutput,
  Cli_Menu_Interactive_SettingsFlow_ShowResponseOutputResponse,
  Cli_Menu_Interactive_SettingsFlow_TrimmedValue,
  Cli_Menu_Interactive_SettingsFlow_UpdateErrorMessage,
  Cli_Menu_Interactive_SettingsFlow_WorkerName,
  Cli_Menu_Interactive_SettingsFlow_WorkerNameResponse,
} from '../../types/cli/menu/interactive.d.ts';

/**
 * CLI - Menu - Interactive - Ask Prompts.
 *
 * Wraps prompts() with an onCancel handler so Ctrl+C exits the current prompt
 * cleanly without mutating files.
 *
 * @param {Cli_Menu_Interactive_AskPrompts_Questions} questions - Questions.
 *
 * @returns {Cli_Menu_Interactive_AskPrompts_Returns}
 *
 * @since 2.7.0
 */
async function askPrompts(questions: Cli_Menu_Interactive_AskPrompts_Questions): Cli_Menu_Interactive_AskPrompts_Returns {
  const cancelState: Cli_Menu_Interactive_AskPrompts_CancelState = { cancelled: false };
  const result: Cli_Menu_Interactive_AskPrompts_Result = await prompts(questions, {
    onCancel: () => {
      Reflect.set(cancelState, 'cancelled', true);

      return false;
    },
  });

  if (cancelState['cancelled'] === true) {
    return undefined;
  }

  return result;
}

/**
 * CLI - Menu - Interactive - Get Worker Config Choices.
 *
 * Builds the worker folder picker choices: each folder as "name (path)" with the
 * current one marked, then Create and Go back (or Exit before any folder is open).
 *
 * @param {Cli_Menu_Interactive_GetWorkerConfigChoices_ConfigDirs}        configDirs          - Config dirs.
 * @param {Cli_Menu_Interactive_GetWorkerConfigChoices_CurrentConfigPath} [currentConfigPath] - Current config path.
 *
 * @returns {Cli_Menu_Interactive_GetWorkerConfigChoices_Returns}
 *
 * @since 2.7.0
 */
function getWorkerConfigChoices(configDirs: Cli_Menu_Interactive_GetWorkerConfigChoices_ConfigDirs, currentConfigPath?: Cli_Menu_Interactive_GetWorkerConfigChoices_CurrentConfigPath): Cli_Menu_Interactive_GetWorkerConfigChoices_Returns {
  return [
    ...configDirs.map((configDir) => {
      const configPath: Cli_Menu_Interactive_GetWorkerConfigChoices_ConfigPath = join(configDir, CONFIG_FILE_NAME);
      const folderName: Cli_Menu_Interactive_GetWorkerConfigChoices_FolderName = getWorkerFolderName(configPath);
      const label: Cli_Menu_Interactive_GetWorkerConfigChoices_Label = (folderName === undefined) ? configPath : `${folderName} (${configDir})`;
      const current: Cli_Menu_Interactive_GetWorkerConfigChoices_Current = currentConfigPath !== undefined && resolve(currentConfigPath) === resolve(configPath);

      return {
        title: (current === true) ? `${label} (current)` : label,
        value: configPath,
      };
    }),
    {
      title: '+ Create new worker folder',
      value: '__create__',
    },
    {
      title: chalk.dim((currentConfigPath === undefined) ? 'Exit' : 'Go back'),
      value: '__back__',
    },
  ];
}

/**
 * CLI - Menu - Interactive - Pick Or Create Worker Config.
 *
 * Lets the user select among discovered config.json folders or create a new
 * worker folder seeded from config.sample.json. Returns undefined on Go back.
 *
 * @param {Cli_Menu_Interactive_PickOrCreateWorkerConfig_ConfigDirs}        configDirs          - Config dirs.
 * @param {Cli_Menu_Interactive_PickOrCreateWorkerConfig_CurrentConfigPath} [currentConfigPath] - Current config path.
 *
 * @returns {Cli_Menu_Interactive_PickOrCreateWorkerConfig_Returns}
 *
 * @since 2.7.0
 */
async function pickOrCreateWorkerConfig(configDirs: Cli_Menu_Interactive_PickOrCreateWorkerConfig_ConfigDirs, currentConfigPath?: Cli_Menu_Interactive_PickOrCreateWorkerConfig_CurrentConfigPath): Cli_Menu_Interactive_PickOrCreateWorkerConfig_Returns {
  const pick: Cli_Menu_Interactive_PickOrCreateWorkerConfig_Pick = await askPrompts({
    type: 'select',
    name: 'target',
    message: chalk.cyan('Select a worker folder'),
    choices: getWorkerConfigChoices(configDirs, currentConfigPath),
  });

  if (
    pick === undefined
    || typeof pick['target'] !== 'string'
    || pick['target'] === '__back__'
  ) {
    return undefined;
  }

  if (pick['target'] !== '__create__') {
    return pick['target'];
  }

  const folderAnswer: Cli_Menu_Interactive_PickOrCreateWorkerConfig_FolderAnswer = await askPrompts({
    type: 'text',
    name: 'folderName',
    message: 'New worker folder name (for example, client-a):',
    validate: (value) => {
      if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
        return workerFolderNameRule;
      }

      try {
        const candidateConfig: Cli_Menu_Interactive_PickOrCreateWorkerConfig_CandidateConfig = join(Bootstrap.getConfigSubdirPath(APP_NAME, value.trim()), CONFIG_FILE_NAME);

        if (existsSync(candidateConfig) === true) {
          return `Worker folder "${value.trim()}" already exists.`;
        }
      } catch (error) {
        return (error instanceof Error) ? error['message'] : String(error);
      }

      return true;
    },
  });

  if (folderAnswer === undefined || typeof folderAnswer['folderName'] !== 'string') {
    return undefined;
  }

  try {
    const createdName: Cli_Menu_Interactive_PickOrCreateWorkerConfig_CreatedName = folderAnswer['folderName'].trim();
    const createdPath: Cli_Menu_Interactive_PickOrCreateWorkerConfig_CreatedPath = createWorkerFolder(createdName);

    Logger.info(getCreatedWorkerFolderMessage(createdName, createdPath));

    return createdPath;
  } catch (error) {
    Logger.error((error instanceof Error) ? error['message'] : String(error));

    return undefined;
  }
}

/**
 * CLI - Menu - Interactive - Manage Worker Folders.
 *
 * Opens the worker folder management submenu for moving old config files into
 * a worker folder, renaming a worker folder, or deleting one with confirmation.
 *
 * @param {Cli_Menu_Interactive_ManageWorkerFolders_ActiveConfigPath} activeConfigPath - Active config path.
 *
 * @returns {Cli_Menu_Interactive_ManageWorkerFolders_Returns}
 *
 * @since 2.7.0
 */
async function manageWorkerFolders(activeConfigPath: Cli_Menu_Interactive_ManageWorkerFolders_ActiveConfigPath): Cli_Menu_Interactive_ManageWorkerFolders_Returns {
  const legacyPresent: Cli_Menu_Interactive_ManageWorkerFolders_LegacyPresent = hasLegacyRootConfig();
  const actionChoice: Cli_Menu_Interactive_ManageWorkerFolders_ActionChoice = await askPrompts({
    type: 'select',
    name: 'action',
    message: chalk.cyan('Manage Worker Folders'),
    choices: [
      {
        title: (legacyPresent === true) ? 'Move Old Config Files into a Worker Folder (old files found)' : 'Move Old Config Files into a Worker Folder',
        value: 'migrate',
      },
      {
        title: 'Rename Worker Folder',
        value: 'rename',
      },
      {
        title: 'Delete Worker Folder',
        value: 'delete',
      },
      {
        title: chalk.dim('Go back'),
        value: 'back',
      },
    ],
  });

  if (
    actionChoice === undefined
    || typeof actionChoice['action'] !== 'string'
    || actionChoice['action'] === 'back'
  ) {
    return undefined;
  }

  const action: Cli_Menu_Interactive_ManageWorkerFolders_Action = actionChoice['action'];

  if (action === 'migrate') {
    if (legacyPresent === false) {
      Logger.info('No old config files found to move.');

      return undefined;
    }

    const targetAnswer: Cli_Menu_Interactive_ManageWorkerFolders_TargetAnswer = await askPrompts({
      type: 'text',
      name: 'targetFolder',
      message: 'Worker folder to move the old files into:',
      initial: DEFAULT_WORKER_FOLDER,
      validate: (value) => {
        if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
          return workerFolderNameRule;
        }

        try {
          Bootstrap.getConfigSubdirPath(APP_NAME, value.trim());
        } catch (error) {
          return (error instanceof Error) ? error['message'] : String(error);
        }

        return true;
      },
    });

    if (targetAnswer === undefined || typeof targetAnswer['targetFolder'] !== 'string') {
      return undefined;
    }

    try {
      const result: Cli_Menu_Interactive_ManageWorkerFolders_Result = migrateLegacyRootConfig(targetAnswer['targetFolder'].trim());

      if (result['moved'].length > 0) {
        Logger.info(`Moved ${result['moved'].join(', ')} into "${result['targetPath']}".`);
      }

      if (result['skipped'].length > 0) {
        Logger.warn(getMigrateSkippedMessage(result));
      }

      if (result['moved'].length === 0 && result['skipped'].length === 0) {
        Logger.info('No old config files found to move.');

        return undefined;
      }

      const migratedConfig: Cli_Menu_Interactive_ManageWorkerFolders_MigratedConfig = join(result['targetPath'], CONFIG_FILE_NAME);

      if (existsSync(migratedConfig) === true) {
        if (resolve(migratedConfig) !== resolve(activeConfigPath)) {
          Logger.info(`Switched active worker config to "${migratedConfig}".`);
        }

        return migratedConfig;
      }

      return undefined;
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));

      return undefined;
    }
  }

  const folders: Cli_Menu_Interactive_ManageWorkerFolders_Folders = listWorkerFolders();

  if (folders.length === 0) {
    Logger.info('No worker folders found.');

    return undefined;
  }

  if (action === 'rename') {
    const pickFolder: Cli_Menu_Interactive_ManageWorkerFolders_PickFolder = await askPrompts({
      type: 'select',
      name: 'folderDir',
      message: chalk.cyan('Select a worker folder to rename'),
      choices: folders.map((folderDir) => ({
        title: `${basename(folderDir)} (${folderDir})`,
        value: folderDir,
      })),
    });

    if (pickFolder === undefined || typeof pickFolder['folderDir'] !== 'string') {
      return undefined;
    }

    const oldFolderDir: Cli_Menu_Interactive_ManageWorkerFolders_OldFolderDir = pickFolder['folderDir'];
    const oldName: Cli_Menu_Interactive_ManageWorkerFolders_OldName = basename(oldFolderDir);
    const newNameAnswer: Cli_Menu_Interactive_ManageWorkerFolders_NewNameAnswer = await askPrompts({
      type: 'text',
      name: 'newName',
      message: `New name for "${oldName}":`,
      validate: (value) => {
        if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
          return workerFolderNameRule;
        }

        if (value.trim() === oldName) {
          return `Folder is already named "${oldName}".`;
        }

        try {
          const candidateDir: Cli_Menu_Interactive_ManageWorkerFolders_CandidateDir = Bootstrap.getConfigSubdirPath(APP_NAME, value.trim());

          if (existsSync(candidateDir) === true) {
            return `Worker folder "${value.trim()}" already exists.`;
          }
        } catch (error) {
          return (error instanceof Error) ? error['message'] : String(error);
        }

        return true;
      },
    });

    if (newNameAnswer === undefined || typeof newNameAnswer['newName'] !== 'string') {
      return undefined;
    }

    const newName: Cli_Menu_Interactive_ManageWorkerFolders_NewName = newNameAnswer['newName'].trim();

    try {
      const newDir: Cli_Menu_Interactive_ManageWorkerFolders_NewDir = renameWorkerFolder(oldName, newName);

      Logger.info(`Renamed worker folder "${oldName}" to "${newName}" at "${newDir}".`);

      if (dirname(resolve(activeConfigPath)) === resolve(oldFolderDir)) {
        const renamedConfig: Cli_Menu_Interactive_ManageWorkerFolders_RenamedConfig = join(newDir, CONFIG_FILE_NAME);

        if (resolve(renamedConfig) !== resolve(activeConfigPath)) {
          Logger.info(`Switched active worker config to "${renamedConfig}".`);
        }

        return renamedConfig;
      }

      return undefined;
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));

      return undefined;
    }
  }

  if (action === 'delete') {
    const deletePickFolder: Cli_Menu_Interactive_ManageWorkerFolders_DeletePickFolder = await askPrompts({
      type: 'select',
      name: 'folderDir',
      message: chalk.cyan('Select a worker folder to delete'),
      choices: folders.map((folderDir) => ({
        title: (dirname(resolve(activeConfigPath)) === resolve(folderDir)) ? `${basename(folderDir)} (${folderDir}) (current)` : `${basename(folderDir)} (${folderDir})`,
        value: folderDir,
      })),
    });

    if (deletePickFolder === undefined || typeof deletePickFolder['folderDir'] !== 'string') {
      return undefined;
    }

    const targetFolderDir: Cli_Menu_Interactive_ManageWorkerFolders_TargetFolderDir = deletePickFolder['folderDir'];
    const targetName: Cli_Menu_Interactive_ManageWorkerFolders_TargetName = basename(targetFolderDir);
    const confirmAnswer: Cli_Menu_Interactive_ManageWorkerFolders_ConfirmAnswer = await askPrompts({
      type: 'confirm',
      name: 'confirmed',
      message: getDeleteWorkerFolderPrompt(targetName, dirname(resolve(activeConfigPath)) === resolve(targetFolderDir)),
      initial: false,
    });

    if (confirmAnswer === undefined || confirmAnswer['confirmed'] !== true) {
      Logger.warn('Deletion cancelled.');

      return undefined;
    }

    try {
      deleteWorkerFolder(targetName);

      Logger.info(`Deleted worker folder "${targetName}".`);

      if (dirname(resolve(activeConfigPath)) === resolve(targetFolderDir)) {
        const remainingConfigs: Cli_Menu_Interactive_ManageWorkerFolders_RemainingConfigs = discoverConfigDirs();
        const nextConfigPath: Cli_Menu_Interactive_ManageWorkerFolders_NextConfigPath = resolveActiveConfigPath();

        if (remainingConfigs.length === 0) {
          Logger.info(`No worker folders left. Switched to a new "${DEFAULT_WORKER_FOLDER}" worker folder at "${nextConfigPath}".`);
        } else {
          Logger.info(`Switched active worker config to "${nextConfigPath}".`);
        }

        return nextConfigPath;
      }

      return undefined;
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));

      return undefined;
    }
  }

  return undefined;
}

/**
 * CLI - Menu - Interactive - Menu.
 *
 * Orchestrates the top-level interactive CLI menu loop.
 * Dispatches user selections to the appropriate sub-menus.
 *
 * @returns {Cli_Menu_Interactive_InteractiveMenu_Returns}
 *
 * @since 2.0.0
 */
async function interactiveMenu(configDirs: Cli_Menu_Interactive_InteractiveMenu_ConfigDirs): Cli_Menu_Interactive_InteractiveMenu_Returns {
  const version: Cli_Menu_Interactive_InteractiveMenu_Version = getPackageVersion();

  const header: Cli_Menu_Interactive_InteractiveMenu_Header = CLIHeader.render([
    chalk.magentaBright(`Reverse Proxy for ntfy v${version}`),
    chalk.dim('A CBN Ventures Creation'),
  ], {
    style: 'round',
    width: 50,
    marginBottom: 1,
  });

  process.stdout.write(`${header}\n`);

  let configPath: Cli_Menu_Interactive_InteractiveMenu_ConfigPath = undefined;

  if (configDirs['length'] > 1) {
    configPath = await pickOrCreateWorkerConfig(configDirs);

    if (configPath === undefined) {
      return;
    }
  } else if (configDirs['length'] === 1) {
    configPath = join(configDirs[0]!, CONFIG_FILE_NAME);
  } else {
    configPath = resolveActiveConfigPath();
  }

  loadEnvForConfig(dirname(resolve(configPath)));

  let running: Cli_Menu_Interactive_InteractiveMenu_Running = true;

  while (running === true) {
    const response: Cli_Menu_Interactive_InteractiveMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan(`What would you like to do? (${configPath})`),
      choices: [
        {
          title: 'Manage Servers',
          value: 'servers',
        },
        {
          title: 'Manage Contexts',
          value: 'contexts',
        },
        {
          title: 'Settings',
          value: 'settings',
        },
        {
          title: 'Deploy',
          value: 'deploy',
        },
        {
          title: 'Switch Worker Folder',
          value: 'switch-worker',
        },
        {
          title: 'Manage Worker Folders',
          value: 'manage-workers',
        },
        {
          title: 'Exit',
          value: 'exit',
        },
      ],
    });

    const action: Cli_Menu_Interactive_InteractiveMenu_Action = response['action'];

    if (action === undefined || action === 'exit') {
      running = false;

      break;
    }

    if (action === 'servers') {
      await serverMenu(configPath);
    } else if (action === 'contexts') {
      await contextMenu(configPath);
    } else if (action === 'settings') {
      await settingsFlow(configPath);
    } else if (action === 'deploy') {
      try {
        await deploy(configPath, true);
      } catch (error) {
        const errorMessage: Cli_Menu_Interactive_InteractiveMenu_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

        Logger.error(`Error: ${errorMessage}`);
      }
    } else if (action === 'switch-worker') {
      const switchedNextPath: Cli_Menu_Interactive_InteractiveMenu_SwitchedNextPath = await pickOrCreateWorkerConfig(discoverConfigDirs(), configPath);

      if (switchedNextPath !== undefined) {
        configPath = switchedNextPath;
        loadEnvForConfig(dirname(resolve(configPath)));
      }
    } else if (action === 'manage-workers') {
      const managedNextPath: Cli_Menu_Interactive_InteractiveMenu_ManagedNextPath = await manageWorkerFolders(configPath);

      if (managedNextPath !== undefined) {
        configPath = managedNextPath;
        loadEnvForConfig(dirname(resolve(configPath)));
      }
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Server Menu.
 *
 * Presents the server management sub-menu in a loop.
 * Handles adding, editing, and removing server entries.
 *
 * @returns {Cli_Menu_Interactive_ServerMenu_Returns}
 *
 * @since 2.0.0
 */
async function serverMenu(configPath: Cli_Menu_Interactive_ServerMenu_ConfigPath): Cli_Menu_Interactive_ServerMenu_Returns {
  let inMenu: Cli_Menu_Interactive_ServerMenu_InMenu = true;

  while (inMenu === true) {
    const response: Cli_Menu_Interactive_ServerMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan('Manage Servers'),
      choices: [
        {
          title: 'Add',
          value: 'add',
        },
        {
          title: 'Edit',
          value: 'edit',
        },
        {
          title: 'Remove',
          value: 'remove',
        },
        {
          title: chalk.dim('Go back'),
          value: 'back',
        },
      ],
    });

    const action: Cli_Menu_Interactive_ServerMenu_Action = response['action'];

    if (action === undefined || action === 'back') {
      inMenu = false;

      break;
    }

    if (action === 'add') {
      const answers: Cli_Menu_Interactive_ServerMenu_Answers = await prompts([
        {
          type: 'text',
          name: 'name',
          message: 'Server name:',
          validate: (value) => value.trim()['length'] > 0 || 'Name is required',
        },
        {
          type: 'text',
          name: 'server',
          message: 'Server URL:',
          validate: (value) => {
            if (value.startsWith('https://') === false) {
              return 'URL must start with https://';
            }

            try {
              const urlInstance: Cli_Menu_Interactive_ServerMenu_UrlInstance = new URL(value);

              void urlInstance;

              return true;
            } catch {
              return 'Invalid URL';
            }
          },
        },
        {
          type: 'password',
          name: 'token',
          message: 'Server token:',
          validate: (value) => value.startsWith('tk_') || 'Token must start with tk_',
        },
      ]);

      const answersName: Cli_Menu_Interactive_ServerMenu_AnswersName = answers['name'];
      const answersServer: Cli_Menu_Interactive_ServerMenu_AnswersServer = answers['server'];
      const answersToken: Cli_Menu_Interactive_ServerMenu_AnswersToken = answers['token'];

      if (
        answersName !== undefined
        && answersServer !== undefined
        && answersToken !== undefined
      ) {
        try {
          addServer(configPath, {
            name: answersName,
            server: answersServer,
            token: answersToken,
          });

          Logger.info(`Server "${answersName}" added.`);
        } catch (error) {
          const errorMessage: Cli_Menu_Interactive_ServerMenu_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

          Logger.error(`Error: ${errorMessage}`);
        }
      }
    } else if (action === 'edit') {
      try {
        const servers: Cli_Menu_Interactive_ServerMenu_Servers = listServers(configPath);

        servers.sort((a, b) => a['name'].localeCompare(b['name']));

        if (servers['length'] === 0) {
          Logger.warn('No servers to edit.');
        } else {
          const selectResponse: Cli_Menu_Interactive_ServerMenu_SelectResponse = await prompts({
            type: 'select',
            name: 'name',
            message: 'Select server to edit:',
            choices: [
              ...servers.map((server) => ({
                title: server['name'],
                value: server['name'],
              })),
              {
                title: chalk.dim('Go back'),
                value: 'back',
              },
            ],
          });

          const name: Cli_Menu_Interactive_ServerMenu_Name = selectResponse['name'];

          if (name !== undefined && name !== 'back') {
            const current: Cli_Menu_Interactive_ServerMenu_Current = servers.find((server) => server['name'] === name);

            const currentServer: Cli_Menu_Interactive_ServerMenu_CurrentServer = (current !== undefined) ? current['server'] : undefined;

            const updates: Cli_Menu_Interactive_ServerMenu_Updates = await prompts([
              {
                type: 'text',
                name: 'server',
                message: 'Server URL:',
                initial: currentServer,
                validate: (value) => {
                  if (value.startsWith('https://') === false) {
                    return 'URL must start with https://';
                  }

                  try {
                    const editUrlInstance: Cli_Menu_Interactive_ServerMenu_EditUrlInstance = new URL(value);

                    void editUrlInstance;

                    return true;
                  } catch {
                    return 'Invalid URL';
                  }
                },
              },
              {
                type: 'password',
                name: 'token',
                message: 'Server token (leave blank to keep current):',
                validate: (value) => {
                  const trimmedEmpty: Cli_Menu_Interactive_ServerMenu_TrimmedEmpty = (value.trim() === '');
                  const startsWithTk: Cli_Menu_Interactive_ServerMenu_StartsWithTk = value.startsWith('tk_');

                  if (trimmedEmpty === true) {
                    return true;
                  }

                  return startsWithTk || 'Token must start with tk_';
                },
              },
            ]);

            if (updates['server'] === undefined || updates['token'] === undefined) {
              continue;
            }

            const editImport: Cli_Menu_Interactive_ServerMenu_EditImport = await import('../commands/server.js');
            const updatesServerString: Cli_Menu_Interactive_ServerMenu_UpdatesServerString = updates['server'];
            const serverUrlTrimmed: Cli_Menu_Interactive_ServerMenu_ServerUrlTrimmed = updatesServerString.trim();
            const serverUrl: Cli_Menu_Interactive_ServerMenu_ServerUrl = (serverUrlTrimmed !== '') ? updatesServerString : undefined;
            const updatesTokenString: Cli_Menu_Interactive_ServerMenu_UpdatesTokenString = updates['token'];
            const tokenTrimmed: Cli_Menu_Interactive_ServerMenu_TokenTrimmed = updatesTokenString.trim();
            const tokenValue: Cli_Menu_Interactive_ServerMenu_TokenValue = (tokenTrimmed !== '') ? updatesTokenString : undefined;

            if (serverUrl !== undefined || tokenValue !== undefined) {
              const editUpdates: Cli_Menu_Interactive_ServerMenu_EditUpdates = {};

              if (serverUrl !== undefined) {
                Reflect.set(editUpdates, 'server', serverUrl);
              }

              if (tokenValue !== undefined) {
                Reflect.set(editUpdates, 'token', tokenValue);
              }

              editImport.editServer(configPath, name, editUpdates);

              Logger.info(`Server "${name}" updated.`);
            }
          }
        }
      } catch (error) {
        const editErrorMessage: Cli_Menu_Interactive_ServerMenu_EditErrorMessage = (error instanceof Error) ? error['message'] : String(error);

        Logger.error(`Error: ${editErrorMessage}`);
      }
    } else if (action === 'remove') {
      try {
        const removeServers: Cli_Menu_Interactive_ServerMenu_RemoveServers = listServers(configPath);

        removeServers.sort((a, b) => a['name'].localeCompare(b['name']));

        if (removeServers['length'] === 0) {
          Logger.warn('No servers to remove.');
        } else {
          const removeSelectResponse: Cli_Menu_Interactive_ServerMenu_RemoveSelectResponse = await prompts({
            type: 'select',
            name: 'name',
            message: 'Select server to remove:',
            choices: [
              ...removeServers.map((server) => ({
                title: server['name'],
                value: server['name'],
              })),
              {
                title: chalk.dim('Go back'),
                value: 'back',
              },
            ],
          });

          const removeName: Cli_Menu_Interactive_ServerMenu_RemoveName = removeSelectResponse['name'];

          if (removeName !== undefined && removeName !== 'back') {
            const confirmResponse: Cli_Menu_Interactive_ServerMenu_ConfirmResponse = await prompts({
              type: 'confirm',
              name: 'confirmed',
              message: chalk.yellow(`Remove "${removeName}"?`),
              initial: false,
            });

            const confirmed: Cli_Menu_Interactive_ServerMenu_Confirmed = confirmResponse['confirmed'];

            if (confirmed === true) {
              removeServer(configPath, removeName);

              Logger.info(`Server "${removeName}" removed. ${getDeployHint(configPath)}`);
            }
          }
        }
      } catch (error) {
        const removeErrorMessage: Cli_Menu_Interactive_ServerMenu_RemoveErrorMessage = (error instanceof Error) ? error['message'] : String(error);

        Logger.error(`Error: ${removeErrorMessage}`);
      }
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Context Menu.
 *
 * Presents the context management sub-menu in a loop.
 * Handles adding, editing, and removing context entries.
 *
 * @returns {Cli_Menu_Interactive_ContextMenu_Returns}
 *
 * @since 2.0.0
 */
async function contextMenu(configPath: Cli_Menu_Interactive_ContextMenu_ConfigPath): Cli_Menu_Interactive_ContextMenu_Returns {
  let inMenu: Cli_Menu_Interactive_ContextMenu_InMenu = true;

  while (inMenu === true) {
    const response: Cli_Menu_Interactive_ContextMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan('Manage Contexts'),
      choices: [
        {
          title: 'Add',
          value: 'add',
        },
        {
          title: 'Edit',
          value: 'edit',
        },
        {
          title: 'Remove',
          value: 'remove',
        },
        {
          title: chalk.dim('Go back'),
          value: 'back',
        },
      ],
    });

    const action: Cli_Menu_Interactive_ContextMenu_Action = response['action'];

    if (action === undefined || action === 'back') {
      inMenu = false;

      break;
    }

    if (action === 'add') {
      try {
        const servers: Cli_Menu_Interactive_ContextMenu_Servers = listServers(configPath);

        if (servers['length'] === 0) {
          Logger.warn('Add a server first.');
        } else {
          await addContextFlow(configPath, servers);
        }
      } catch (error) {
        const errorMessage: Cli_Menu_Interactive_ContextMenu_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

        Logger.error(`Error: ${errorMessage}`);
      }
    } else if (action === 'edit') {
      try {
        const contexts: Cli_Menu_Interactive_ContextMenu_Contexts = listContexts(configPath);

        contexts.sort((a, b) => a['name'].localeCompare(b['name']));

        if (contexts['length'] === 0) {
          Logger.warn('No contexts to edit.');
        } else {
          const selectResponse: Cli_Menu_Interactive_ContextMenu_SelectResponse = await prompts({
            type: 'select',
            name: 'name',
            message: 'Select context to edit:',
            choices: [
              ...contexts.map((context) => ({
                title: context['name'],
                value: context['name'],
              })),
              {
                title: chalk.dim('Go back'),
                value: 'back',
              },
            ],
          });

          const name: Cli_Menu_Interactive_ContextMenu_Name = selectResponse['name'];

          if (name !== undefined && name !== 'back') {
            const current: Cli_Menu_Interactive_ContextMenu_Current = contexts.find((context) => context['name'] === name);

            if (current !== undefined) {
              const editServers: Cli_Menu_Interactive_ContextMenu_EditServers = listServers(configPath);
              const serverChoices: Cli_Menu_Interactive_ContextMenu_ServerChoices = editServers.map((server) => ({
                title: server['name'],
                value: server['name'],
              }));

              const keepIdResponse: Cli_Menu_Interactive_ContextMenu_KeepIdResponse = await prompts({
                type: 'confirm',
                name: 'keepId',
                message: `Keep current ID (${current['id']})?`,
                initial: true,
              });

              const keepId: Cli_Menu_Interactive_ContextMenu_KeepId = keepIdResponse['keepId'];

              if (keepId === undefined) {
                continue;
              }

              let id: Cli_Menu_Interactive_ContextMenu_Id = undefined;

              if (keepId === false) {
                if (current['type'] === 'http') {
                  id = generateId();

                  Logger.info(`  New ID: ${id}`);
                } else {
                  const idResponse: Cli_Menu_Interactive_ContextMenu_IdResponse = await prompts({
                    type: 'text',
                    name: 'id',
                    message: 'New ID (email local part):',
                    initial: current['id'],
                    validate: (value) => {
                      if (value.trim()['length'] === 0) {
                        return 'ID is required for email contexts';
                      }

                      if (LIB_REGEX_NON_ALPHANUMERIC_ID.test(value) === true) {
                        return 'ID must be alphanumeric (plus . _ -)';
                      }

                      return true;
                    },
                  });
                  const rawId: Cli_Menu_Interactive_ContextMenu_RawId = idResponse['id'];

                  if (rawId === undefined) {
                    continue;
                  }

                  const idTrimmed: Cli_Menu_Interactive_ContextMenu_IdTrimmed = rawId.trim();

                  id = idTrimmed;
                }
              }

              const httpChoices: Cli_Menu_Interactive_ContextMenu_HttpChoices = [
                {
                  title: 'Plain Text',
                  value: 'plain-text',
                },
                {
                  title: 'ntfy JSON',
                  value: 'ntfy-json',
                },
                {
                  title: 'Seerr',
                  value: 'seerr',
                },
                {
                  title: 'Synology DSM',
                  value: 'synology',
                },
                {
                  title: 'Statuspage.io',
                  value: 'statuspage',
                },
                {
                  title: 'Transmission VPN',
                  value: 'transmission-vpn',
                },
                {
                  title: 'pfSense Actions',
                  value: 'pfsense-actions',
                },
                {
                  title: 'Discord Stonker Bot',
                  value: 'discord-stonker-bot',
                },
                {
                  title: 'Outpost',
                  value: 'outpost',
                },
                {
                  title: 'Mailmask',
                  value: 'mailmask',
                },
              ];
              const emailChoices: Cli_Menu_Interactive_ContextMenu_EmailChoices = [
                {
                  title: 'Plain Text',
                  value: 'plain-text',
                },
                {
                  title: 'pfSense',
                  value: 'pfsense',
                },
                {
                  title: 'UniFi',
                  value: 'unifi',
                },
              ];
              const knownChoices: Cli_Menu_Interactive_ContextMenu_KnownChoices = (current['type'] === 'http') ? httpChoices : emailChoices;
              const exists: Cli_Menu_Interactive_ContextMenu_Exists = knownChoices.some((c) => c['value'] === current['interpreter']);

              if (exists === false) {
                knownChoices.unshift({
                  title: `${current['interpreter']} (current, unknown)`,
                  value: current['interpreter'],
                });
              }

              const httpValues: Cli_Menu_Interactive_ContextMenu_HttpValues = [
                'plain-text',
                'ntfy-json',
                'seerr',
                'synology',
                'statuspage',
                'transmission-vpn',
                'pfsense-actions',
                'discord-stonker-bot',
                'outpost',
                'mailmask',
              ];
              const emailValues: Cli_Menu_Interactive_ContextMenu_EmailValues = [
                'plain-text',
                'pfsense',
                'unifi',
              ];
              const knownValues: Cli_Menu_Interactive_ContextMenu_KnownValues = (current['type'] === 'http') ? httpValues : emailValues;
              const interpreterIdx: Cli_Menu_Interactive_ContextMenu_InterpreterIdx = knownValues.indexOf(current['interpreter']);
              const interpreterInitial: Cli_Menu_Interactive_ContextMenu_InterpreterInitial = (interpreterIdx >= 0) ? interpreterIdx : 0;

              const interpreterResponse: Cli_Menu_Interactive_ContextMenu_InterpreterResponse = await prompts({
                type: 'select',
                name: 'interpreter',
                message: 'Interpreter:',
                choices: knownChoices,
                initial: interpreterInitial,
              });

              const interpreter: Cli_Menu_Interactive_ContextMenu_Interpreter = interpreterResponse['interpreter'];

              if (interpreter === undefined) {
                continue;
              }

              const topicResponse: Cli_Menu_Interactive_ContextMenu_TopicResponse = await prompts({
                type: 'text',
                name: 'topic',
                message: 'ntfy topic:',
                initial: current['topic'],
                validate: (value) => value.trim()['length'] > 0 || 'Topic is required',
              });

              const topic: Cli_Menu_Interactive_ContextMenu_Topic = topicResponse['topic'];

              if (topic === undefined) {
                continue;
              }

              const currentErrorTopic: Cli_Menu_Interactive_ContextMenu_CurrentErrorTopic = (current['error_topic'] !== undefined) ? current['error_topic'] : '';

              const errorTopicResponse: Cli_Menu_Interactive_ContextMenu_ErrorTopicResponse = await prompts({
                type: 'text',
                name: 'error_topic',
                message: 'ntfy error topic (blank to skip):',
                initial: currentErrorTopic,
              });

              const errorTopic: Cli_Menu_Interactive_ContextMenu_ErrorTopic = errorTopicResponse['error_topic'];

              if (errorTopic === undefined) {
                continue;
              }

              const currentErrorEvents: Cli_Menu_Interactive_ContextMenu_CurrentErrorEvents = current['error_events'];

              const errorEventsResponse: Cli_Menu_Interactive_ContextMenu_ErrorEventsResponse = await prompts({
                type: 'multiselect',
                name: 'error_events',
                message: 'Errors that notify the error topic (space to select):',
                choices: [
                  {
                    title: 'Authentication (failed auth, scanner traffic)',
                    value: 'authentication',
                    selected: currentErrorEvents === undefined || currentErrorEvents.includes('authentication'),
                  },
                  {
                    title: 'Interpretation (interpreter errors)',
                    value: 'interpretation',
                    selected: currentErrorEvents === undefined || currentErrorEvents.includes('interpretation'),
                  },
                ],
              });

              const errorEvents: Cli_Menu_Interactive_ContextMenu_ErrorEvents = errorEventsResponse['error_events'];

              if (errorEvents === undefined) {
                continue;
              }

              const modeInitial: Cli_Menu_Interactive_ContextMenu_ModeInitial = (current['mode'] === 'send-all') ? 1 : 0;

              const modeResponse: Cli_Menu_Interactive_ContextMenu_ModeResponse = await prompts({
                type: 'select',
                name: 'mode',
                message: 'Mode:',
                choices: [
                  {
                    title: 'Send to one server only',
                    value: 'send-once',
                  },
                  {
                    title: 'Send to all servers',
                    value: 'send-all',
                  },
                ],
                initial: modeInitial,
              });

              const mode: Cli_Menu_Interactive_ContextMenu_Mode = modeResponse['mode'];

              if (mode === undefined) {
                continue;
              }

              const showVisitorInfoResponse: Cli_Menu_Interactive_ContextMenu_ShowVisitorInfoResponse = await prompts({
                type: 'confirm',
                name: 'show_visitor_info',
                message: 'Show visitor info?',
                initial: current['show_visitor_info'],
              });

              const showVisitorInfo: Cli_Menu_Interactive_ContextMenu_ShowVisitorInfo = showVisitorInfoResponse['show_visitor_info'];

              if (showVisitorInfo === undefined) {
                continue;
              }

              const primaryServerIdx: Cli_Menu_Interactive_ContextMenu_PrimaryServerIdx = serverChoices.findIndex((s) => s['value'] === current['primary_server']);

              if (primaryServerIdx < 0) {
                serverChoices.unshift({
                  title: `${current['primary_server']} (current, not found)`,
                  value: current['primary_server'],
                });
              }

              const primaryServerInitial: Cli_Menu_Interactive_ContextMenu_PrimaryServerInitial = (primaryServerIdx >= 0) ? primaryServerIdx : 0;

              const primaryServerResponse: Cli_Menu_Interactive_ContextMenu_PrimaryServerResponse = await prompts({
                type: 'select',
                name: 'primary_server',
                message: 'Primary server:',
                choices: serverChoices,
                initial: primaryServerInitial,
              });

              const primaryServer: Cli_Menu_Interactive_ContextMenu_PrimaryServer = primaryServerResponse['primary_server'];

              if (primaryServer === undefined) {
                continue;
              }

              const selectedServersResponse: Cli_Menu_Interactive_ContextMenu_SelectedServersResponse = await prompts({
                type: 'multiselect',
                name: 'selectedServers',
                message: 'All servers (space to select):',
                choices: serverChoices.map((s) => ({
                  ...s,
                  selected: current['servers'].includes(s['value']),
                })),
              });

              const selectedServers: Cli_Menu_Interactive_ContextMenu_SelectedServers = selectedServersResponse['selectedServers'];

              if (selectedServers === undefined) {
                continue;
              }

              const updates: Cli_Menu_Interactive_ContextMenu_Updates = {};

              if (id !== undefined) {
                Reflect.set(updates, 'id', id);
              }

              if (interpreter !== undefined) {
                Reflect.set(updates, 'interpreter', interpreter);
              }

              if (topic !== undefined) {
                Reflect.set(updates, 'topic', topic);
              }

              if (mode !== undefined) {
                Reflect.set(updates, 'mode', mode);
              }

              if (showVisitorInfo !== undefined) {
                Reflect.set(updates, 'show_visitor_info', showVisitorInfo);
              }

              if (primaryServer !== undefined) {
                Reflect.set(updates, 'primary_server', primaryServer);
              }

              if (selectedServers !== undefined) {
                Reflect.set(updates, 'servers', selectedServers);
              }

              const errorTopicValue: Cli_Menu_Interactive_ContextMenu_ErrorTopicValue = errorTopic;
              const errorTopicTrimmed: Cli_Menu_Interactive_ContextMenu_ErrorTopicTrimmed = (errorTopicValue !== undefined) ? errorTopicValue.trim() : '';
              const resolvedErrorTopic: Cli_Menu_Interactive_ContextMenu_ResolvedErrorTopic = (errorTopicTrimmed !== '') ? errorTopicTrimmed : undefined;

              if (errorTopic !== undefined) {
                Reflect.set(updates, 'error_topic', resolvedErrorTopic);
              }

              if (errorEvents !== undefined) {
                Reflect.set(updates, 'error_events', errorEvents);
              }

              let useSession: Cli_Menu_Interactive_ContextMenu_UseSession = false;

              if (current['type'] === 'http') {
                const useSessionResponse: Cli_Menu_Interactive_ContextMenu_UseSessionResponse = await prompts({
                  type: 'confirm',
                  name: 'useSession',
                  message: 'Use session tokens?',
                  initial: current['session'] !== undefined,
                });

                useSession = useSessionResponse['useSession'];

                if (useSession === undefined) {
                  continue;
                }

                // Session tokens replace the static token and the secret path, so turning them on drops both.
                if (useSession === true && current['session'] === undefined) {
                  Reflect.set(updates, 'session', { secret: generateSessionSecret() });
                  Reflect.set(updates, 'token', undefined);
                  Reflect.set(updates, 'secret_path', undefined);
                }

                if (useSession === false && current['session'] !== undefined) {
                  Reflect.set(updates, 'session', undefined);
                }
              }

              // With session tokens on, the static token prompts do not apply.
              if (
                current['type'] === 'http'
                && useSession === false
                && current['token'] !== undefined
              ) {
                const keepTokenResponse: Cli_Menu_Interactive_ContextMenu_KeepTokenResponse = await prompts({
                  type: 'confirm',
                  name: 'keepToken',
                  message: 'Keep current auth token?',
                  initial: true,
                });

                const keepToken: Cli_Menu_Interactive_ContextMenu_KeepToken = keepTokenResponse['keepToken'];

                if (keepToken === undefined) {
                  continue;
                }

                if (keepToken === false) {
                  const newToken: Cli_Menu_Interactive_ContextMenu_NewToken = generateToken();

                  Reflect.set(updates, 'token', newToken);

                  Logger.info(`  New token: ${newToken}`);
                }
              } else if (
                current['type'] === 'http'
                && useSession === false
                && current['token'] === undefined
              ) {
                const addTokenResponse: Cli_Menu_Interactive_ContextMenu_AddTokenResponse = await prompts({
                  type: 'confirm',
                  name: 'addToken',
                  message: 'Add auth token?',
                  initial: false,
                });

                const addToken: Cli_Menu_Interactive_ContextMenu_AddToken = addTokenResponse['addToken'];

                if (addToken === undefined) {
                  continue;
                }

                if (addToken === true) {
                  const addNewToken: Cli_Menu_Interactive_ContextMenu_AddNewToken = generateToken();

                  Reflect.set(updates, 'token', addNewToken);

                  Logger.info(`  New token: ${addNewToken}`);
                }
              } else if (current['type'] === 'email') {
                const currentAllowedFrom: Cli_Menu_Interactive_ContextMenu_CurrentAllowedFrom = formatAllowedFrom(current['allowed_from']);

                const allowedFromResponse: Cli_Menu_Interactive_ContextMenu_AllowedFromResponse = await prompts({
                  type: 'text',
                  name: 'allowed_from',
                  message: 'Allowed senders, comma-separated addresses or *@domain (blank to clear):',
                  initial: currentAllowedFrom,
                });

                const allowedFrom: Cli_Menu_Interactive_ContextMenu_AllowedFrom = allowedFromResponse['allowed_from'];

                if (allowedFrom === undefined) {
                  continue;
                }

                const resolvedAllowedFrom: Cli_Menu_Interactive_ContextMenu_ResolvedAllowedFrom = parseAllowedFrom(allowedFrom);

                Reflect.set(updates, 'allowed_from', resolvedAllowedFrom);
              }

              let newSecretPath: Cli_Menu_Interactive_ContextMenu_NewSecretPath = undefined;

              // With session tokens on, the secret path prompts do not apply.
              if (
                current['type'] === 'http'
                && useSession === false
                && current['secret_path'] !== undefined
              ) {
                const secretPathActionResponse: Cli_Menu_Interactive_ContextMenu_SecretPathActionResponse = await prompts({
                  type: 'select',
                  name: 'secretPathAction',
                  message: 'Secret URL path:',
                  choices: [
                    {
                      title: 'Keep current secret path',
                      value: 'keep',
                    },
                    {
                      title: 'Regenerate secret path',
                      value: 'regenerate',
                    },
                    {
                      title: 'Remove secret path',
                      value: 'remove',
                    },
                  ],
                  initial: 0,
                });

                const secretPathAction: Cli_Menu_Interactive_ContextMenu_SecretPathAction = secretPathActionResponse['secretPathAction'];

                if (secretPathAction === undefined) {
                  continue;
                }

                if (secretPathAction === 'regenerate') {
                  newSecretPath = generateSecretPath();

                  Reflect.set(updates, 'secret_path', newSecretPath);
                }

                if (secretPathAction === 'remove') {
                  Reflect.set(updates, 'secret_path', undefined);
                }
              } else if (
                current['type'] === 'http'
                && useSession === false
                && current['secret_path'] === undefined
              ) {
                const addSecretPathResponse: Cli_Menu_Interactive_ContextMenu_AddSecretPathResponse = await prompts({
                  type: 'confirm',
                  name: 'addSecretPath',
                  message: 'Use a secret URL path? (for senders that cannot send headers, such as Statuspage)',
                  initial: false,
                });

                const addSecretPath: Cli_Menu_Interactive_ContextMenu_AddSecretPath = addSecretPathResponse['addSecretPath'];

                if (addSecretPath === undefined) {
                  continue;
                }

                if (addSecretPath === true) {
                  newSecretPath = generateSecretPath();

                  Reflect.set(updates, 'secret_path', newSecretPath);
                }
              }

              const editImport: Cli_Menu_Interactive_ContextMenu_EditImport = await import('../commands/context.js');

              editImport.editContext(configPath, name, updates);

              Logger.info(`Context "${name}" updated.`);

              // Read the saved context back, because saving can still change its ID.
              if (newSecretPath !== undefined) {
                const editedContext: Cli_Menu_Interactive_ContextMenu_EditedContext = listContexts(configPath).find((context) => context['name'] === name);
                const editSettings: Cli_Menu_Interactive_ContextMenu_EditSettings = getSettings(configPath);

                if (editedContext !== undefined) {
                  Logger.info(`  Secret URL: ${buildContextUrl(editSettings, editedContext['id'], newSecretPath, undefined)}`);
                }
              }
            }
          }
        }
      } catch (error) {
        const editErrorMessage: Cli_Menu_Interactive_ContextMenu_EditErrorMessage = (error instanceof Error) ? error['message'] : String(error);

        Logger.error(`Error: ${editErrorMessage}`);
      }
    } else if (action === 'remove') {
      try {
        const removeContexts: Cli_Menu_Interactive_ContextMenu_RemoveContexts = listContexts(configPath);

        removeContexts.sort((a, b) => a['name'].localeCompare(b['name']));

        if (removeContexts['length'] === 0) {
          Logger.warn('No contexts to remove.');
        } else {
          const removeSelectResponse: Cli_Menu_Interactive_ContextMenu_RemoveSelectResponse = await prompts({
            type: 'select',
            name: 'name',
            message: 'Select context to remove:',
            choices: [
              ...removeContexts.map((context) => ({
                title: context['name'],
                value: context['name'],
              })),
              {
                title: chalk.dim('Go back'),
                value: 'back',
              },
            ],
          });

          const removeName: Cli_Menu_Interactive_ContextMenu_RemoveName = removeSelectResponse['name'];

          if (removeName !== undefined && removeName !== 'back') {
            const confirmResponse: Cli_Menu_Interactive_ContextMenu_ConfirmResponse = await prompts({
              type: 'confirm',
              name: 'confirmed',
              message: chalk.yellow(`Remove "${removeName}"?`),
              initial: false,
            });

            const confirmed: Cli_Menu_Interactive_ContextMenu_Confirmed = confirmResponse['confirmed'];

            if (confirmed === true) {
              removeContext(configPath, removeName);

              Logger.info(`Context "${removeName}" removed. ${getDeployHint(configPath)}`);
            }
          }
        }
      } catch (error) {
        const removeErrorMessage: Cli_Menu_Interactive_ContextMenu_RemoveErrorMessage = (error instanceof Error) ? error['message'] : String(error);

        Logger.error(`Error: ${removeErrorMessage}`);
      }
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Add Context Flow.
 *
 * Walks the user through creating a new HTTP or email context.
 * Collects all required fields before persisting the configuration.
 *
 * @returns {Cli_Menu_Interactive_AddContextFlow_Returns}
 *
 * @since 2.0.0
 */
async function addContextFlow(configPath: Cli_Menu_Interactive_AddContextFlow_ConfigPath, servers: Cli_Menu_Interactive_AddContextFlow_Servers): Cli_Menu_Interactive_AddContextFlow_Returns {
  const autoId: Cli_Menu_Interactive_AddContextFlow_AutoId = generateId();

  // Email Routing runs on a zone, so a Worker on workers.dev can't receive email until it has a base domain.
  const emailAllowed: Cli_Menu_Interactive_AddContextFlow_EmailAllowed = hasCustomDomain(getSettings(configPath)['base_domain']);

  const typeResponse: Cli_Menu_Interactive_AddContextFlow_TypeResponse = await prompts({
    type: 'select',
    name: 'contextType',
    message: 'Context type:',
    choices: [
      {
        title: 'HTTP',
        value: 'http',
      },
      {
        title: 'Email',
        value: 'email',
        ...((emailAllowed === false) ? {
          description: 'Needs a base domain. Set one in Settings first.',
          disabled: true,
        } : {}),
      },
    ],
  });

  const contextType: Cli_Menu_Interactive_AddContextFlow_ContextType = typeResponse['contextType'];

  if (contextType === undefined) {
    return;
  }

  const httpInterpreters: Cli_Menu_Interactive_AddContextFlow_HttpInterpreters = [
    {
      title: 'Plain Text',
      value: 'plain-text',
    },
    {
      title: 'ntfy JSON',
      value: 'ntfy-json',
    },
    {
      title: 'Seerr',
      value: 'seerr',
    },
    {
      title: 'Synology DSM',
      value: 'synology',
    },
    {
      title: 'Statuspage.io',
      value: 'statuspage',
    },
    {
      title: 'Transmission VPN',
      value: 'transmission-vpn',
    },
    {
      title: 'pfSense Actions',
      value: 'pfsense-actions',
    },
    {
      title: 'Discord Stonker Bot',
      value: 'discord-stonker-bot',
    },
    {
      title: 'Outpost',
      value: 'outpost',
    },
    {
      title: 'Mailmask',
      value: 'mailmask',
    },
  ];

  const emailInterpreters: Cli_Menu_Interactive_AddContextFlow_EmailInterpreters = [
    {
      title: 'Plain Text',
      value: 'plain-text',
    },
    {
      title: 'pfSense',
      value: 'pfsense',
    },
    {
      title: 'UniFi',
      value: 'unifi',
    },
  ];

  const nameResponse: Cli_Menu_Interactive_AddContextFlow_NameResponse = await prompts({
    type: 'text',
    name: 'name',
    message: 'Context name:',
    validate: (value) => value.trim()['length'] > 0 || 'Name is required',
  });

  const name: Cli_Menu_Interactive_AddContextFlow_Name = nameResponse['name'];

  if (name === undefined) {
    return;
  }

  const idMessage: Cli_Menu_Interactive_AddContextFlow_IdMessage = (contextType === 'http') ? `ID (blank for auto: ${autoId}):` : 'ID (email local part, e.g. "pfsense"):';

  const idResponse: Cli_Menu_Interactive_AddContextFlow_IdResponse = await prompts({
    type: 'text',
    name: 'id',
    message: idMessage,
    validate: (value) => {
      if (contextType === 'http') {
        const trimmed: Cli_Menu_Interactive_AddContextFlow_Trimmed = value.trim();

        if (trimmed['length'] === 0) {
          return true;
        }

        if (trimmed['length'] > 63) {
          return 'ID must be 63 characters or fewer';
        }

        if (LIB_REGEX_WORKER_NAME.test(trimmed) === false) {
          return 'ID must contain only lowercase alphanumeric characters and hyphens, and cannot start or end with a hyphen';
        }

        return true;
      }

      if (value.trim()['length'] === 0) {
        return 'ID is required for email contexts';
      }

      if (LIB_REGEX_NON_ALPHANUMERIC_ID.test(value) === true) {
        return 'ID must be alphanumeric (plus . _ -)';
      }

      return true;
    },
  });

  const rawId: Cli_Menu_Interactive_AddContextFlow_RawId = idResponse['id'];

  if (rawId === undefined) {
    return;
  }

  const interpreterChoices: Cli_Menu_Interactive_AddContextFlow_InterpreterChoices = (contextType === 'http') ? httpInterpreters : emailInterpreters;

  const interpreterResponse: Cli_Menu_Interactive_AddContextFlow_InterpreterResponse = await prompts({
    type: 'select',
    name: 'interpreter',
    message: 'Interpreter:',
    choices: interpreterChoices,
  });

  const interpreter: Cli_Menu_Interactive_AddContextFlow_Interpreter = interpreterResponse['interpreter'];

  if (interpreter === undefined) {
    return;
  }

  const topicResponse: Cli_Menu_Interactive_AddContextFlow_TopicResponse = await prompts({
    type: 'text',
    name: 'topic',
    message: 'ntfy topic:',
    validate: (value) => value.trim()['length'] > 0 || 'Topic is required',
  });

  const topic: Cli_Menu_Interactive_AddContextFlow_Topic = topicResponse['topic'];

  if (topic === undefined) {
    return;
  }

  const errorTopicResponse: Cli_Menu_Interactive_AddContextFlow_ErrorTopicResponse = await prompts({
    type: 'text',
    name: 'error_topic',
    message: 'ntfy error topic (blank to skip):',
  });

  const errorTopic: Cli_Menu_Interactive_AddContextFlow_ErrorTopic = errorTopicResponse['error_topic'];

  if (errorTopic === undefined) {
    return;
  }

  const errorEventsResponse: Cli_Menu_Interactive_AddContextFlow_ErrorEventsResponse = await prompts({
    type: 'multiselect',
    name: 'error_events',
    message: 'Errors that notify the error topic (space to select):',
    choices: [
      {
        title: 'Authentication (failed auth, scanner traffic)',
        value: 'authentication',
        selected: true,
      },
      {
        title: 'Interpretation (interpreter errors)',
        value: 'interpretation',
        selected: true,
      },
    ],
  });

  const errorEvents: Cli_Menu_Interactive_AddContextFlow_ErrorEvents = errorEventsResponse['error_events'];

  if (errorEvents === undefined) {
    return;
  }

  const modeResponse: Cli_Menu_Interactive_AddContextFlow_ModeResponse = await prompts({
    type: 'select',
    name: 'mode',
    message: 'Mode:',
    choices: [
      {
        title: 'Send to one server only',
        value: 'send-once',
      },
      {
        title: 'Send to all servers',
        value: 'send-all',
      },
    ],
  });

  const mode: Cli_Menu_Interactive_AddContextFlow_Mode = modeResponse['mode'];

  if (mode === undefined) {
    return;
  }

  const showVisitorInfoResponse: Cli_Menu_Interactive_AddContextFlow_ShowVisitorInfoResponse = await prompts({
    type: 'confirm',
    name: 'show_visitor_info',
    message: 'Show visitor info?',
    initial: false,
  });

  const showVisitorInfo: Cli_Menu_Interactive_AddContextFlow_ShowVisitorInfo = showVisitorInfoResponse['show_visitor_info'];

  if (showVisitorInfo === undefined) {
    return;
  }

  const primaryServerResponse: Cli_Menu_Interactive_AddContextFlow_PrimaryServerResponse = await prompts({
    type: 'select',
    name: 'primary_server',
    message: 'Primary server:',
    choices: servers.map((server) => ({
      title: server['name'],
      value: server['name'],
    })),
  });

  const primaryServer: Cli_Menu_Interactive_AddContextFlow_PrimaryServer = primaryServerResponse['primary_server'];

  if (primaryServer === undefined) {
    return;
  }

  const selectedServersResponse: Cli_Menu_Interactive_AddContextFlow_SelectedServersResponse = await prompts({
    type: 'multiselect',
    name: 'selectedServers',
    message: 'All servers for this context (space to select):',
    choices: servers.map((server) => ({
      title: server['name'],
      value: server['name'],
    })),
  });

  const selectedServers: Cli_Menu_Interactive_AddContextFlow_SelectedServers = selectedServersResponse['selectedServers'];

  if (selectedServers === undefined) {
    return;
  }

  const rawIdString: Cli_Menu_Interactive_AddContextFlow_RawIdString = rawId;
  const idTrimmed: Cli_Menu_Interactive_AddContextFlow_IdTrimmed = rawIdString.trim();
  const resolvedId: Cli_Menu_Interactive_AddContextFlow_ResolvedId = (idTrimmed !== '') ? idTrimmed : autoId;

  const errorTopicString: Cli_Menu_Interactive_AddContextFlow_ErrorTopicString = (errorTopic !== undefined) ? (errorTopic) : '';
  const errorTopicTrimmed: Cli_Menu_Interactive_AddContextFlow_ErrorTopicTrimmed = errorTopicString.trim();
  const resolvedErrorTopic: Cli_Menu_Interactive_AddContextFlow_ResolvedErrorTopic = (errorTopicTrimmed !== '') ? errorTopicTrimmed : undefined;

  const topicString: Cli_Menu_Interactive_AddContextFlow_TopicString = topic;
  const typedInterpreter: Cli_Menu_Interactive_AddContextFlow_TypedInterpreter = interpreter as Cli_Menu_Interactive_AddContextFlow_TypedInterpreter;
  const typedMode: Cli_Menu_Interactive_AddContextFlow_TypedMode = mode as Cli_Menu_Interactive_AddContextFlow_TypedMode;
  const typedErrorEvents: Cli_Menu_Interactive_AddContextFlow_TypedErrorEvents = errorEvents as Cli_Menu_Interactive_AddContextFlow_TypedErrorEvents;
  let resolvedSecretPath: Cli_Menu_Interactive_AddContextFlow_ResolvedSecretPath = undefined;

  if (contextType === 'http') {
    const useSessionResponse: Cli_Menu_Interactive_AddContextFlow_UseSessionResponse = await prompts({
      type: 'confirm',
      name: 'useSession',
      message: 'Use session tokens?',
      initial: false,
    });

    const useSession: Cli_Menu_Interactive_AddContextFlow_UseSession = useSessionResponse['useSession'];

    if (useSession === undefined) {
      return;
    }

    let resolvedToken: Cli_Menu_Interactive_AddContextFlow_ResolvedToken = undefined;

    // Session tokens replace the static token, so its prompt only appears without them.
    if (useSession === false) {
      const autoToken: Cli_Menu_Interactive_AddContextFlow_AutoToken = generateToken();

      const tokenResponse: Cli_Menu_Interactive_AddContextFlow_TokenResponse = await prompts({
        type: 'text',
        name: 'token',
        message: 'Auth token (blank to skip, enter to accept):',
        initial: autoToken,
      });

      const rawToken: Cli_Menu_Interactive_AddContextFlow_RawToken = tokenResponse['token'];

      if (rawToken === undefined) {
        return;
      }

      const tokenTrimmed: Cli_Menu_Interactive_AddContextFlow_TokenTrimmed = (rawToken !== undefined) ? rawToken.trim() : '';

      resolvedToken = (tokenTrimmed !== '') ? tokenTrimmed : undefined;
    }

    // Session tokens are issued on their own path, so the secret path prompt only appears without them.
    if (useSession === false) {
      const useSecretPathResponse: Cli_Menu_Interactive_AddContextFlow_UseSecretPathResponse = await prompts({
        type: 'confirm',
        name: 'useSecretPath',
        message: 'Use a secret URL path? (for senders that cannot send headers, such as Statuspage)',
        initial: false,
      });

      const useSecretPath: Cli_Menu_Interactive_AddContextFlow_UseSecretPath = useSecretPathResponse['useSecretPath'];

      if (useSecretPath === undefined) {
        return;
      }

      resolvedSecretPath = (useSecretPath === true) ? generateSecretPath() : undefined;
    }

    addContext(configPath, {
      name,
      type: 'http',
      id: resolvedId,
      interpreter: typedInterpreter,
      topic: topicString,
      error_topic: resolvedErrorTopic,
      error_events: typedErrorEvents,
      mode: typedMode,
      show_visitor_info: showVisitorInfo,
      primary_server: primaryServer,
      servers: selectedServers,
      token: resolvedToken,
      session: (useSession === true) ? { secret: generateSessionSecret() } : undefined,
      secret_path: resolvedSecretPath,
    });
  } else {
    const allowedFromResponse: Cli_Menu_Interactive_AddContextFlow_AllowedFromResponse = await prompts({
      type: 'text',
      name: 'allowed_from',
      message: 'Allowed senders, comma-separated addresses or *@domain (blank to skip):',
    });

    const rawAllowedFrom: Cli_Menu_Interactive_AddContextFlow_RawAllowedFrom = allowedFromResponse['allowed_from'];

    if (rawAllowedFrom === undefined) {
      return;
    }

    const resolvedAllowedFrom: Cli_Menu_Interactive_AddContextFlow_ResolvedAllowedFrom = parseAllowedFrom(rawAllowedFrom);

    addContext(configPath, {
      name,
      type: 'email',
      id: resolvedId,
      interpreter: typedInterpreter,
      topic: topicString,
      error_topic: resolvedErrorTopic,
      error_events: typedErrorEvents,
      mode: typedMode,
      show_visitor_info: showVisitorInfo,
      primary_server: primaryServer,
      servers: selectedServers,
      allowed_from: resolvedAllowedFrom,
    });
  }

  Logger.info(`Context "${name}" added.`);

  // Read the saved context back, because saving can still change its ID.
  if (resolvedSecretPath !== undefined) {
    const addedContext: Cli_Menu_Interactive_AddContextFlow_AddedContext = listContexts(configPath).find((context) => context['name'] === name);
    const addSettings: Cli_Menu_Interactive_AddContextFlow_AddSettings = getSettings(configPath);

    if (addedContext !== undefined) {
      Logger.info(`  Secret URL: ${buildContextUrl(addSettings, addedContext['id'], resolvedSecretPath, undefined)}`);
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Settings Flow.
 *
 * Prompts the user for updated settings values.
 * Persists changes to the configuration file on confirmation.
 *
 * @returns {Cli_Menu_Interactive_SettingsFlow_Returns}
 *
 * @since 2.0.0
 */
async function settingsFlow(configPath: Cli_Menu_Interactive_SettingsFlow_ConfigPath): Cli_Menu_Interactive_SettingsFlow_Returns {
  let currentSettings: Cli_Menu_Interactive_SettingsFlow_CurrentSettings = undefined;

  try {
    currentSettings = getSettings(configPath);
  } catch (error) {
    const errorMessage: Cli_Menu_Interactive_SettingsFlow_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    Logger.error(`Error: ${errorMessage}`);

    return;
  }

  const workerNameResponse: Cli_Menu_Interactive_SettingsFlow_WorkerNameResponse = await prompts({
    type: 'text',
    name: 'worker_name',
    message: 'Worker name:',
    initial: currentSettings['worker_name'],
    validate: (value) => value.trim()['length'] > 0 || 'Worker name is required',
  });

  const workerName: Cli_Menu_Interactive_SettingsFlow_WorkerName = workerNameResponse['worker_name'];

  if (workerName === undefined) {
    return;
  }

  const baseDomainResponse: Cli_Menu_Interactive_SettingsFlow_BaseDomainResponse = await prompts({
    type: 'text',
    name: 'base_domain',
    message: 'Base domain (leave empty to use the free workers.dev address):',
    initial: currentSettings['base_domain'] ?? '',
    validate: (value) => {
      const trimmedValue: Cli_Menu_Interactive_SettingsFlow_TrimmedValue = value.trim();

      return (
        trimmedValue === ''
        || LIB_REGEX_BASE_DOMAIN.test(trimmedValue) === true
        || 'Enter a domain such as ntfy.example.com, or leave it empty'
      );
    },
  });

  const baseDomain: Cli_Menu_Interactive_SettingsFlow_BaseDomain = baseDomainResponse['base_domain'];

  if (baseDomain === undefined) {
    return;
  }

  const showResponseOutputResponse: Cli_Menu_Interactive_SettingsFlow_ShowResponseOutputResponse = await prompts({
    type: 'confirm',
    name: 'show_response_output',
    message: 'Show response output (debug mode)?',
    initial: currentSettings['show_response_output'],
  });

  const showResponseOutput: Cli_Menu_Interactive_SettingsFlow_ShowResponseOutput = showResponseOutputResponse['show_response_output'];

  if (showResponseOutput === undefined) {
    return;
  }

  try {
    // An empty base domain is removed from the settings, which serves the Worker on workers.dev.
    updateSettings(configPath, {
      worker_name: workerName,
      base_domain: (baseDomain.trim() !== '') ? baseDomain.trim() : undefined,
      show_response_output: showResponseOutput,
    });

    Logger.info(`Settings updated. ${getDeployHint(configPath)}`);
  } catch (error) {
    const updateErrorMessage: Cli_Menu_Interactive_SettingsFlow_UpdateErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    Logger.error(`Error: ${updateErrorMessage}`);
  }

  return;
}

export {
  getWorkerConfigChoices,
  interactiveMenu,
};
