import { describe, expect, it } from 'vitest';

import { buildRoutingLines, pickAccountId } from './workers-dev.mjs';

/**
 * Lib - Workers Dev - Pick Account ID.
 *
 * Without a zone, the account comes from the token: the only one it reaches,
 * else the CLOUDFLARE_ACCOUNT_ID the worker folder or shell sets.
 *
 * @since 0.0.0
 */
describe('pickAccountId', () => {
  const accountA = 'a'.repeat(32);
  const accountB = 'b'.repeat(32);
  const accounts = [
    {
      id: accountA,
      name: 'Team A',
    },
    {
      id: accountB,
      name: 'Team B',
    },
  ];

  it('uses the only account', () => {
    expect(pickAccountId(accounts.slice(0, 1), undefined)).toBe(accountA);

    return;
  });

  it('uses the configured account first, even when only one is reachable', () => {
    expect(pickAccountId(accounts, accountB.toUpperCase())).toBe(accountB);

    expect(() => pickAccountId(accounts.slice(0, 1), `${'c'.repeat(28)}ccc9`)).toThrow('CLOUDFLARE_ACCOUNT_ID ending in "ccc9" is not an account this API token can reach.');

    return;
  });

  it('explains what to set when it cannot choose', () => {
    expect(() => pickAccountId([], undefined)).toThrow('This API token can\'t reach any Cloudflare account.');

    expect(() => pickAccountId(accounts, undefined)).toThrow(`This API token can reach more than one Cloudflare account: Team A (${accountA}), Team B (${accountB}). Add CLOUDFLARE_ACCOUNT_ID=<account-id> to the .env beside config.json to choose one.`);

    expect(() => pickAccountId(accounts, 'not-an-account-id')).toThrow('CLOUDFLARE_ACCOUNT_ID is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');

    return;
  });

  return;
});

/**
 * Lib - Workers Dev - Build Routing Lines.
 *
 * A base domain gives each HTTP context a custom domain; without one the Worker
 * is served on workers.dev with no routes.
 *
 * @since 0.0.0
 */
describe('buildRoutingLines', () => {
  it('lists a custom domain per http context', () => {
    expect(buildRoutingLines('ntfy.example.com', ['alerts'])).toEqual([
      '################',
      '#### Routes ####',
      '################',
      'workers_dev = false',
      'routes = [',
      '  { pattern = "alerts.ntfy.example.com", custom_domain = true },',
      ']',
    ]);

    return;
  });

  it('turns on workers.dev without a base domain', () => {
    expect(buildRoutingLines(undefined, ['alerts'])).toEqual([
      '#####################',
      '#### workers.dev ####',
      '#####################',
      'workers_dev = true',
    ]);

    expect(buildRoutingLines('', ['alerts'])).toEqual(buildRoutingLines(undefined, []));

    return;
  });

  return;
});
