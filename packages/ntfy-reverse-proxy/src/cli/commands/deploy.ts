import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';

import { Logger } from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';

import { Runner as CloudflareClient } from '../../lib/cloudflare.js';
import { buildContextUrl, hasCustomDomain } from '../../lib/context-url.js';
import { getWranglerCliPath } from '../../lib/package-runtime.js';
import { Runner as PublicDnsUnreachableError } from '../../lib/public-dns-unreachable-error.js';
import { Runner as PublicDnsAdapter } from '../../lib/public-dns.js';
import { LIB_REGEX_CLOUDFLARE_ACCOUNT_ID } from '../../lib/regex.js';
import { stripControlCharacters } from '../../lib/utility.js';
import { loadEnvForConfig } from './config-io.js';
import { formatAllowedFrom, listContexts } from './context.js';
import { getEnvFilePath, readEnvValue, writeEnvValue } from './env-file.js';
import { generateWranglerToml, getWranglerTomlPath } from './generate.js';
import { listServers } from './server.js';
import { getSettings } from './settings.js';
import { validateConfig } from './validate.js';

import type {
  Cli_Commands_Deploy_CheckReadiness_AttachedHostnames,
  Cli_Commands_Deploy_CheckReadiness_BaseDomain,
  Cli_Commands_Deploy_CheckReadiness_Contexts,
  Cli_Commands_Deploy_CheckReadiness_Domains,
  Cli_Commands_Deploy_CheckReadiness_ErrorMessage,
  Cli_Commands_Deploy_CheckReadiness_HasEmailContexts,
  Cli_Commands_Deploy_CheckReadiness_Hostnames,
  Cli_Commands_Deploy_CheckReadiness_MxHosts,
  Cli_Commands_Deploy_CheckReadiness_PendingRecords,
  Cli_Commands_Deploy_CheckReadiness_Returns,
  Cli_Commands_Deploy_CheckReadiness_Settings,
  Cli_Commands_Deploy_CheckReadiness_Token,
  Cli_Commands_Deploy_CheckReadiness_UnattachedHostnames,
  Cli_Commands_Deploy_CheckReadiness_ZoneInfo,
  Cli_Commands_Deploy_Deploy_AccountId,
  Cli_Commands_Deploy_Deploy_BaseDomain,
  Cli_Commands_Deploy_Deploy_ConfigDir,
  Cli_Commands_Deploy_Deploy_ConfigPath,
  Cli_Commands_Deploy_Deploy_Contexts,
  Cli_Commands_Deploy_Deploy_HasEmailContexts,
  Cli_Commands_Deploy_Deploy_Interactive,
  Cli_Commands_Deploy_Deploy_KvNamespaceId,
  Cli_Commands_Deploy_Deploy_Result,
  Cli_Commands_Deploy_Deploy_Returns,
  Cli_Commands_Deploy_Deploy_Servers,
  Cli_Commands_Deploy_Deploy_Settings,
  Cli_Commands_Deploy_Deploy_Token,
  Cli_Commands_Deploy_Deploy_WorkerName,
  Cli_Commands_Deploy_Deploy_WorkersDevUrl,
  Cli_Commands_Deploy_Deploy_WranglerTomlPath,
  Cli_Commands_Deploy_Deploy_ZoneInfo,
  Cli_Commands_Deploy_DeployWorker_AccountId,
  Cli_Commands_Deploy_DeployWorker_DeployResult,
  Cli_Commands_Deploy_DeployWorker_Returns,
  Cli_Commands_Deploy_DeployWorker_Token,
  Cli_Commands_Deploy_DeployWorker_WranglerCliPath,
  Cli_Commands_Deploy_DeployWorker_WranglerTomlPath,
  Cli_Commands_Deploy_EnsureKvNamespace_AccountId,
  Cli_Commands_Deploy_EnsureKvNamespace_AllNamespaces,
  Cli_Commands_Deploy_EnsureKvNamespace_Existing,
  Cli_Commands_Deploy_EnsureKvNamespace_KvTitle,
  Cli_Commands_Deploy_EnsureKvNamespace_Returns,
  Cli_Commands_Deploy_EnsureKvNamespace_Token,
  Cli_Commands_Deploy_EnsureKvNamespace_WorkerName,
  Cli_Commands_Deploy_GetWorkersDevUrl_AccountId,
  Cli_Commands_Deploy_GetWorkersDevUrl_Returns,
  Cli_Commands_Deploy_GetWorkersDevUrl_Subdomain,
  Cli_Commands_Deploy_GetWorkersDevUrl_Token,
  Cli_Commands_Deploy_GetWorkersDevUrl_WorkerName,
  Cli_Commands_Deploy_GetZoneInfo_BaseDomain,
  Cli_Commands_Deploy_GetZoneInfo_Candidates,
  Cli_Commands_Deploy_GetZoneInfo_Parts,
  Cli_Commands_Deploy_GetZoneInfo_Returns,
  Cli_Commands_Deploy_GetZoneInfo_Token,
  Cli_Commands_Deploy_GetZoneInfo_Zone,
  Cli_Commands_Deploy_LoadEnvToken_ConfigDir,
  Cli_Commands_Deploy_LoadEnvToken_Returns,
  Cli_Commands_Deploy_PrintContextSummary_AllowedFromText,
  Cli_Commands_Deploy_PrintContextSummary_ConfigPath,
  Cli_Commands_Deploy_PrintContextSummary_Contexts,
  Cli_Commands_Deploy_PrintContextSummary_ContextUrl,
  Cli_Commands_Deploy_PrintContextSummary_Returns,
  Cli_Commands_Deploy_PrintContextSummary_Settings,
  Cli_Commands_Deploy_PrintContextSummary_WorkersDevUrl,
  Cli_Commands_Deploy_PromptForApiToken_ConfigDir,
  Cli_Commands_Deploy_PromptForApiToken_PromptResult,
  Cli_Commands_Deploy_PromptForApiToken_Returns,
  Cli_Commands_Deploy_PromptForApiToken_Token,
  Cli_Commands_Deploy_ResolveAccountId_AccountList,
  Cli_Commands_Deploy_ResolveAccountId_Accounts,
  Cli_Commands_Deploy_ResolveAccountId_ConfigDir,
  Cli_Commands_Deploy_ResolveAccountId_ConfiguredAccount,
  Cli_Commands_Deploy_ResolveAccountId_ConfiguredId,
  Cli_Commands_Deploy_ResolveAccountId_EnvFilePath,
  Cli_Commands_Deploy_ResolveAccountId_Interactive,
  Cli_Commands_Deploy_ResolveAccountId_OnlyAccount,
  Cli_Commands_Deploy_ResolveAccountId_PromptResult,
  Cli_Commands_Deploy_ResolveAccountId_Returns,
  Cli_Commands_Deploy_ResolveAccountId_Token,
  Cli_Commands_Deploy_ResolveApiToken_ConfigDir,
  Cli_Commands_Deploy_ResolveApiToken_EnvToken,
  Cli_Commands_Deploy_ResolveApiToken_Interactive,
  Cli_Commands_Deploy_ResolveApiToken_Returns,
  Cli_Commands_Deploy_SaveEnvToken_ConfigDir,
  Cli_Commands_Deploy_SaveEnvToken_Returns,
  Cli_Commands_Deploy_SaveEnvToken_Token,
  Cli_Commands_Deploy_SetupEmailRouting_BaseDomain,
  Cli_Commands_Deploy_SetupEmailRouting_ConfigPath,
  Cli_Commands_Deploy_SetupEmailRouting_Contexts,
  Cli_Commands_Deploy_SetupEmailRouting_Created,
  Cli_Commands_Deploy_SetupEmailRouting_DesiredEmails,
  Cli_Commands_Deploy_SetupEmailRouting_Email,
  Cli_Commands_Deploy_SetupEmailRouting_EmailContexts,
  Cli_Commands_Deploy_SetupEmailRouting_ExistingRules,
  Cli_Commands_Deploy_SetupEmailRouting_Kept,
  Cli_Commands_Deploy_SetupEmailRouting_Removed,
  Cli_Commands_Deploy_SetupEmailRouting_Returns,
  Cli_Commands_Deploy_SetupEmailRouting_RuleEmail,
  Cli_Commands_Deploy_SetupEmailRouting_RuleExists,
  Cli_Commands_Deploy_SetupEmailRouting_Settings,
  Cli_Commands_Deploy_SetupEmailRouting_Token,
  Cli_Commands_Deploy_SetupEmailRouting_WorkerName,
  Cli_Commands_Deploy_SetupEmailRouting_WorkerRules,
  Cli_Commands_Deploy_SetupEmailRouting_ZoneId,
  Cli_Commands_Deploy_SetupEmailRouting_ZoneInfo,
  Cli_Commands_Deploy_VerifyPermissions_AccountId,
  Cli_Commands_Deploy_VerifyPermissions_HasEmailContexts,
  Cli_Commands_Deploy_VerifyPermissions_Interactive,
  Cli_Commands_Deploy_VerifyPermissions_Missing,
  Cli_Commands_Deploy_VerifyPermissions_MissingMessage,
  Cli_Commands_Deploy_VerifyPermissions_PromptResult,
  Cli_Commands_Deploy_VerifyPermissions_Returns,
  Cli_Commands_Deploy_VerifyPermissions_Token,
  Cli_Commands_Deploy_VerifyPermissions_ZoneId,
} from '../../types/cli/commands/deploy.d.ts';

/**
 * CLI - Commands - Deploy - Env Token Key.
 *
 * Environment variable name under which the Cloudflare API
 * token is stored and later read back during deployment.
 *
 * @since 2.1.0
 */
const ENV_TOKEN_KEY = 'CLOUDFLARE_API_TOKEN';

/**
 * CLI - Commands - Deploy - Env Account ID Key.
 *
 * Environment variable name that picks the Cloudflare account when the API token
 * can reach more than one and there is no zone to read the account from.
 *
 * @since 2.7.0
 */
const ENV_ACCOUNT_ID_KEY = 'CLOUDFLARE_ACCOUNT_ID';

/**
 * CLI - Commands - Deploy - Deploy.
 *
 * Orchestrates the full deployment pipeline from authentication
 * through worker deployment and optional email routing setup.
 *
 * @returns {Cli_Commands_Deploy_Deploy_Returns}
 *
 * @since 2.0.0
 */
async function deploy(configPath: Cli_Commands_Deploy_Deploy_ConfigPath, interactive: Cli_Commands_Deploy_Deploy_Interactive = false): Cli_Commands_Deploy_Deploy_Returns {
  const configDir: Cli_Commands_Deploy_Deploy_ConfigDir = dirname(resolve(configPath));

  loadEnvForConfig(configDir);

  // Step 1: Resolve API token.
  Logger.info('Checking authentication...');

  const token: Cli_Commands_Deploy_Deploy_Token = await resolveApiToken(configDir, interactive);

  Logger.info('Authenticated.');

  // Step 2: Validate config.
  Logger.info('Validating config...');

  const result: Cli_Commands_Deploy_Deploy_Result = validateConfig(configPath);

  if (result['valid'] === false) {
    Logger.error('Config is invalid:');

    for (const error of result['errors']) {
      Logger.error(`  - ${error}`);
    }

    process.exitCode = 1;

    return;
  }

  Logger.info('Config is valid.');

  // Warn if no servers are configured (notifications won't be delivered).
  const servers: Cli_Commands_Deploy_Deploy_Servers = listServers(configPath);

  if (servers.length === 0) {
    Logger.warn('No ntfy servers are configured. Notifications will not be sent until at least one server is added.');
  }

  // Step 3: Verify permissions.
  const settings: Cli_Commands_Deploy_Deploy_Settings = getSettings(configPath);

  const workerName: Cli_Commands_Deploy_Deploy_WorkerName = settings['worker_name'];

  const contexts: Cli_Commands_Deploy_Deploy_Contexts = listContexts(configPath);

  const hasEmailContexts: Cli_Commands_Deploy_Deploy_HasEmailContexts = contexts.some((context) => context['type'] === 'email');

  const baseDomain: Cli_Commands_Deploy_Deploy_BaseDomain = settings['base_domain'];

  // Without a base domain there is no zone: the account comes from the token, and the Worker is served on workers.dev.
  const zoneInfo: Cli_Commands_Deploy_Deploy_ZoneInfo = (hasCustomDomain(baseDomain) === true) ? await getZoneInfo(token, baseDomain) : undefined;
  const accountId: Cli_Commands_Deploy_Deploy_AccountId = (zoneInfo !== undefined) ? zoneInfo['accountId'] : await resolveAccountId(token, configDir, interactive);

  if (accountId === undefined) {
    Logger.warn('Deploy cancelled. No Cloudflare account was chosen.');

    return;
  }

  Logger.info('Verifying API token permissions...');

  await verifyPermissions(token, (zoneInfo !== undefined) ? zoneInfo['zoneId'] : undefined, accountId, hasEmailContexts, interactive);

  Logger.info('Permissions verified.');

  // On workers.dev, find the address before uploading anything: without a subdomain the Worker would have no public address.
  let workersDevUrl: Cli_Commands_Deploy_Deploy_WorkersDevUrl = undefined;

  if (zoneInfo === undefined) {
    Logger.info('Looking up the workers.dev subdomain...');

    workersDevUrl = await getWorkersDevUrl(token, accountId, workerName);

    if (workersDevUrl === undefined) {
      throw new Error(`This Cloudflare account has no workers.dev subdomain yet, so the Worker would have no public address. Register one at https://dash.cloudflare.com/${encodeURIComponent(accountId)}/workers/onboarding, then run deploy again.`);
    }
  }

  // Step 4: Ensure KV namespace exists.
  Logger.info('Ensuring KV namespace...');

  const kvNamespaceId: Cli_Commands_Deploy_Deploy_KvNamespaceId = await ensureKvNamespace(token, accountId, workerName);

  Logger.info('KV namespace ready.');

  // Step 5: Generate wrangler.toml.
  Logger.info('Generating wrangler.toml...');

  const wranglerTomlPath: Cli_Commands_Deploy_Deploy_WranglerTomlPath = getWranglerTomlPath(configPath);

  generateWranglerToml(configPath, wranglerTomlPath, accountId, kvNamespaceId);

  Logger.info(`Generated "wrangler.toml" at "${wranglerTomlPath}".`);

  // Step 6: Deploy worker.
  Logger.info('Deploying worker...');

  deployWorker(wranglerTomlPath, token, accountId);

  Logger.info('Worker deployed.');

  // Step 7: Setup email routing. Validation only lets email contexts in with a base domain, so a zone exists.
  if (
    hasEmailContexts === true
    && zoneInfo !== undefined
    && hasCustomDomain(baseDomain) === true
  ) {
    await setupEmailRouting(configPath, token, zoneInfo, baseDomain);
  } else {
    Logger.info('No email contexts found. Skipping email routing setup.');
  }

  // Step 8: Confirm the custom domains and email routing are ready, or print the workers.dev address.
  if (zoneInfo !== undefined) {
    await checkReadiness(token, zoneInfo, settings, contexts);
  }

  if (workersDevUrl !== undefined) {
    Logger.info(`Worker URL: ${workersDevUrl}`);
  }

  // Step 9: Print context summary.
  printContextSummary(configPath, workersDevUrl);

  // Step 10: Done.
  Logger.info('Deploy complete.');

  return;
}

/**
 * CLI - Commands - Deploy - Resolve API Token.
 *
 * Checks for a saved token in the env file and falls back
 * to an interactive prompt when no valid token is available.
 *
 * @returns {Cli_Commands_Deploy_ResolveApiToken_Returns}
 *
 * @since 2.0.0
 */
async function resolveApiToken(configDir: Cli_Commands_Deploy_ResolveApiToken_ConfigDir, interactive: Cli_Commands_Deploy_ResolveApiToken_Interactive): Cli_Commands_Deploy_ResolveApiToken_Returns {
  // Check .env first.
  const envToken: Cli_Commands_Deploy_ResolveApiToken_EnvToken = loadEnvToken(configDir);

  if (envToken !== undefined) {
    if (await CloudflareClient.verifyToken(envToken) === true) {
      return envToken;
    }

    if (interactive === false) {
      throw new Error(`API token is invalid or expired. Update CLOUDFLARE_API_TOKEN in "${join(configDir, '.env')}".`);
    }

    Logger.warn('Saved API token in .env is invalid or expired.');
  } else {
    if (interactive === false) {
      throw new Error(`No API token found. Add CLOUDFLARE_API_TOKEN=<your-token> to "${join(configDir, '.env')}" or run the CLI without a command for guided setup.`);
    }

    Logger.warn('No API token found. Let\'s set one up.');
  }

  // Prompt for a new token.
  return promptForApiToken(configDir);
}

/**
 * CLI - Commands - Deploy - Verify Permissions.
 *
 * Probes the Cloudflare API for each required permission scope and prompts the
 * user to fix missing ones before continuing. Without a zone (workers.dev), only
 * the account scopes are checked.
 *
 * @returns {Cli_Commands_Deploy_VerifyPermissions_Returns}
 *
 * @since 2.0.0
 */
async function verifyPermissions(token: Cli_Commands_Deploy_VerifyPermissions_Token, zoneId: Cli_Commands_Deploy_VerifyPermissions_ZoneId, accountId: Cli_Commands_Deploy_VerifyPermissions_AccountId, hasEmailContexts: Cli_Commands_Deploy_VerifyPermissions_HasEmailContexts, interactive: Cli_Commands_Deploy_VerifyPermissions_Interactive): Cli_Commands_Deploy_VerifyPermissions_Returns {
  const missing: Cli_Commands_Deploy_VerifyPermissions_Missing = await CloudflareClient.findMissingPermissions(token, zoneId, accountId, hasEmailContexts);

  if (missing.length === 0) {
    return;
  }

  if (interactive === false) {
    const missingMessage: Cli_Commands_Deploy_VerifyPermissions_MissingMessage = [
      'Cloudflare API token needs these permissions:',
      ...missing.map((p) => `  - ${p}`),
      '',
      'Update your token at https://dash.cloudflare.com/profile/api-tokens, or under Manage account > Account API tokens for an account API token.',
    ].join('\n');

    throw new Error(missingMessage);
  }

  Logger.warn('Cloudflare API token needs these permissions:');

  Logger.warn('');

  for (const permission of missing) {
    Logger.warn(`  - ${permission}`);
  }

  Logger.warn('');

  Logger.info('  1. Go to https://dash.cloudflare.com/profile/api-tokens');
  Logger.info('  2. Find your token -> ... -> Edit');
  Logger.info('  3. Add the missing permissions listed above');
  Logger.info('  4. Click "Continue to summary" then "Update Token"');
  Logger.info('');
  Logger.info('For an account API token, find it in the Cloudflare dashboard under Manage account > Account API tokens.');
  Logger.info('');

  const promptResult: Cli_Commands_Deploy_VerifyPermissions_PromptResult = await prompts({
    type: 'confirm',
    name: 'ready',
    message: 'Done? Press enter to retry.',
    initial: true,
  });

  if (promptResult['ready'] !== true) {
    throw new Error('Deploy cancelled. Please update your API token permissions and try again.');
  }

  // Retry permission check.
  return verifyPermissions(token, zoneId, accountId, hasEmailContexts, interactive);
}

/**
 * CLI - Commands - Deploy - Prompt For API Token.
 *
 * Walks the user through creating a Cloudflare API token
 * and saves the validated result to the local env file.
 *
 * @returns {Cli_Commands_Deploy_PromptForApiToken_Returns}
 *
 * @since 2.0.0
 */
async function promptForApiToken(configDir: Cli_Commands_Deploy_PromptForApiToken_ConfigDir): Cli_Commands_Deploy_PromptForApiToken_Returns {
  Logger.info('');
  Logger.info('You need a Cloudflare API token to deploy and manage email routing.');
  Logger.info('');
  Logger.info('  1. Go to https://dash.cloudflare.com/profile/api-tokens');
  Logger.info('  2. Click "Create Token"');
  Logger.info('  3. Under "Custom token", click "Get started"');
  Logger.info('  4. Name the token (e.g. "Reverse Proxy for ntfy")');
  Logger.info('  5. Under Permissions, add the following (use "+ Add more" for each):');
  Logger.info('     - Account | Workers Scripts | Edit');
  Logger.info('     - Account | Workers KV Storage | Edit');
  Logger.info('     - Zone | Workers Routes | Edit (only with a base domain)');
  Logger.info('     - Zone | Email Routing Rules | Edit (only for email contexts)');
  Logger.info('  6. Under Account Resources, select your account');
  Logger.info('  7. Under Zone Resources, select Specific zone -> your base domain (skip this without a base domain)');
  Logger.info('  8. Click "Continue to summary" then "Create Token"');
  Logger.info('  9. Copy the generated token');
  Logger.info('');
  Logger.info('An account API token works too: in the Cloudflare dashboard, go to Manage account > Account API tokens.');
  Logger.info('');

  const promptResult: Cli_Commands_Deploy_PromptForApiToken_PromptResult = await prompts({
    type: 'password',
    name: 'apiToken',
    message: 'Paste your API token:',
    validate: (value) => value.trim().length > 0 || 'Token is required',
  });

  if (promptResult['apiToken'] === undefined) {
    throw new Error('API token is required to deploy.');
  }

  const token: Cli_Commands_Deploy_PromptForApiToken_Token = promptResult['apiToken'].trim();

  if (await CloudflareClient.verifyToken(token) === false) {
    throw new Error('API token is invalid. Please check the token and try again.');
  }

  saveEnvToken(token, configDir);

  Logger.info(`API token saved to "${resolve(configDir, '.env')}".`);

  return token;
}

/**
 * CLI - Commands - Deploy - Worker.
 *
 * Spawns the Wrangler deploy process with the generated configuration file, in the
 * folder that holds it, and aborts on non-zero exit codes.
 *
 * @param {Cli_Commands_Deploy_DeployWorker_WranglerTomlPath} wranglerTomlPath - Wrangler toml path.
 * @param {Cli_Commands_Deploy_DeployWorker_Token}            token            - Token.
 * @param {Cli_Commands_Deploy_DeployWorker_AccountId}        accountId        - Account id.
 *
 * @returns {Cli_Commands_Deploy_DeployWorker_Returns}
 *
 * @since 2.0.0
 */
function deployWorker(
  wranglerTomlPath: Cli_Commands_Deploy_DeployWorker_WranglerTomlPath,
  token: Cli_Commands_Deploy_DeployWorker_Token,
  accountId: Cli_Commands_Deploy_DeployWorker_AccountId,
): Cli_Commands_Deploy_DeployWorker_Returns {
  const wranglerCliPath: Cli_Commands_Deploy_DeployWorker_WranglerCliPath = getWranglerCliPath();
  const deployResult: Cli_Commands_Deploy_DeployWorker_DeployResult = spawnSync(process.execPath, [
    wranglerCliPath,
    'deploy',
    '--config',
    wranglerTomlPath,
  ], {
    // Wrangler loads .env and .env.local from its working folder, so it runs beside
    // wrangler.toml and never picks up a .env from the folder the user is in.
    cwd: dirname(wranglerTomlPath),
    encoding: 'utf-8',
    stdio: 'inherit',
    env: {
      ...process.env,
      [ENV_TOKEN_KEY]: token,
      [ENV_ACCOUNT_ID_KEY]: accountId,
    },
  });

  if (deployResult['status'] !== 0) {
    throw new Error('Worker deployment failed.');
  }

  return;
}

/**
 * CLI - Commands - Deploy - Resolve Account ID.
 *
 * Finds the account to deploy to without a zone: the only reachable one, else
 * CLOUDFLARE_ACCOUNT_ID from the .env beside config.json and then the shell, else
 * an interactive pick (undefined when cancelled). A non-interactive run stops.
 *
 * @param {Cli_Commands_Deploy_ResolveAccountId_Token}       token       - Token.
 * @param {Cli_Commands_Deploy_ResolveAccountId_ConfigDir}   configDir   - Config dir.
 * @param {Cli_Commands_Deploy_ResolveAccountId_Interactive} interactive - Interactive.
 *
 * @returns {Cli_Commands_Deploy_ResolveAccountId_Returns}
 *
 * @since 2.7.0
 */
async function resolveAccountId(token: Cli_Commands_Deploy_ResolveAccountId_Token, configDir: Cli_Commands_Deploy_ResolveAccountId_ConfigDir, interactive: Cli_Commands_Deploy_ResolveAccountId_Interactive): Cli_Commands_Deploy_ResolveAccountId_Returns {
  const accounts: Cli_Commands_Deploy_ResolveAccountId_Accounts = await CloudflareClient.listAccounts(token);

  if (accounts.length === 0) {
    throw new Error('This API token can\'t reach any Cloudflare account. Give it access to the account that should run the Worker at https://dash.cloudflare.com/profile/api-tokens, or under Manage account > Account API tokens for an account API token.');
  }

  const envFilePath: Cli_Commands_Deploy_ResolveAccountId_EnvFilePath = getEnvFilePath(configDir);
  const configuredId: Cli_Commands_Deploy_ResolveAccountId_ConfiguredId = readEnvValue(ENV_ACCOUNT_ID_KEY, configDir);

  // A configured account wins, even when the token reaches only one other account. Never echo a malformed value.
  if (configuredId !== undefined) {
    if (LIB_REGEX_CLOUDFLARE_ACCOUNT_ID.test(configuredId) === false) {
      throw new Error(`${ENV_ACCOUNT_ID_KEY} in "${envFilePath}" or the environment is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.`);
    }

    const configuredAccount: Cli_Commands_Deploy_ResolveAccountId_ConfiguredAccount = accounts.find((account) => account['id'].toLowerCase() === configuredId.toLowerCase());

    if (configuredAccount === undefined) {
      throw new Error(`${ENV_ACCOUNT_ID_KEY} ending in "${configuredId.slice(-4)}" is not an account this API token can reach. Check the account ID in "${envFilePath}" or the environment.`);
    }

    return configuredAccount['id'];
  }

  const onlyAccount: Cli_Commands_Deploy_ResolveAccountId_OnlyAccount = (accounts.length === 1) ? accounts[0] : undefined;

  if (onlyAccount !== undefined) {
    return onlyAccount['id'];
  }

  const accountList: Cli_Commands_Deploy_ResolveAccountId_AccountList = accounts.map((account) => `${stripControlCharacters(account['name'])} (${account['id']})`).join(', ');

  if (interactive === false) {
    throw new Error(`This API token can reach more than one Cloudflare account: ${accountList}. Add ${ENV_ACCOUNT_ID_KEY}=<account-id> to "${envFilePath}" to choose one.`);
  }

  const promptResult: Cli_Commands_Deploy_ResolveAccountId_PromptResult = await prompts({
    type: 'select',
    name: 'accountId',
    message: 'Which Cloudflare account should run this Worker?',
    choices: accounts.map((account) => ({
      title: `${stripControlCharacters(account['name'])} (${account['id']})`,
      value: account['id'],
    })),
  });

  if (promptResult['accountId'] === undefined) {
    return undefined;
  }

  Logger.info(`To skip this question next time, add ${ENV_ACCOUNT_ID_KEY}=${promptResult['accountId']} to "${envFilePath}".`);

  return promptResult['accountId'];
}

/**
 * CLI - Commands - Deploy - Get Workers Dev URL.
 *
 * Builds the Worker's workers.dev address from the account's subdomain, or
 * returns undefined when the account has not chosen a subdomain yet.
 *
 * @param {Cli_Commands_Deploy_GetWorkersDevUrl_Token}      token      - Token.
 * @param {Cli_Commands_Deploy_GetWorkersDevUrl_AccountId}  accountId  - Account id.
 * @param {Cli_Commands_Deploy_GetWorkersDevUrl_WorkerName} workerName - Worker name.
 *
 * @returns {Cli_Commands_Deploy_GetWorkersDevUrl_Returns}
 *
 * @since 2.7.0
 */
async function getWorkersDevUrl(token: Cli_Commands_Deploy_GetWorkersDevUrl_Token, accountId: Cli_Commands_Deploy_GetWorkersDevUrl_AccountId, workerName: Cli_Commands_Deploy_GetWorkersDevUrl_WorkerName): Cli_Commands_Deploy_GetWorkersDevUrl_Returns {
  const subdomain: Cli_Commands_Deploy_GetWorkersDevUrl_Subdomain = await CloudflareClient.getWorkersSubdomain(token, accountId);

  if (subdomain === undefined) {
    return undefined;
  }

  return `https://${workerName}.${subdomain}.workers.dev`;
}

/**
 * CLI - Commands - Deploy - Ensure Kv Namespace.
 *
 * Lists existing KV namespaces and creates the required
 * namespace if it does not already exist on the account.
 *
 * @param token      - Token.
 * @param accountId  - Account id.
 * @param workerName - Worker name.
 *
 * @returns {Cli_Commands_Deploy_EnsureKvNamespace_Returns}
 *
 * @since 2.0.0
 */
async function ensureKvNamespace(token: Cli_Commands_Deploy_EnsureKvNamespace_Token, accountId: Cli_Commands_Deploy_EnsureKvNamespace_AccountId, workerName: Cli_Commands_Deploy_EnsureKvNamespace_WorkerName): Cli_Commands_Deploy_EnsureKvNamespace_Returns {
  const allNamespaces: Cli_Commands_Deploy_EnsureKvNamespace_AllNamespaces = await CloudflareClient.listKvNamespaces(token, accountId);
  const kvTitle: Cli_Commands_Deploy_EnsureKvNamespace_KvTitle = `${workerName}-kv`;

  const existing: Cli_Commands_Deploy_EnsureKvNamespace_Existing = allNamespaces.find((ns) => ns['title'] === kvTitle);

  if (existing !== undefined) {
    return existing['id'];
  }

  return CloudflareClient.createKvNamespace(token, accountId, kvTitle);
}

/**
 * CLI - Commands - Deploy - Get Zone Info.
 *
 * Walks progressively shorter domain segments to find the
 * matching Cloudflare zone and returns its ID and account ID.
 *
 * @returns {Cli_Commands_Deploy_GetZoneInfo_Returns}
 *
 * @since 2.0.0
 */
async function getZoneInfo(token: Cli_Commands_Deploy_GetZoneInfo_Token, baseDomain: Cli_Commands_Deploy_GetZoneInfo_BaseDomain): Cli_Commands_Deploy_GetZoneInfo_Returns {
  /*
   * Try progressively shorter domain segments to find the zone.
   * e.g., "ntfy.example.co.uk" -> try "ntfy.example.co.uk", then "example.co.uk", then "co.uk".
   */
  const parts: Cli_Commands_Deploy_GetZoneInfo_Parts = baseDomain.split('.');
  const candidates: Cli_Commands_Deploy_GetZoneInfo_Candidates = parts.slice(0, parts.length - 1).map((_unused, i) => parts.slice(i).join('.'));

  for (const candidate of candidates) {
    const zone: Cli_Commands_Deploy_GetZoneInfo_Zone = await CloudflareClient.findZone(token, candidate);

    if (zone !== undefined) {
      return zone;
    }
  }

  throw new Error(`Failed to find Cloudflare zone for "${baseDomain}". Is the domain added to your Cloudflare account?`);
}

/**
 * CLI - Commands - Deploy - Load Env Token.
 *
 * Reads the Cloudflare API token from the .env beside config.json, stripping
 * surrounding quotes, then falls back to the shell environment. Delegates to
 * readEnvValue, which also reminds about a token left in the shared .env.
 *
 * @returns {Cli_Commands_Deploy_LoadEnvToken_Returns}
 *
 * @since 2.0.0
 */
function loadEnvToken(configDir: Cli_Commands_Deploy_LoadEnvToken_ConfigDir): Cli_Commands_Deploy_LoadEnvToken_Returns {
  return readEnvValue(ENV_TOKEN_KEY, configDir);
}

/**
 * CLI - Commands - Deploy - Save Env Token.
 *
 * Writes or updates the Cloudflare API token in the active worker folder's
 * env file with 0600 permissions so subsequent deploys reuse it automatically.
 *
 * @param {Cli_Commands_Deploy_SaveEnvToken_Token}     token     - Token.
 * @param {Cli_Commands_Deploy_SaveEnvToken_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_Deploy_SaveEnvToken_Returns}
 *
 * @since 2.0.0
 */
function saveEnvToken(token: Cli_Commands_Deploy_SaveEnvToken_Token, configDir: Cli_Commands_Deploy_SaveEnvToken_ConfigDir): Cli_Commands_Deploy_SaveEnvToken_Returns {
  writeEnvValue(ENV_TOKEN_KEY, token, configDir);

  return;
}

/**
 * CLI - Commands - Deploy - Setup Email Routing.
 *
 * Synchronizes email routing rules with the configured contexts
 * by creating missing rules and removing stale ones.
 *
 * @returns {Cli_Commands_Deploy_SetupEmailRouting_Returns}
 *
 * @since 2.0.0
 */
async function setupEmailRouting(configPath: Cli_Commands_Deploy_SetupEmailRouting_ConfigPath, token: Cli_Commands_Deploy_SetupEmailRouting_Token, zoneInfo: Cli_Commands_Deploy_SetupEmailRouting_ZoneInfo, baseDomain: Cli_Commands_Deploy_SetupEmailRouting_BaseDomain): Cli_Commands_Deploy_SetupEmailRouting_Returns {
  const contexts: Cli_Commands_Deploy_SetupEmailRouting_Contexts = listContexts(configPath);

  const emailContexts: Cli_Commands_Deploy_SetupEmailRouting_EmailContexts = contexts.filter((context) => context['type'] === 'email');

  if (emailContexts.length === 0) {
    return;
  }

  Logger.info('Setting up email routing...');

  const settings: Cli_Commands_Deploy_SetupEmailRouting_Settings = getSettings(configPath);

  const workerName: Cli_Commands_Deploy_SetupEmailRouting_WorkerName = settings['worker_name'];

  const zoneId: Cli_Commands_Deploy_SetupEmailRouting_ZoneId = zoneInfo['zoneId'];

  const existingRules: Cli_Commands_Deploy_SetupEmailRouting_ExistingRules = await CloudflareClient.listEmailRoutingRules(token, zoneId);

  const workerRules: Cli_Commands_Deploy_SetupEmailRouting_WorkerRules = existingRules.filter((rule) => rule['workerNames'].includes(workerName));

  const desiredEmails: Cli_Commands_Deploy_SetupEmailRouting_DesiredEmails = new Set(emailContexts.map((context) => `${context['id']}@${baseDomain}`));

  let created: Cli_Commands_Deploy_SetupEmailRouting_Created = 0;
  let kept: Cli_Commands_Deploy_SetupEmailRouting_Kept = 0;
  let removed: Cli_Commands_Deploy_SetupEmailRouting_Removed = 0;

  // Create missing rules.
  for (const context of emailContexts) {
    const email: Cli_Commands_Deploy_SetupEmailRouting_Email = `${context['id']}@${baseDomain}`;

    const ruleExists: Cli_Commands_Deploy_SetupEmailRouting_RuleExists = workerRules.some((rule) => rule['toAddresses'].includes(email));

    if (ruleExists === true) {
      kept += 1;
    } else {
      await CloudflareClient.createEmailRoutingRule(token, zoneId, email, `${workerName}: ${context['id']}`, workerName);

      created += 1;
    }
  }

  // Remove stale rules.
  for (const rule of workerRules) {
    const ruleEmail: Cli_Commands_Deploy_SetupEmailRouting_RuleEmail = rule['toAddresses'][0];

    if (ruleEmail !== undefined && desiredEmails.has(ruleEmail) === false) {
      await CloudflareClient.deleteEmailRoutingRule(token, zoneId, rule['id']);

      removed += 1;
    }
  }

  Logger.info(`Email routing: ${String(created)} created, ${String(kept)} kept, ${String(removed)} removed.`);

  return;
}

/**
 * CLI - Commands - Deploy - Check Readiness.
 *
 * Confirms each HTTP context's custom domain is attached to the Worker and
 * resolves on public DNS, and that email contexts' domain uses Email Routing.
 * Each DNS check is skipped with a warning when public DNS can't be reached.
 *
 * @param {Cli_Commands_Deploy_CheckReadiness_Token}    token    - Token.
 * @param {Cli_Commands_Deploy_CheckReadiness_ZoneInfo} zoneInfo - Zone info.
 * @param {Cli_Commands_Deploy_CheckReadiness_Settings} settings - Settings.
 * @param {Cli_Commands_Deploy_CheckReadiness_Contexts} contexts - Contexts.
 *
 * @returns {Cli_Commands_Deploy_CheckReadiness_Returns}
 *
 * @since 2.5.0
 */
async function checkReadiness(token: Cli_Commands_Deploy_CheckReadiness_Token, zoneInfo: Cli_Commands_Deploy_CheckReadiness_ZoneInfo, settings: Cli_Commands_Deploy_CheckReadiness_Settings, contexts: Cli_Commands_Deploy_CheckReadiness_Contexts): Cli_Commands_Deploy_CheckReadiness_Returns {
  const baseDomain: Cli_Commands_Deploy_CheckReadiness_BaseDomain = settings['base_domain'];

  if (hasCustomDomain(baseDomain) === false) {
    return;
  }

  const hostnames: Cli_Commands_Deploy_CheckReadiness_Hostnames = contexts.filter((context) => context['type'] === 'http').map((context) => `${context['id']}.${baseDomain}`);
  const hasEmailContexts: Cli_Commands_Deploy_CheckReadiness_HasEmailContexts = contexts.some((context) => context['type'] === 'email');

  if (hostnames.length > 0) {
    Logger.info('Checking custom domains...');

    try {
      const domains: Cli_Commands_Deploy_CheckReadiness_Domains = await CloudflareClient.listWorkerDomains(token, zoneInfo['accountId'], zoneInfo['zoneId']);
      const attachedHostnames: Cli_Commands_Deploy_CheckReadiness_AttachedHostnames = hostnames.filter((hostname) => domains.some((domain) => domain['hostname'] === hostname && domain['workerName'] === settings['worker_name']));
      const unattachedHostnames: Cli_Commands_Deploy_CheckReadiness_UnattachedHostnames = hostnames.filter((hostname) => attachedHostnames.includes(hostname) === false);

      for (const unattachedHostname of unattachedHostnames) {
        Logger.warn(`"${unattachedHostname}" is not attached to the "${settings['worker_name']}" Worker. Check Workers & Pages > ${settings['worker_name']} > Settings > Domains & Routes in the Cloudflare dashboard.`);
      }

      const pendingRecords: Cli_Commands_Deploy_CheckReadiness_PendingRecords = await PublicDnsAdapter.findPendingRecords(attachedHostnames.map((attachedHostname) => ({
        type: 'A',
        name: attachedHostname,
        content: undefined,
      })));

      if (pendingRecords.length > 0) {
        Logger.warn(`These custom domains don't resolve on public DNS yet: ${pendingRecords.join(', ')}. Their contexts start receiving once they do; deploy again later to check.`);
      } else if (unattachedHostnames.length === 0) {
        Logger.info('Custom domains are attached to the Worker and resolve publicly.');
      }
    } catch (error) {
      if (error instanceof PublicDnsUnreachableError) {
        Logger.warn(`${error['message']}, so the custom domain check was skipped.`);
      } else {
        const errorMessage: Cli_Commands_Deploy_CheckReadiness_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

        Logger.warn(`Could not read the Worker's custom domains from Cloudflare, so whether they are ready is unknown. (${errorMessage})`);
      }
    }
  }

  if (hasEmailContexts === true) {
    Logger.info('Checking email routing...');

    try {
      const mxHosts: Cli_Commands_Deploy_CheckReadiness_MxHosts = await PublicDnsAdapter.lookup(baseDomain, 'MX');

      if (mxHosts.some((mxHost) => CloudflareClient.isEmailRoutingMxHost(mxHost.split(' ').at(-1) ?? '') === true) === true) {
        Logger.info(`"${baseDomain}" receives mail through Cloudflare Email Routing.`);
      } else {
        Logger.warn(`"${baseDomain}" has no MX records pointing at Cloudflare Email Routing on public DNS, so email contexts won't receive mail. Turn on Email Routing for it in the Cloudflare dashboard.`);
      }
    } catch (error) {
      if (error instanceof PublicDnsUnreachableError) {
        Logger.warn(`${error['message']}, so the email routing check was skipped.`);
      } else {
        throw error;
      }
    }
  }

  return;
}

/**
 * CLI - Commands - Deploy - Print Context Summary.
 *
 * Logs a formatted overview of all configured contexts with their URLs or email
 * addresses for quick reference. On workers.dev, the URLs use the address deploy
 * read from Cloudflare, or a placeholder when it couldn't.
 *
 * @returns {Cli_Commands_Deploy_PrintContextSummary_Returns}
 *
 * @since 2.0.0
 */
function printContextSummary(configPath: Cli_Commands_Deploy_PrintContextSummary_ConfigPath, workersDevUrl: Cli_Commands_Deploy_PrintContextSummary_WorkersDevUrl): Cli_Commands_Deploy_PrintContextSummary_Returns {
  const contexts: Cli_Commands_Deploy_PrintContextSummary_Contexts = listContexts(configPath);

  const settings: Cli_Commands_Deploy_PrintContextSummary_Settings = getSettings(configPath);

  if (contexts.length === 0) {
    return;
  }

  process.stdout.write('\n');
  process.stdout.write(`${chalk.bold('Context reference:')}\n`);
  process.stdout.write('\n');

  for (const context of contexts) {
    process.stdout.write(`  ${chalk.cyan(context['name'])}\n`);

    if (context['type'] === 'http') {
      const contextUrl: Cli_Commands_Deploy_PrintContextSummary_ContextUrl = buildContextUrl(settings, context['id'], context['secret_path'], workersDevUrl);

      process.stdout.write(`    URL:   ${chalk.green(contextUrl)}\n`);

      if (context['token'] !== undefined) {
        process.stdout.write(`    Token: ${chalk.gray(context['token'])}\n`);
      }
    } else {
      process.stdout.write(`    Email: ${chalk.green(`${context['id']}@${settings['base_domain'] ?? ''}`)}\n`);

      if (context['allowed_from'] !== undefined) {
        const allowedFromText: Cli_Commands_Deploy_PrintContextSummary_AllowedFromText = formatAllowedFrom(context['allowed_from']);

        process.stdout.write(`    Allow: ${chalk.gray(allowedFromText)}\n`);
      }
    }

    process.stdout.write('\n');
  }

  return;
}

export {
  checkReadiness,
  deploy,
  getWorkersDevUrl,
  loadEnvToken,
  resolveAccountId,
  saveEnvToken,
};
