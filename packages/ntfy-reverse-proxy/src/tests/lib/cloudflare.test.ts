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
