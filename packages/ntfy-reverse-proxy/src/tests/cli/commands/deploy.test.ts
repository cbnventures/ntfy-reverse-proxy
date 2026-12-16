import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { Logger } from '@cbnventures/nova/toolkit';
import prompts from 'prompts';
import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';

import { loadEnvForConfig } from '../../../cli/commands/config-io.js';
import {
  checkReadiness,
  deploy,
  getWorkersDevUrl,
  loadEnvToken,
  resolveAccountId,
  saveEnvToken,
} from '../../../cli/commands/deploy.js';
import { Runner as CloudflareClient } from '../../../lib/cloudflare.js';
import { APP_NAME } from '../../../lib/item.js';
import { Runner as PublicDnsUnreachableError } from '../../../lib/public-dns-unreachable-error.js';
import { Runner as PublicDnsAdapter } from '../../../lib/public-dns.js';

import type {
  Tests_Cli_Commands_Deploy_CheckReadiness_ConfirmsCustomDomainsAndEmailRouting_InfoSpy,
  Tests_Cli_Commands_Deploy_CheckReadiness_ConfirmsCustomDomainsAndEmailRouting_PendingSpy,
  Tests_Cli_Commands_Deploy_CheckReadiness_SkipsTheDnsChecksWhenPublicDnsCannotBeReached_WarnSpy,
  Tests_Cli_Commands_Deploy_CheckReadiness_WarnsAboutPendingDomainsAndMissingEmailRouting_WarnSpy,
  Tests_Cli_Commands_Deploy_Contexts,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_ChildProcessModule,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_ConfigHome,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalAppData,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalCwd,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalToken,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalXdg,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_RootDir,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnArgs,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnOptions,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnSyncMock,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_TempRoot,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkDir,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerAConfigPath,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerADir,
  Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerBDir,
  Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_OriginalCwd,
  Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_OriginalToken,
  Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_TempRoot,
  Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_WorkDir,
  Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_WorkerDir,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ChildProcessModule,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ConfigHome,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_InfoSpy,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ListAccountsSpy,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalAppData,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalCwd,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalToken,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalXdg,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_RootDir,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnOptions,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnSyncMock,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SubdomainSpy,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_TempRoot,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkDir,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerAConfigPath,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerADir,
  Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerBDir,
  Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_EnvPath,
  Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_InodeBefore,
  Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_StatsAfter,
  Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_TempRoot,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_ConfigHome,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_FileModeOctal,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalAppData,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalCwd,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalToken,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalXdg,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_RootDir,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_StderrSpy,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_TempRoot,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkDir,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkerDir,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkerEnvPath,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesATokenWithReplacementPatternsLiterally_EnvPath,
  Tests_Cli_Commands_Deploy_EnvHandling_SavesATokenWithReplacementPatternsLiterally_TempRoot,
  Tests_Cli_Commands_Deploy_NodeChildProcess_SpawnSync,
  Tests_Cli_Commands_Deploy_RestoreEnv_Key,
  Tests_Cli_Commands_Deploy_RestoreEnv_Returns,
  Tests_Cli_Commands_Deploy_RestoreEnv_Value,
  Tests_Cli_Commands_Deploy_Settings,
  Tests_Cli_Commands_Deploy_TwoAccounts,
  Tests_Cli_Commands_Deploy_WorkersDev_AsksWhichAccountToUseWhenSeveralAreReachable_AccountId,
  Tests_Cli_Commands_Deploy_WorkersDev_AsksWhichAccountToUseWhenSeveralAreReachable_CancelledAccountId,
  Tests_Cli_Commands_Deploy_WorkersDev_BuildsTheWorkersDevUrlFromTheAccountSubdomain_RegisteredUrl,
  Tests_Cli_Commands_Deploy_WorkersDev_BuildsTheWorkersDevUrlFromTheAccountSubdomain_UnregisteredUrl,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_ChildProcessModule,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_ConfigPath,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_DomainsSpy,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_FindZoneSpy,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_InfoSpy,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_Output,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_PermissionsSpy,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_SpawnOptions,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_SpawnSyncMock,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_StdoutSpy,
  Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_Toml,
  Tests_Cli_Commands_Deploy_WorkersDev_ExplainsHowToChooseAnAccountWithoutAPrompt_NoneError,
  Tests_Cli_Commands_Deploy_WorkersDev_ExplainsHowToChooseAnAccountWithoutAPrompt_SeveralError,
  Tests_Cli_Commands_Deploy_WorkersDev_OriginalAccountId,
  Tests_Cli_Commands_Deploy_WorkersDev_OriginalAppData,
  Tests_Cli_Commands_Deploy_WorkersDev_OriginalToken,
  Tests_Cli_Commands_Deploy_WorkersDev_OriginalXdg,
  Tests_Cli_Commands_Deploy_WorkersDev_PointsToAccountApiTokensWhenPermissionsAreMissing_ConfigPath,
  Tests_Cli_Commands_Deploy_WorkersDev_PrefersTheConfiguredAccountFromTheWorkerEnvFileThenTheShell_FileAccountId,
  Tests_Cli_Commands_Deploy_WorkersDev_PrefersTheConfiguredAccountFromTheWorkerEnvFileThenTheShell_ShellAccountId,
  Tests_Cli_Commands_Deploy_WorkersDev_RejectsAConfiguredAccountEvenWhenOnlyOneOtherAccountIsReachable_MalformedError,
  Tests_Cli_Commands_Deploy_WorkersDev_RejectsAConfiguredAccountEvenWhenOnlyOneOtherAccountIsReachable_UnreachableError,
  Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_ChildProcessModule,
  Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_ConfigPath,
  Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_KvSpy,
  Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_SpawnSyncMock,
  Tests_Cli_Commands_Deploy_WorkersDev_TempRoot,
  Tests_Cli_Commands_Deploy_WorkersDev_UsesTheOnlyAccountTheTokenCanReach_AccountId,
  Tests_Cli_Commands_Deploy_WorkersDev_WorkerDir,
  Tests_Cli_Commands_Deploy_WorkersDevConfig,
  Tests_Cli_Commands_Deploy_ZoneInfo,
} from '../../../types/tests/cli/commands/deploy.test.d.ts';

vi.mock('node:child_process', () => {
  const spawnSync: Tests_Cli_Commands_Deploy_NodeChildProcess_SpawnSync = vi.fn().mockReturnValue({ status: 0 });

  return {
    spawnSync,
  };
});

/**
 * Tests - CLI - Commands - Deploy - Zone Info.
 *
 * @since 2.5.0
 */
const zoneInfo: Tests_Cli_Commands_Deploy_ZoneInfo = {
  zoneId: 'zone-id',
  accountId: 'account-id',
  zoneName: 'example.com',
};

/**
 * Tests - CLI - Commands - Deploy - Settings.
 *
 * @since 2.5.0
 */
const settings: Tests_Cli_Commands_Deploy_Settings = {
  worker_name: 'ntfy',
  base_domain: 'example.com',
  show_response_output: false,
};

/**
 * Tests - CLI - Commands - Deploy - Contexts.
 *
 * @since 2.5.0
 */
const contexts: Tests_Cli_Commands_Deploy_Contexts = [
  {
    type: 'http',
    name: 'Alerts',
    id: 'alerts',
    interpreter: 'plain-text',
    topic: 'alerts',
    mode: 'send-once',
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
  },
  {
    type: 'email',
    name: 'Mail',
    id: 'mail',
    interpreter: 'plain-text',
    topic: 'mail',
    mode: 'send-once',
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
  },
];

/**
 * Tests - CLI - Commands - Deploy - Two Accounts.
 *
 * @since 2.7.0
 */
const twoAccounts: Tests_Cli_Commands_Deploy_TwoAccounts = [
  {
    id: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    name: 'Team A',
  },
  {
    id: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
    name: 'Team B',
  },
];

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Config.
 *
 * @since 2.7.0
 */
const workersDevConfig: Tests_Cli_Commands_Deploy_WorkersDevConfig = {
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.example.com',
    token: 'tk_test123',
  }],
  contexts: [{
    type: 'http',
    name: 'Alerts',
    id: 'alerts',
    interpreter: 'plain-text',
    topic: 'alerts',
    mode: 'send-once',
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
  }],
  settings: {
    worker_name: 'worker-a',
    show_response_output: false,
  },
};

afterEach(() => {
  vi.restoreAllMocks();

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Check Readiness.
 *
 * @since 2.5.0
 */
describe('checkReadiness', () => {
  it('confirms custom domains and email routing', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({
      success: true,
      errors: [],
      result: [{
        hostname: 'alerts.example.com',
        service: 'ntfy',
      }],
    })));

    vi.spyOn(PublicDnsAdapter, 'lookup').mockResolvedValue(['13 route1.mx.cloudflare.net.']);

    const pendingSpy: Tests_Cli_Commands_Deploy_CheckReadiness_ConfirmsCustomDomainsAndEmailRouting_PendingSpy = vi.spyOn(PublicDnsAdapter, 'findPendingRecords').mockResolvedValue([]);
    const infoSpy: Tests_Cli_Commands_Deploy_CheckReadiness_ConfirmsCustomDomainsAndEmailRouting_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    await checkReadiness('token', zoneInfo, settings, contexts);

    expect(pendingSpy).toHaveBeenCalledWith([{
      type: 'A',
      name: 'alerts.example.com',
      content: undefined,
    }]);

    expect(infoSpy).toHaveBeenCalledWith('Custom domains are attached to the Worker and resolve publicly.');

    expect(infoSpy).toHaveBeenCalledWith('"example.com" receives mail through Cloudflare Email Routing.');

    return;
  });

  it('warns about pending domains and missing email routing', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({
      success: true,
      errors: [],
      result: [],
    })));

    vi.spyOn(PublicDnsAdapter, 'lookup').mockResolvedValue(['10 mx.example.net.']);

    vi.spyOn(PublicDnsAdapter, 'findPendingRecords').mockResolvedValue([]);

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    const warnSpy: Tests_Cli_Commands_Deploy_CheckReadiness_WarnsAboutPendingDomainsAndMissingEmailRouting_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    await checkReadiness('token', zoneInfo, settings, contexts);

    expect(warnSpy).toHaveBeenCalledWith('"alerts.example.com" is not attached to the "ntfy" Worker. Check Workers & Pages > ntfy > Settings > Domains & Routes in the Cloudflare dashboard.');

    expect(warnSpy).toHaveBeenCalledWith('"example.com" has no MX records pointing at Cloudflare Email Routing on public DNS, so email contexts won\'t receive mail. Turn on Email Routing for it in the Cloudflare dashboard.');

    return;
  });

  it('skips the dns checks when public dns cannot be reached', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({
      success: true,
      errors: [],
      result: [{
        hostname: 'alerts.example.com',
        service: 'ntfy',
      }],
    })));

    vi.spyOn(PublicDnsAdapter, 'lookup').mockRejectedValue(new PublicDnsUnreachableError('cloudflare-dns.com'));

    vi.spyOn(PublicDnsAdapter, 'findPendingRecords').mockRejectedValue(new PublicDnsUnreachableError('cloudflare-dns.com'));

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    const warnSpy: Tests_Cli_Commands_Deploy_CheckReadiness_SkipsTheDnsChecksWhenPublicDnsCannotBeReached_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    await checkReadiness('token', zoneInfo, settings, contexts);

    expect(warnSpy).toHaveBeenCalledWith('Couldn\'t reach public DNS (cloudflare-dns.com), so the custom domain check was skipped.');

    expect(warnSpy).toHaveBeenCalledWith('Couldn\'t reach public DNS (cloudflare-dns.com), so the email routing check was skipped.');

    expect(warnSpy).toHaveBeenCalledTimes(2);

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Env Handling.
 *
 * @since 2.7.0
 */
describe('envHandling', () => {
  it('saves and reads per folder env', () => {
    const originalCwd: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalCwd = process.cwd();
    const originalXdg: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalXdg = process.env['XDG_CONFIG_HOME'];
    const originalAppData: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalAppData = process.env['APPDATA'];
    const originalToken: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_OriginalToken = process.env['CLOUDFLARE_API_TOKEN'];
    const tempRoot: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_TempRoot = mkdtempSync(join(tmpdir(), 'nrp-deploy-env-test-'));
    const configHome: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_ConfigHome = join(tempRoot, 'xdg-config');
    const workDir: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkDir = join(tempRoot, 'work');
    const rootDir: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_RootDir = join(configHome, APP_NAME);
    const workerDir: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkerDir = join(rootDir, 'prod');

    mkdirSync(workDir, { recursive: true });
    mkdirSync(workerDir, { recursive: true });

    try {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
      Reflect.set(process.env, 'APPDATA', configHome);

      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

      process.chdir(workDir);

      writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=shared-root-token\n', 'utf-8');

      const stderrSpy: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_StderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

      expect(loadEnvToken(workerDir)).toBeUndefined();

      expect(stderrSpy).toHaveBeenCalledWith(`CLOUDFLARE_API_TOKEN is in "${join(rootDir, '.env')}", which isn't read for this Worker anymore. Move it into "${join(workerDir, '.env')}".\n`);

      stderrSpy.mockRestore();

      Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', 'shell-token');

      expect(loadEnvToken(workerDir)).toBe('shell-token');

      saveEnvToken('worker-specific-token', workerDir);

      const workerEnvPath: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_WorkerEnvPath = join(workerDir, '.env');

      expect(existsSync(workerEnvPath)).toBe(true);

      expect(readFileSync(workerEnvPath, 'utf-8')).toContain('CLOUDFLARE_API_TOKEN=worker-specific-token');

      if (process.platform !== 'win32') {
        const fileModeOctal: Tests_Cli_Commands_Deploy_EnvHandling_SavesAndReadsPerFolderEnv_FileModeOctal = statSync(workerEnvPath)['mode'].toString(8).slice(-3);

        expect(fileModeOctal).toBe('600');
      }

      expect(loadEnvToken(workerDir)).toBe('worker-specific-token');

      expect(readFileSync(join(rootDir, '.env'), 'utf-8')).toContain('CLOUDFLARE_API_TOKEN=shared-root-token');
    } finally {
      process.chdir(originalCwd);

      if (originalXdg === undefined) {
        Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
      } else {
        Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdg);
      }

      if (originalAppData === undefined) {
        Reflect.deleteProperty(process.env, 'APPDATA');
      } else {
        Reflect.set(process.env, 'APPDATA', originalAppData);
      }

      if (originalToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', originalToken);
      }

      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('ignores cwd and project root env files for a worker', async () => {
    const originalCwd: Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_OriginalCwd = process.cwd();
    const originalToken: Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_OriginalToken = process.env['CLOUDFLARE_API_TOKEN'];
    const tempRoot: Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_TempRoot = mkdtempSync(join(tmpdir(), 'nrp-deploy-sibling-test-'));
    const workDir: Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_WorkDir = join(tempRoot, 'project', 'work');
    const workerDir: Tests_Cli_Commands_Deploy_EnvHandling_IgnoresCwdAndProjectRootEnvFilesForAWorker_WorkerDir = join(tempRoot, 'worker');

    mkdirSync(workDir, { recursive: true });
    mkdirSync(workerDir, { recursive: true });

    try {
      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

      writeFileSync(join(tempRoot, 'project', 'package.json'), '{"name":"nrp-test-project","private":true,"workspaces":["work"]}\n', 'utf-8');
      writeFileSync(join(tempRoot, 'project', '.env'), 'CLOUDFLARE_API_TOKEN=project-root-token\n', 'utf-8');
      writeFileSync(join(workDir, '.env'), 'CLOUDFLARE_API_TOKEN=cwd-token\n', 'utf-8');
      writeFileSync(join(workerDir, 'config.json'), '{}\n', 'utf-8');

      process.chdir(workDir);

      expect(loadEnvToken(workerDir)).toBeUndefined();

      await expect(deploy(join(workerDir, 'config.json'))).rejects.toThrow(join(workerDir, '.env'));

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();
    } finally {
      process.chdir(originalCwd);

      if (originalToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', originalToken);
      }

      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('replaces the env file atomically when saving the token', () => {
    const tempRoot: Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_TempRoot = mkdtempSync(join(tmpdir(), 'nrp-deploy-atomic-test-'));
    const envPath: Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_EnvPath = join(tempRoot, '.env');

    try {
      writeFileSync(envPath, [
        'OTHER_VAR=hello',
        'CLOUDFLARE_API_TOKEN=old-token',
        '',
      ].join('\n'), 'utf-8');
      chmodSync(envPath, parseInt('644', 8));

      const inodeBefore: Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_InodeBefore = statSync(envPath)['ino'];

      saveEnvToken('new-token', tempRoot);

      const statsAfter: Tests_Cli_Commands_Deploy_EnvHandling_ReplacesTheEnvFileAtomicallyWhenSavingTheToken_StatsAfter = statSync(envPath);

      expect(statsAfter['ino']).not.toBe(inodeBefore);

      if (process.platform !== 'win32') {
        expect(statsAfter['mode'].toString(8).slice(-3)).toBe('600');
      }

      expect(readFileSync(envPath, 'utf-8')).toBe([
        'OTHER_VAR=hello',
        'CLOUDFLARE_API_TOKEN=new-token',
        '',
      ].join('\n'));

      expect(readdirSync(tempRoot)).toEqual(['.env']);
    } finally {
      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('saves a token with replacement patterns literally', () => {
    const tempRoot: Tests_Cli_Commands_Deploy_EnvHandling_SavesATokenWithReplacementPatternsLiterally_TempRoot = mkdtempSync(join(tmpdir(), 'nrp-deploy-dollar-test-'));
    const envPath: Tests_Cli_Commands_Deploy_EnvHandling_SavesATokenWithReplacementPatternsLiterally_EnvPath = join(tempRoot, '.env');

    try {
      writeFileSync(envPath, [
        'OTHER_VAR=hello',
        'CLOUDFLARE_API_TOKEN=old-token',
        '',
      ].join('\n'), 'utf-8');

      saveEnvToken('a$&b$1c$$d', tempRoot);

      expect(readFileSync(envPath, 'utf-8')).toBe([
        'OTHER_VAR=hello',
        'CLOUDFLARE_API_TOKEN=a$&b$1c$$d',
        '',
      ].join('\n'));
    } finally {
      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('does not leak worker token across switches', async () => {
    const originalCwd: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalCwd = process.cwd();
    const originalXdg: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalXdg = process.env['XDG_CONFIG_HOME'];
    const originalAppData: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalAppData = process.env['APPDATA'];
    const originalToken: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_OriginalToken = process.env['CLOUDFLARE_API_TOKEN'];
    const tempRoot: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_TempRoot = mkdtempSync(join(tmpdir(), 'nrp-deploy-bleed-test-'));
    const configHome: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_ConfigHome = join(tempRoot, 'xdg-config');
    const workDir: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkDir = join(tempRoot, 'work');
    const rootDir: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_RootDir = join(configHome, APP_NAME);
    const workerADir: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerADir = join(rootDir, 'worker-a');
    const workerBDir: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerBDir = join(rootDir, 'worker-b');
    const workerAConfigPath: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_WorkerAConfigPath = join(workerADir, 'config.json');

    mkdirSync(workDir, { recursive: true });
    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });

    try {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
      Reflect.set(process.env, 'APPDATA', configHome);

      Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', 'shell-token');

      process.chdir(workDir);

      writeFileSync(join(workerADir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');
      writeFileSync(workerAConfigPath, JSON.stringify({
        servers: [{
          name: 'alpha',
          server: 'https://ntfy.example.com',
          token: 'tk_test123',
        }],
        contexts: [{
          type: 'http',
          name: 'Alerts',
          id: 'alerts',
          interpreter: 'plain-text',
          topic: 'alerts',
          mode: 'send-once',
          show_visitor_info: false,
          primary_server: 'alpha',
          servers: ['alpha'],
        }],
        settings: {
          worker_name: 'worker-a',
          base_domain: 'example.com',
          show_response_output: false,
        },
      }), 'utf-8');

      vi.spyOn(CloudflareClient, 'verifyToken').mockResolvedValue(true);

      vi.spyOn(CloudflareClient, 'findZone').mockResolvedValue(zoneInfo);

      vi.spyOn(CloudflareClient, 'findMissingPermissions').mockResolvedValue([]);

      vi.spyOn(CloudflareClient, 'listKvNamespaces').mockResolvedValue([{
        id: 'kv-1',
        title: 'worker-a-kv',
      }]);

      vi.spyOn(CloudflareClient, 'listWorkerDomains').mockResolvedValue([{
        hostname: 'alerts.example.com',
        workerName: 'worker-a',
      }]);

      vi.spyOn(PublicDnsAdapter, 'findPendingRecords').mockResolvedValue([]);

      vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

      vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

      const childProcessModule: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_ChildProcessModule = await import('node:child_process');
      const spawnSyncMock: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnSyncMock = childProcessModule['spawnSync'] as Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnSyncMock;

      spawnSyncMock.mockClear();

      await deploy(workerAConfigPath, false);

      expect(spawnSyncMock).toHaveBeenCalledTimes(1);

      const spawnOptions: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnOptions = spawnSyncMock.mock.calls[0]![2] as Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnOptions;

      expect(spawnOptions['env']).toEqual(expect.objectContaining({ CLOUDFLARE_API_TOKEN: 'worker-a-token' }));

      // Wrangler reads .env and .env.local from its working folder, so it must run beside wrangler.toml, not in the user's folder.
      const spawnArgs: Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnArgs = spawnSyncMock.mock.calls[0]![1] as Tests_Cli_Commands_Deploy_EnvHandling_DoesNotLeakWorkerTokenAcrossSwitches_SpawnArgs;

      expect(spawnOptions['cwd']).toBe(dirname(spawnArgs[spawnArgs.indexOf('--config') + 1] ?? ''));

      expect(spawnOptions['cwd']).not.toBe(workDir);

      // The worker token goes only to Wrangler; the shell token stays untouched.
      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('shell-token');

      // Switch to Worker B (no .env file); Worker A's token must not bleed.
      loadEnvForConfig(workerBDir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('shell-token');

      expect(loadEnvToken(workerBDir)).toBe('shell-token');
    } finally {
      process.chdir(originalCwd);

      if (originalXdg === undefined) {
        Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
      } else {
        Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdg);
      }

      if (originalAppData === undefined) {
        Reflect.deleteProperty(process.env, 'APPDATA');
      } else {
        Reflect.set(process.env, 'APPDATA', originalAppData);
      }

      if (originalToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', originalToken);
      }

      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps prompted token out of process env', async () => {
    const originalCwd: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalCwd = process.cwd();
    const originalXdg: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalXdg = process.env['XDG_CONFIG_HOME'];
    const originalAppData: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalAppData = process.env['APPDATA'];
    const originalToken: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_OriginalToken = process.env['CLOUDFLARE_API_TOKEN'];
    const tempRoot: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_TempRoot = mkdtempSync(join(tmpdir(), 'nrp-deploy-prompt-test-'));
    const configHome: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ConfigHome = join(tempRoot, 'xdg-config');
    const workDir: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkDir = join(tempRoot, 'work');
    const rootDir: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_RootDir = join(configHome, APP_NAME);
    const workerADir: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerADir = join(rootDir, 'worker-a');
    const workerBDir: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerBDir = join(rootDir, 'worker-b');
    const workerAConfigPath: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_WorkerAConfigPath = join(workerADir, 'config.json');

    mkdirSync(workDir, { recursive: true });
    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });

    try {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
      Reflect.set(process.env, 'APPDATA', configHome);

      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

      process.chdir(workDir);

      writeFileSync(workerAConfigPath, JSON.stringify({
        servers: [{
          name: 'alpha',
          server: 'https://ntfy.example.com',
          token: 'tk_test123',
        }],
        contexts: [{
          type: 'http',
          name: 'Alerts',
          id: 'alerts',
          interpreter: 'plain-text',
          topic: 'alerts',
          mode: 'send-once',
          show_visitor_info: false,
          primary_server: 'alpha',
          servers: ['alpha'],
        }],
        settings: {
          worker_name: 'worker-a',
          base_domain: 'example.com',
          show_response_output: false,
        },
      }), 'utf-8');

      vi.spyOn(CloudflareClient, 'verifyToken').mockResolvedValue(true);

      vi.spyOn(CloudflareClient, 'findZone').mockResolvedValue(zoneInfo);

      vi.spyOn(CloudflareClient, 'findMissingPermissions').mockResolvedValue([]);

      vi.spyOn(CloudflareClient, 'listKvNamespaces').mockResolvedValue([{
        id: 'kv-1',
        title: 'worker-a-kv',
      }]);

      vi.spyOn(CloudflareClient, 'listWorkerDomains').mockResolvedValue([{
        hostname: 'alerts.example.com',
        workerName: 'worker-a',
      }]);

      vi.spyOn(PublicDnsAdapter, 'findPendingRecords').mockResolvedValue([]);

      const infoSpy: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

      vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

      const childProcessModule: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ChildProcessModule = await import('node:child_process');
      const spawnSyncMock: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnSyncMock = childProcessModule['spawnSync'] as Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnSyncMock;

      spawnSyncMock.mockClear();

      const listAccountsSpy: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_ListAccountsSpy = vi.spyOn(CloudflareClient, 'listAccounts');
      const subdomainSpy: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SubdomainSpy = vi.spyOn(CloudflareClient, 'getWorkersSubdomain');

      prompts.inject(['prompted-token']);

      await deploy(workerAConfigPath, true);

      expect(spawnSyncMock).toHaveBeenCalledTimes(1);

      expect(infoSpy).toHaveBeenCalledWith('An account API token works too: in the Cloudflare dashboard, go to Manage account > Account API tokens.');

      // A custom-domain deploy takes the account from the zone and never asks for accounts or the workers.dev subdomain.
      expect(listAccountsSpy).not.toHaveBeenCalled();

      expect(subdomainSpy).not.toHaveBeenCalled();

      expect(readFileSync(join(workerADir, 'wrangler.toml'), 'utf-8')).toContain('workers_dev = false');

      const spawnOptions: Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnOptions = spawnSyncMock.mock.calls[0]![2] as Tests_Cli_Commands_Deploy_EnvHandling_KeepsPromptedTokenOutOfProcessEnv_SpawnOptions;

      expect(spawnOptions['env']).toEqual(expect.objectContaining({ CLOUDFLARE_API_TOKEN: 'prompted-token' }));

      // The prompted token goes only to Wrangler and the worker's .env file.
      expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

      expect(loadEnvToken(workerADir)).toBe('prompted-token');

      // Switch to Worker B (no .env file); the prompted token must not bleed.
      loadEnvForConfig(workerBDir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

      expect(loadEnvToken(workerBDir)).toBeUndefined();
    } finally {
      process.chdir(originalCwd);

      if (originalXdg === undefined) {
        Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
      } else {
        Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdg);
      }

      if (originalAppData === undefined) {
        Reflect.deleteProperty(process.env, 'APPDATA');
      } else {
        Reflect.set(process.env, 'APPDATA', originalAppData);
      }

      if (originalToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', originalToken);
      }

      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Restore Env.
 *
 * Puts an environment variable back to the value a test saved, removing it when
 * it was not set before.
 *
 * @param {Tests_Cli_Commands_Deploy_RestoreEnv_Key}   key   - Key.
 * @param {Tests_Cli_Commands_Deploy_RestoreEnv_Value} value - Value.
 *
 * @returns {Tests_Cli_Commands_Deploy_RestoreEnv_Returns}
 *
 * @since 2.7.0
 */
function restoreEnv(key: Tests_Cli_Commands_Deploy_RestoreEnv_Key, value: Tests_Cli_Commands_Deploy_RestoreEnv_Value): Tests_Cli_Commands_Deploy_RestoreEnv_Returns {
  if (value === undefined) {
    Reflect.deleteProperty(process.env, key);
  } else {
    Reflect.set(process.env, key, value);
  }

  return;
}

/**
 * Tests - CLI - Commands - Deploy - Workers Dev.
 *
 * @since 2.7.0
 */
describe('workersDev', () => {
  let originalXdg: Tests_Cli_Commands_Deploy_WorkersDev_OriginalXdg = undefined;
  let originalAppData: Tests_Cli_Commands_Deploy_WorkersDev_OriginalAppData = undefined;
  let originalToken: Tests_Cli_Commands_Deploy_WorkersDev_OriginalToken = undefined;
  let originalAccountId: Tests_Cli_Commands_Deploy_WorkersDev_OriginalAccountId = undefined;
  let tempRoot: Tests_Cli_Commands_Deploy_WorkersDev_TempRoot = '';
  let workerDir: Tests_Cli_Commands_Deploy_WorkersDev_WorkerDir = '';

  beforeEach(() => {
    originalXdg = process.env['XDG_CONFIG_HOME'];
    originalAppData = process.env['APPDATA'];
    originalToken = process.env['CLOUDFLARE_API_TOKEN'];
    originalAccountId = process.env['CLOUDFLARE_ACCOUNT_ID'];
    tempRoot = mkdtempSync(join(tmpdir(), 'nrp-deploy-workers-dev-test-'));
    workerDir = join(tempRoot, 'xdg-config', APP_NAME, 'default');

    mkdirSync(workerDir, { recursive: true });

    Reflect.set(process.env, 'XDG_CONFIG_HOME', join(tempRoot, 'xdg-config'));
    Reflect.set(process.env, 'APPDATA', join(tempRoot, 'xdg-config'));

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    Reflect.deleteProperty(process.env, 'CLOUDFLARE_ACCOUNT_ID');

    return;
  });

  afterEach(() => {
    restoreEnv('XDG_CONFIG_HOME', originalXdg);
    restoreEnv('APPDATA', originalAppData);
    restoreEnv('CLOUDFLARE_API_TOKEN', originalToken);
    restoreEnv('CLOUDFLARE_ACCOUNT_ID', originalAccountId);

    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('uses the only account the token can reach', async () => {
    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValue([twoAccounts[0]!]);

    const accountId: Tests_Cli_Commands_Deploy_WorkersDev_UsesTheOnlyAccountTheTokenCanReach_AccountId = await resolveAccountId('token', workerDir, false);

    expect(accountId).toBe('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');

    return;
  });

  it('prefers the configured account from the worker env file, then the shell', async () => {
    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValue(twoAccounts);

    Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');

    const shellAccountId: Tests_Cli_Commands_Deploy_WorkersDev_PrefersTheConfiguredAccountFromTheWorkerEnvFileThenTheShell_ShellAccountId = await resolveAccountId('token', workerDir, false);

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_ACCOUNT_ID=bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n', 'utf-8');

    const fileAccountId: Tests_Cli_Commands_Deploy_WorkersDev_PrefersTheConfiguredAccountFromTheWorkerEnvFileThenTheShell_FileAccountId = await resolveAccountId('token', workerDir, false);

    expect(shellAccountId).toBe('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');

    expect(fileAccountId).toBe('bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb');

    return;
  });

  it('rejects a configured account even when only one other account is reachable', async () => {
    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValue([twoAccounts[0]!]);

    Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', 'ccccccccccccccccccccccccccccccc9');

    const unreachableError: Tests_Cli_Commands_Deploy_WorkersDev_RejectsAConfiguredAccountEvenWhenOnlyOneOtherAccountIsReachable_UnreachableError = resolveAccountId('token', workerDir, true);

    await expect(unreachableError).rejects.toThrow(`CLOUDFLARE_ACCOUNT_ID ending in "ccc9" is not an account this API token can reach. Check the account ID in "${join(workerDir, '.env')}" or the environment.`);

    Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', 'not-an-account-id');

    const malformedError: Tests_Cli_Commands_Deploy_WorkersDev_RejectsAConfiguredAccountEvenWhenOnlyOneOtherAccountIsReachable_MalformedError = resolveAccountId('token', workerDir, true);

    await expect(malformedError).rejects.toThrow(`CLOUDFLARE_ACCOUNT_ID in "${join(workerDir, '.env')}" or the environment is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.`);

    return;
  });

  it('asks which account to use when several are reachable', async () => {
    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValue(twoAccounts);

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    prompts.inject([
      'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
      new Error('cancelled'),
    ]);

    const accountId: Tests_Cli_Commands_Deploy_WorkersDev_AsksWhichAccountToUseWhenSeveralAreReachable_AccountId = await resolveAccountId('token', workerDir, true);
    const cancelledAccountId: Tests_Cli_Commands_Deploy_WorkersDev_AsksWhichAccountToUseWhenSeveralAreReachable_CancelledAccountId = await resolveAccountId('token', workerDir, true);

    expect(accountId).toBe('bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb');

    expect(cancelledAccountId).toBeUndefined();

    return;
  });

  it('explains how to choose an account without a prompt', async () => {
    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValueOnce(twoAccounts).mockResolvedValueOnce([]);

    const severalError: Tests_Cli_Commands_Deploy_WorkersDev_ExplainsHowToChooseAnAccountWithoutAPrompt_SeveralError = resolveAccountId('token', workerDir, false);

    await expect(severalError).rejects.toThrow(`This API token can reach more than one Cloudflare account: Team A (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa), Team B (bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb). Add CLOUDFLARE_ACCOUNT_ID=<account-id> to "${join(workerDir, '.env')}" to choose one.`);

    const noneError: Tests_Cli_Commands_Deploy_WorkersDev_ExplainsHowToChooseAnAccountWithoutAPrompt_NoneError = resolveAccountId('token', workerDir, false);

    await expect(noneError).rejects.toThrow('This API token can\'t reach any Cloudflare account. Give it access to the account that should run the Worker at https://dash.cloudflare.com/profile/api-tokens, or under Manage account > Account API tokens for an account API token.');

    return;
  });

  it('builds the workers.dev url from the account subdomain', async () => {
    vi.spyOn(CloudflareClient, 'getWorkersSubdomain').mockResolvedValueOnce('team').mockResolvedValueOnce(undefined);

    const registeredUrl: Tests_Cli_Commands_Deploy_WorkersDev_BuildsTheWorkersDevUrlFromTheAccountSubdomain_RegisteredUrl = await getWorkersDevUrl('token', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 'ntfy');
    const unregisteredUrl: Tests_Cli_Commands_Deploy_WorkersDev_BuildsTheWorkersDevUrlFromTheAccountSubdomain_UnregisteredUrl = await getWorkersDevUrl('token', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 'ntfy');

    expect(registeredUrl).toBe('https://ntfy.team.workers.dev');

    expect(unregisteredUrl).toBeUndefined();

    return;
  });

  it('deploys to workers.dev without looking up a zone', async () => {
    const configPath: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_ConfigPath = join(workerDir, 'config.json');

    writeFileSync(configPath, JSON.stringify(workersDevConfig), 'utf-8');

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN=file-token\n', 'utf-8');

    vi.spyOn(CloudflareClient, 'verifyToken').mockResolvedValue(true);

    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValue([twoAccounts[0]!]);

    vi.spyOn(CloudflareClient, 'listKvNamespaces').mockResolvedValue([{
      id: 'kv-1',
      title: 'worker-a-kv',
    }]);

    vi.spyOn(CloudflareClient, 'getWorkersSubdomain').mockResolvedValue('team');

    vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    const infoSpy: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const findZoneSpy: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_FindZoneSpy = vi.spyOn(CloudflareClient, 'findZone');
    const permissionsSpy: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_PermissionsSpy = vi.spyOn(CloudflareClient, 'findMissingPermissions').mockResolvedValue([]);
    const domainsSpy: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_DomainsSpy = vi.spyOn(CloudflareClient, 'listWorkerDomains');
    const stdoutSpy: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_StdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
    const childProcessModule: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_ChildProcessModule = await import('node:child_process');
    const spawnSyncMock: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_SpawnSyncMock = childProcessModule['spawnSync'] as Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_SpawnSyncMock;

    await deploy(configPath, false);

    const output: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_Output = stdoutSpy.mock.calls.map((call) => String(call[0])).join('');
    const toml: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_Toml = readFileSync(join(workerDir, 'wrangler.toml'), 'utf-8');
    const spawnOptions: Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_SpawnOptions = spawnSyncMock.mock.calls.at(-1)![2] as Tests_Cli_Commands_Deploy_WorkersDev_DeploysToWorkersDevWithoutLookingUpAZone_SpawnOptions;

    expect(findZoneSpy).not.toHaveBeenCalled();

    expect(domainsSpy).not.toHaveBeenCalled();

    expect(permissionsSpy).toHaveBeenCalledWith('file-token', undefined, 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', false);

    expect(toml).toContain('account_id = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"');

    expect(toml).toContain('workers_dev = true');

    expect(toml).not.toContain('preview_urls');

    expect(spawnOptions['env']!['CLOUDFLARE_ACCOUNT_ID']).toBe('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');

    expect(infoSpy).toHaveBeenCalledWith('Worker URL: https://worker-a.team.workers.dev');

    expect(output).toContain('https://worker-a.team.workers.dev/alerts');

    return;
  });

  it('points to account api tokens when permissions are missing', async () => {
    const configPath: Tests_Cli_Commands_Deploy_WorkersDev_PointsToAccountApiTokensWhenPermissionsAreMissing_ConfigPath = join(workerDir, 'config.json');

    writeFileSync(configPath, JSON.stringify(workersDevConfig), 'utf-8');

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN=file-token\n', 'utf-8');

    vi.spyOn(CloudflareClient, 'verifyToken').mockResolvedValue(true);

    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValue([twoAccounts[0]!]);

    vi.spyOn(CloudflareClient, 'findMissingPermissions').mockResolvedValue(['Account > Workers Scripts > Edit']);

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    await expect(deploy(configPath, false)).rejects.toThrow('Update your token at https://dash.cloudflare.com/profile/api-tokens, or under Manage account > Account API tokens for an account API token.');

    return;
  });

  it('stops before wrangler when the account has no workers.dev subdomain', async () => {
    const configPath: Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_ConfigPath = join(workerDir, 'config.json');

    writeFileSync(configPath, JSON.stringify(workersDevConfig), 'utf-8');

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN=file-token\n', 'utf-8');

    vi.spyOn(CloudflareClient, 'verifyToken').mockResolvedValue(true);

    vi.spyOn(CloudflareClient, 'listAccounts').mockResolvedValue([twoAccounts[0]!]);

    vi.spyOn(CloudflareClient, 'findMissingPermissions').mockResolvedValue([]);

    vi.spyOn(CloudflareClient, 'getWorkersSubdomain').mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Failed to read the workers.dev subdomain: 10000: Authentication error'));

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    const kvSpy: Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_KvSpy = vi.spyOn(CloudflareClient, 'listKvNamespaces');
    const childProcessModule: Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_ChildProcessModule = await import('node:child_process');
    const spawnSyncMock: Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_SpawnSyncMock = childProcessModule['spawnSync'] as Tests_Cli_Commands_Deploy_WorkersDev_StopsBeforeWranglerWhenTheAccountHasNoWorkersDevSubdomain_SpawnSyncMock;

    spawnSyncMock.mockClear();

    await expect(deploy(configPath, false)).rejects.toThrow('This Cloudflare account has no workers.dev subdomain yet, so the Worker would have no public address. Register one at https://dash.cloudflare.com/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/workers/onboarding, then run deploy again.');

    await expect(deploy(configPath, false)).rejects.toThrow('Failed to read the workers.dev subdomain: 10000: Authentication error');

    expect(kvSpy).not.toHaveBeenCalled();

    expect(spawnSyncMock).not.toHaveBeenCalled();

    return;
  });

  return;
});
