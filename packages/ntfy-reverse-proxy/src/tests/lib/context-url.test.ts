import { describe, expect, it } from 'vitest';

import {
  buildContextUrl,
  hasCustomDomain,
  matchContextRequest,
} from '../../lib/context-url.js';

import type {
  Tests_Lib_ContextUrl_BuildContextUrl_BuildsAPathUrlOnTheWorkersDevAddress_Urls,
  Tests_Lib_ContextUrl_BuildContextUrl_BuildsASubdomainUrlOnTheCustomDomain_Urls,
  Tests_Lib_ContextUrl_BuildContextUrl_ShowsWhereTheAccountSubdomainGoesBeforeItIsKnown_Url,
  Tests_Lib_ContextUrl_HasCustomDomain_TreatsAMissingOrEmptyBaseDomainAsWorkersDevMode_Results,
  Tests_Lib_ContextUrl_MatchContextRequest_MatchesByPathOnAWorkersDevHostEvenWhenACustomDomainIsSet_Match,
  Tests_Lib_ContextUrl_MatchContextRequest_MatchesTheFirstHostLabelOnACustomDomain_Match,
  Tests_Lib_ContextUrl_MatchContextRequest_MatchesTheFirstPathSegmentOnWorkersDev_Matches,
} from '../../types/tests/lib/context-url.test.d.ts';

/**
 * Tests - Lib - Context URL - Has Custom Domain.
 *
 * @since 2.7.0
 */
describe('hasCustomDomain', () => {
  it('treats a missing or empty base domain as workers.dev mode', () => {
    const results: Tests_Lib_ContextUrl_HasCustomDomain_TreatsAMissingOrEmptyBaseDomainAsWorkersDevMode_Results = [
      hasCustomDomain('ntfy.example.com'),
      hasCustomDomain(''),
      hasCustomDomain(undefined),
    ];

    expect(results).toEqual([
      true,
      false,
      false,
    ]);

    return;
  });

  return;
});

/**
 * Tests - Lib - Context URL - Build Context URL.
 *
 * @since 2.7.0
 */
describe('buildContextUrl', () => {
  it('builds a subdomain url on the custom domain', () => {
    const urls: Tests_Lib_ContextUrl_BuildContextUrl_BuildsASubdomainUrlOnTheCustomDomain_Urls = [
      buildContextUrl({
        worker_name: 'ntfy',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      }, 'alerts', undefined, undefined),
      buildContextUrl({
        worker_name: 'ntfy',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      }, 'alerts', 'abc123', 'https://ntfy.team.workers.dev'),
    ];

    expect(urls).toEqual([
      'https://alerts.ntfy.example.com',
      'https://alerts.ntfy.example.com/inbound/abc123',
    ]);

    return;
  });

  it('builds a path url on the workers.dev address', () => {
    const urls: Tests_Lib_ContextUrl_BuildContextUrl_BuildsAPathUrlOnTheWorkersDevAddress_Urls = [
      buildContextUrl({
        worker_name: 'ntfy',
        show_response_output: false,
      }, 'alerts', undefined, 'https://ntfy.team.workers.dev'),
      buildContextUrl({
        worker_name: 'ntfy',
        base_domain: '',
        show_response_output: false,
      }, 'alerts', 'abc123', 'https://ntfy.team.workers.dev/'),
    ];

    expect(urls).toEqual([
      'https://ntfy.team.workers.dev/alerts',
      'https://ntfy.team.workers.dev/alerts/inbound/abc123',
    ]);

    return;
  });

  it('shows where the account subdomain goes before it is known', () => {
    const url: Tests_Lib_ContextUrl_BuildContextUrl_ShowsWhereTheAccountSubdomainGoesBeforeItIsKnown_Url = buildContextUrl({
      worker_name: 'ntfy',
      show_response_output: false,
    }, 'alerts', 'abc123', undefined);

    expect(url).toBe('https://ntfy.<your-subdomain>.workers.dev/alerts/inbound/abc123');

    return;
  });

  return;
});

/**
 * Tests - Lib - Context URL - Match Context Request.
 *
 * @since 2.7.0
 */
describe('matchContextRequest', () => {
  it('matches the first host label on a custom domain', () => {
    const match: Tests_Lib_ContextUrl_MatchContextRequest_MatchesTheFirstHostLabelOnACustomDomain_Match = matchContextRequest('alerts.ntfy.example.com', '/inbound/abc123', 'ntfy.example.com');

    expect(match).toEqual({
      identifier: 'alerts',
      pathname: '/inbound/abc123',
      pathPrefix: '',
    });

    return;
  });

  it('matches the first path segment on workers.dev', () => {
    const matches: Tests_Lib_ContextUrl_MatchContextRequest_MatchesTheFirstPathSegmentOnWorkersDev_Matches = [
      matchContextRequest('ntfy.team.workers.dev', '/alerts/inbound/abc123', undefined),
      matchContextRequest('ntfy.team.workers.dev', '/alerts', ''),
      matchContextRequest('ntfy.team.workers.dev', '/', undefined),
      matchContextRequest('ntfy.team.workers.dev', '/ALERTS/session', undefined),
      matchContextRequest('ntfy.team.workers.dev', '//alerts', undefined),
    ];

    expect(matches).toEqual([
      {
        identifier: 'alerts',
        pathname: '/inbound/abc123',
        pathPrefix: '/alerts',
      },
      {
        identifier: 'alerts',
        pathname: '/',
        pathPrefix: '/alerts',
      },
      {
        identifier: '',
        pathname: '/',
        pathPrefix: '',
      },
      {
        identifier: 'alerts',
        pathname: '/session',
        pathPrefix: '/ALERTS',
      },
      {
        identifier: '',
        pathname: '/alerts',
        pathPrefix: '',
      },
    ]);

    return;
  });

  it('matches by path on a workers.dev host even when a custom domain is set', () => {
    const match: Tests_Lib_ContextUrl_MatchContextRequest_MatchesByPathOnAWorkersDevHostEvenWhenACustomDomainIsSet_Match = matchContextRequest('ntfy.team.workers.dev', '/alerts/session', 'ntfy.example.com');

    expect(match).toEqual({
      identifier: 'alerts',
      pathname: '/session',
      pathPrefix: '/alerts',
    });

    return;
  });

  return;
});
