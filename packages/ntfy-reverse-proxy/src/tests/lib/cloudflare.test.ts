import {
  afterEach, describe, expect, it, vi,
} from 'vitest';

import { Runner as CloudflareClient } from '../../lib/cloudflare.js';

import type {
  Tests_Lib_Cloudflare_Client_CreatesAndDeletesEmailRoutingRules_FetchSpy,
  Tests_Lib_Cloudflare_Client_FindsNoZoneWhenCloudflareRefusesTheLookupOrMatchesNothing_RefusedZone,
  Tests_Lib_Cloudflare_Client_FindsNoZoneWhenCloudflareRefusesTheLookupOrMatchesNothing_UnmatchedZone,
  Tests_Lib_Cloudflare_Client_FindsTheZoneWithABearerToken_FetchSpy,
  Tests_Lib_Cloudflare_Client_FindsTheZoneWithABearerToken_Zone,
  Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_FetchSpy,
  Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_FirstPage,
  Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_Namespaces,
  Tests_Lib_Cloudflare_Client_ListsEveryKvNamespaceAndCreatesOne_FetchSpy,
  Tests_Lib_Cloudflare_Client_ListsEveryKvNamespaceAndCreatesOne_Namespaces,
  Tests_Lib_Cloudflare_Client_NamesEachMissingPermission_Missing,
  Tests_Lib_Cloudflare_Client_NamesEveryMissingPermissionWhenTheTokenCanDoNothing_Missing,
  Tests_Lib_Cloudflare_Client_ReadsEmailRoutingRulesAsAddressesAndWorkers_Rules,
  Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_FetchSpy,
  Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_FirstPage,
  Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_Rules,
  Tests_Lib_Cloudflare_Client_RecognisesEmailRoutingMxHosts_Matches,
  Tests_Lib_Cloudflare_Client_SkipsTheEmailRoutingCheckWhenNoContextReceivesEmail_FetchSpy,
  Tests_Lib_Cloudflare_Client_SkipsTheEmailRoutingCheckWhenNoContextReceivesEmail_Missing,
  Tests_Lib_Cloudflare_CloudflareResponse_Result,
  Tests_Lib_Cloudflare_CloudflareResponse_Returns,
  Tests_Lib_Cloudflare_CloudflareResponse_Success,
  Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_CalledUrls,
  Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_Url,
  Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_Verified,
  Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_CalledUrls,
  Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_Inactive,
  Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_Verified,
  Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_CalledUrls,
  Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_ListFailed,
  Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_Url,
  Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_Verified,
  Tests_Lib_Cloudflare_WorkersDev_ChecksOnlyAccountPermissionsWithoutAZone_FetchSpy,
  Tests_Lib_Cloudflare_WorkersDev_ChecksOnlyAccountPermissionsWithoutAZone_Missing,
  Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_Empty,
  Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_NotFound,
  Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_Unregistered,
  Tests_Lib_Cloudflare_WorkersDev_ListsTheAccountsTheTokenCanReach_Accounts,
  Tests_Lib_Cloudflare_WorkersDev_ListsTheAccountsTheTokenCanReach_FetchSpy,
  Tests_Lib_Cloudflare_WorkersDev_ReadsTheAccountWorkersDevSubdomain_FetchSpy,
  Tests_Lib_Cloudflare_WorkersDev_ReadsTheAccountWorkersDevSubdomain_Subdomain,
  Tests_Lib_Cloudflare_WorkersDev_RejectsAWorkersDevSubdomainThatIsNotADnsLabel_BadError,
  Tests_Lib_Cloudflare_WorkersDev_StopsListingAccountsAfter100Pages_FetchSpy,
  Tests_Lib_Cloudflare_WorkersDev_StopsListingAccountsAfter100Pages_PagedError,
} from '../../types/tests/lib/cloudflare.test.d.ts';

afterEach(() => {
  vi.restoreAllMocks();

  return;
});

/**
 * Tests - Lib - Cloudflare - Response.
 *
 * Builds a Cloudflare v4 envelope around a result, so each test only describes
 * the part of the answer the client reads.
 *
 * @param {Tests_Lib_Cloudflare_CloudflareResponse_Result}  result    - Result.
 * @param {Tests_Lib_Cloudflare_CloudflareResponse_Success} [success] - Success.
 *
 * @returns {Tests_Lib_Cloudflare_CloudflareResponse_Returns}
 *
 * @since 2.5.0
 */
function cloudflareResponse(result: Tests_Lib_Cloudflare_CloudflareResponse_Result, success: Tests_Lib_Cloudflare_CloudflareResponse_Success = true): Tests_Lib_Cloudflare_CloudflareResponse_Returns {
  return new Response(JSON.stringify({
    success,
    errors: (success === true) ? [] : [{
      code: 10000,
      message: 'Authentication error',
    }],
    result,
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

/**
 * Tests - Lib - Cloudflare - Client.
 *
 * @since 2.5.0
 */
describe('client', () => {
  it('finds the zone with a bearer token', async () => {
    const fetchSpy: Tests_Lib_Cloudflare_Client_FindsTheZoneWithABearerToken_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(cloudflareResponse([{
      id: 'zone-id',
      name: 'example.com',
      account: { id: 'account-id' },
    }])).mockResolvedValueOnce(new Response('', { status: 403 }));

    const zone: Tests_Lib_Cloudflare_Client_FindsTheZoneWithABearerToken_Zone = await CloudflareClient.findZone('token', 'example.com');

    expect(zone).toEqual({
      zoneId: 'zone-id',
      accountId: 'account-id',
      zoneName: 'example.com',
    });

    expect(String(fetchSpy.mock.calls[0]![0])).toBe('https://api.cloudflare.com/client/v4/zones?name=example.com');

    expect(new Headers(fetchSpy.mock.calls[0]![1]!['headers']).get('Authorization')).toBe('Bearer token');

    await expect(CloudflareClient.findZone('token', 'example.org')).resolves.toBeUndefined();

    return;
  });

  it('names each missing permission', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => cloudflareResponse([], String(input).includes('/storage/kv/') === false));

    const missing: Tests_Lib_Cloudflare_Client_NamesEachMissingPermission_Missing = await CloudflareClient.findMissingPermissions('token', 'zone-id', 'account-id', true);

    expect(missing).toEqual(['Account > Workers KV Storage > Edit']);

    return;
  });

  it('lists every kv namespace and creates one', async () => {
    const fetchSpy: Tests_Lib_Cloudflare_Client_ListsEveryKvNamespaceAndCreatesOne_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
      if (init !== undefined && init['method'] === 'POST') {
        return cloudflareResponse({ id: 'new-namespace' });
      }

      return cloudflareResponse([{
        id: 'namespace-1',
        title: 'ntfy-kv',
      }]);
    });

    const namespaces: Tests_Lib_Cloudflare_Client_ListsEveryKvNamespaceAndCreatesOne_Namespaces = await CloudflareClient.listKvNamespaces('token', 'account-id');

    expect(namespaces).toEqual([{
      id: 'namespace-1',
      title: 'ntfy-kv',
    }]);

    await expect(CloudflareClient.createKvNamespace('token', 'account-id', 'proxy-kv')).resolves.toBe('new-namespace');

    expect(fetchSpy.mock.calls[1]![1]).toMatchObject({
      method: 'POST',
      body: JSON.stringify({ title: 'proxy-kv' }),
    });

    return;
  });

  it('reads email routing rules as addresses and workers', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(cloudflareResponse([{
      tag: 'rule-1',
      name: 'ntfy: alerts',
      enabled: true,
      matchers: [{
        type: 'literal',
        field: 'to',
        value: 'alerts@example.com',
      }],
      actions: [{
        type: 'worker',
        value: ['ntfy'],
      }],
    }])).mockResolvedValueOnce(new Response('', { status: 500 }));

    const rules: Tests_Lib_Cloudflare_Client_ReadsEmailRoutingRulesAsAddressesAndWorkers_Rules = await CloudflareClient.listEmailRoutingRules('token', 'zone-id');

    expect(rules).toEqual([{
      id: 'rule-1',
      toAddresses: ['alerts@example.com'],
      workerNames: ['ntfy'],
    }]);

    await expect(CloudflareClient.listEmailRoutingRules('token', 'zone-id')).rejects.toThrow('Failed to list email routing rules: HTTP 500');

    return;
  });

  it('creates and deletes email routing rules', async () => {
    const fetchSpy: Tests_Lib_Cloudflare_Client_CreatesAndDeletesEmailRoutingRules_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(cloudflareResponse({})).mockResolvedValueOnce(cloudflareResponse(null, false));

    await CloudflareClient.createEmailRoutingRule('token', 'zone-id', 'alerts@example.com', 'ntfy: alerts', 'ntfy');

    expect(JSON.parse(String(fetchSpy.mock.calls[0]![1]!['body']))).toEqual({
      matchers: [{
        type: 'literal',
        field: 'to',
        value: 'alerts@example.com',
      }],
      actions: [{
        type: 'worker',
        value: ['ntfy'],
      }],
      name: 'ntfy: alerts',
      enabled: true,
    });

    await expect(CloudflareClient.deleteEmailRoutingRule('token', 'zone-id', 'rule-1')).rejects.toThrow('Failed to delete email routing rule "rule-1": 10000: Authentication error');

    return;
  });

  it('recognises email routing mx hosts', () => {
    const matches: Tests_Lib_Cloudflare_Client_RecognisesEmailRoutingMxHosts_Matches = CloudflareClient.isEmailRoutingMxHost('route1.mx.cloudflare.net.');

    expect(matches).toBe(true);

    expect(CloudflareClient.isEmailRoutingMxHost('mx.example.com')).toBe(false);

    return;
  });

  it('names every missing permission when the token can do nothing', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(null, false));

    const missing: Tests_Lib_Cloudflare_Client_NamesEveryMissingPermissionWhenTheTokenCanDoNothing_Missing = await CloudflareClient.findMissingPermissions('token', 'zone-id', 'account-id', true);

    expect(missing).toEqual([
      'Account > Workers Scripts > Edit',
      'Account > Workers KV Storage > Edit',
      'Zone > Workers Routes > Edit',
      'Zone > Email Routing Rules > Edit',
    ]);

    return;
  });

  it('skips the email routing check when no context receives email', async () => {
    const fetchSpy: Tests_Lib_Cloudflare_Client_SkipsTheEmailRoutingCheckWhenNoContextReceivesEmail_FetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('fetch failed'));

    const missing: Tests_Lib_Cloudflare_Client_SkipsTheEmailRoutingCheckWhenNoContextReceivesEmail_Missing = await CloudflareClient.findMissingPermissions('token', 'zone-id', 'account-id', false);

    expect(missing).toEqual([
      'Account > Workers Scripts > Edit',
      'Account > Workers KV Storage > Edit',
      'Zone > Workers Routes > Edit',
    ]);

    expect(fetchSpy).toHaveBeenCalledTimes(3);

    return;
  });

  it('finds no zone when cloudflare refuses the lookup or matches nothing', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(cloudflareResponse(null, false)).mockResolvedValueOnce(cloudflareResponse([]));

    const refusedZone: Tests_Lib_Cloudflare_Client_FindsNoZoneWhenCloudflareRefusesTheLookupOrMatchesNothing_RefusedZone = await CloudflareClient.findZone('token', 'example.com');
    const unmatchedZone: Tests_Lib_Cloudflare_Client_FindsNoZoneWhenCloudflareRefusesTheLookupOrMatchesNothing_UnmatchedZone = await CloudflareClient.findZone('token', 'example.com');

    expect(refusedZone).toBeUndefined();

    expect(unmatchedZone).toBeUndefined();

    return;
  });

  it('follows the cursor across full pages of kv namespaces', async () => {
    const firstPage: Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_FirstPage = Array.from({ length: 100 }, (_value, index) => ({
      id: `namespace-${String(index)}`,
      title: `kv-${String(index)}`,
    }));
    const fetchSpy: Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(JSON.stringify({
      success: true,
      errors: [],
      result: firstPage,
      result_info: { cursor: 'page-2' },
    }))).mockResolvedValueOnce(new Response(JSON.stringify({
      success: true,
      errors: [],
      result: [{
        id: 'namespace-100',
        title: 'kv-100',
      }],
      result_info: { cursor: '' },
    })));

    const namespaces: Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_Namespaces = await CloudflareClient.listKvNamespaces('token', 'account-id');

    expect(namespaces).toHaveLength(101);

    expect(fetchSpy).toHaveBeenCalledTimes(2);

    expect(String(fetchSpy.mock.calls[1]![0])).toBe('https://api.cloudflare.com/client/v4/accounts/account-id/storage/kv/namespaces?per_page=100&cursor=page-2');

    return;
  });

  it('reads every page of email routing rules', async () => {
    const firstPage: Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_FirstPage = Array.from({ length: 50 }, (_value, index) => ({
      tag: `rule-${String(index)}`,
      matchers: [{
        type: 'literal',
        field: 'to',
        value: `alerts-${String(index)}@example.com`,
      }],
      actions: [{
        type: 'worker',
        value: ['ntfy'],
      }],
    }));
    const fetchSpy: Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(cloudflareResponse(firstPage)).mockResolvedValueOnce(cloudflareResponse([{
      tag: 'catch-all',
      matchers: [{ type: 'all' }],
      actions: [{ type: 'drop' }],
    }]));

    const rules: Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_Rules = await CloudflareClient.listEmailRoutingRules('token', 'zone-id');

    expect(rules).toHaveLength(51);

    expect(rules[50]).toEqual({
      id: 'catch-all',
      toAddresses: [],
      workerNames: [],
    });

    expect(String(fetchSpy.mock.calls[1]![0])).toBe('https://api.cloudflare.com/client/v4/zones/zone-id/email/routing/rules?page=2&per_page=50');

    return;
  });

  return;
});

/**
 * Tests - Lib - Cloudflare - Workers Dev.
 *
 * @since 2.7.0
 */
describe('workersDev', () => {
  it('lists the accounts the token can reach', async () => {
    const fetchSpy: Tests_Lib_Cloudflare_WorkersDev_ListsTheAccountsTheTokenCanReach_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(JSON.stringify({
      success: true,
      errors: [],
      result: [{
        id: 'account-a',
        name: 'Team A',
      }],
      result_info: {
        page: 1,
        total_pages: 2,
      },
    }))).mockResolvedValueOnce(new Response(JSON.stringify({
      success: true,
      errors: [],
      result: [{
        id: 'account-b',
        name: 'Team B',
      }],
      result_info: {
        page: 2,
        total_pages: 2,
      },
    })));

    const accounts: Tests_Lib_Cloudflare_WorkersDev_ListsTheAccountsTheTokenCanReach_Accounts = await CloudflareClient.listAccounts('token');

    expect(accounts).toEqual([
      {
        id: 'account-a',
        name: 'Team A',
      },
      {
        id: 'account-b',
        name: 'Team B',
      },
    ]);

    expect(fetchSpy).toHaveBeenCalledTimes(2);

    expect(fetchSpy).toHaveBeenCalledWith('https://api.cloudflare.com/client/v4/accounts?page=1&per_page=50', expect.objectContaining({ method: 'GET' }));

    expect(fetchSpy).toHaveBeenCalledWith('https://api.cloudflare.com/client/v4/accounts?page=2&per_page=50', expect.objectContaining({ method: 'GET' }));

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(cloudflareResponse(null, false));

    await expect(CloudflareClient.listAccounts('token')).rejects.toThrow('Failed to list Cloudflare accounts: 10000: Authentication error');

    return;
  });

  it('reads the account workers.dev subdomain', async () => {
    const fetchSpy: Tests_Lib_Cloudflare_WorkersDev_ReadsTheAccountWorkersDevSubdomain_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(cloudflareResponse({ subdomain: 'team' }));

    const subdomain: Tests_Lib_Cloudflare_WorkersDev_ReadsTheAccountWorkersDevSubdomain_Subdomain = await CloudflareClient.getWorkersSubdomain('token', 'account-a');

    expect(subdomain).toBe('team');

    expect(fetchSpy).toHaveBeenCalledWith('https://api.cloudflare.com/client/v4/accounts/account-a/workers/subdomain', expect.objectContaining({ method: 'GET' }));

    return;
  });

  it('finds no workers.dev subdomain when none is registered', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10007,
        message: 'This account doesn\'t have a workers.dev subdomain.',
      }],
      result: null,
    }), { status: 404 })).mockResolvedValueOnce(new Response(JSON.stringify({
      success: false,
      errors: [{
        code: 10007,
        message: 'workers.dev subdomain not found',
      }],
      result: null,
    }), { status: 400 })).mockResolvedValueOnce(cloudflareResponse({ subdomain: '' })).mockResolvedValueOnce(cloudflareResponse(null, false));

    const unregistered: Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_Unregistered = await CloudflareClient.getWorkersSubdomain('token', 'account-a');
    const notFound: Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_NotFound = await CloudflareClient.getWorkersSubdomain('token', 'account-a');
    const empty: Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_Empty = await CloudflareClient.getWorkersSubdomain('token', 'account-a');

    expect(unregistered).toBeUndefined();

    expect(notFound).toBeUndefined();

    expect(empty).toBeUndefined();

    await expect(CloudflareClient.getWorkersSubdomain('token', 'account-a')).rejects.toThrow('Failed to read the workers.dev subdomain: 10000: Authentication error');

    return;
  });

  it('checks only account permissions without a zone', async () => {
    const fetchSpy: Tests_Lib_Cloudflare_WorkersDev_ChecksOnlyAccountPermissionsWithoutAZone_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(null, false));

    const missing: Tests_Lib_Cloudflare_WorkersDev_ChecksOnlyAccountPermissionsWithoutAZone_Missing = await CloudflareClient.findMissingPermissions('token', undefined, 'account-id', false);

    expect(missing).toEqual([
      'Account > Workers Scripts > Edit',
      'Account > Workers KV Storage > Edit',
    ]);

    expect(fetchSpy).toHaveBeenCalledTimes(2);

    expect(fetchSpy.mock.calls.some((call) => String(call[0]).includes('/zones/'))).toBe(false);

    return;
  });

  it('stops listing accounts after 100 pages', async () => {
    const fetchSpy: Tests_Lib_Cloudflare_WorkersDev_StopsListingAccountsAfter100Pages_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: true,
      errors: [],
      result: [{
        id: 'account-a',
        name: 'Team A',
      }],
      result_info: { total_pages: 500 },
    })));
    const pagedError: Tests_Lib_Cloudflare_WorkersDev_StopsListingAccountsAfter100Pages_PagedError = CloudflareClient.listAccounts('token');

    await expect(pagedError).rejects.toThrow('Stopped listing Cloudflare accounts after 100 pages because the list did not end.');

    expect(fetchSpy).toHaveBeenCalledTimes(100);

    return;
  });

  it('rejects a workers.dev subdomain that is not a dns label', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(cloudflareResponse({ subdomain: 'bad sub/domain' }));

    const badError: Tests_Lib_Cloudflare_WorkersDev_RejectsAWorkersDevSubdomainThatIsNotADnsLabel_BadError = CloudflareClient.getWorkersSubdomain('token', 'account-a');

    await expect(badError).rejects.toThrow('Cloudflare returned a workers.dev subdomain that could not be read.');

    return;
  });

  return;
});

/**
 * Tests - Lib - Cloudflare - Token Verify.
 *
 * @since 2.7.0
 */
describe('tokenVerify', () => {
  it('accepts an active user token without checking accounts', async () => {
    const calledUrls: Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_CalledUrls = [];

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      calledUrls.push(String(input));

      return cloudflareResponse({
        id: 'token-id',
        status: 'active',
      });
    });

    const verified: Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_Verified = await CloudflareClient.verifyToken('token');

    expect(verified).toBe(true);

    expect(calledUrls).toEqual(['https://api.cloudflare.com/client/v4/user/tokens/verify']);

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      if (String(input).endsWith('/user/tokens/verify') === true) {
        return cloudflareResponse({
          id: 'token-id',
          status: 'disabled',
        });
      }

      return cloudflareResponse([]);
    });

    const inactive: Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_Inactive = await CloudflareClient.verifyToken('token');

    expect(inactive).toBe(false);

    return;
  });

  it('accepts an account token when the user endpoint rejects it', async () => {
    const calledUrls: Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_CalledUrls = [];

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url: Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_Url = String(input);

      calledUrls.push(url);

      if (url.endsWith('/user/tokens/verify') === true) {
        return new Response(JSON.stringify({
          success: false,
          errors: [{
            code: 1000,
            message: 'Invalid API Token',
          }],
          result: null,
        }), { status: 401 });
      }

      if (url.includes('/accounts?') === true) {
        return cloudflareResponse([
          {
            id: 'account-a',
            name: 'Team A',
          },
          {
            id: 'account-b',
            name: 'Team B',
          },
        ]);
      }

      if (url.endsWith('/accounts/account-b/tokens/verify') === true) {
        return cloudflareResponse({
          id: 'token-id',
          status: 'active',
        });
      }

      return cloudflareResponse(null, false);
    });

    const verified: Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_Verified = await CloudflareClient.verifyToken('token');

    expect(verified).toBe(true);

    expect(calledUrls).toContain('https://api.cloudflare.com/client/v4/accounts/account-a/tokens/verify');

    expect(calledUrls).toContain('https://api.cloudflare.com/client/v4/accounts/account-b/tokens/verify');

    return;
  });

  it('rejects a token that no verify endpoint accepts', async () => {
    const calledUrls: Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_CalledUrls = [];

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url: Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_Url = String(input);

      calledUrls.push(url);

      if (url.includes('/accounts?') === true) {
        return cloudflareResponse([{
          id: 'account-a',
          name: 'Team A',
        }]);
      }

      return cloudflareResponse(null, false);
    });

    const verified: Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_Verified = await CloudflareClient.verifyToken('token');

    expect(verified).toBe(false);

    expect(calledUrls).toEqual([
      'https://api.cloudflare.com/client/v4/user/tokens/verify',
      'https://api.cloudflare.com/client/v4/accounts?page=1&per_page=50',
      'https://api.cloudflare.com/client/v4/accounts/account-a/tokens/verify',
    ]);

    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(null, false));

    const listFailed: Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_ListFailed = await CloudflareClient.verifyToken('token');

    expect(listFailed).toBe(false);

    return;
  });

  return;
});
