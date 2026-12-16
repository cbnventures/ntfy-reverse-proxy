import { PATTERN_CLOUDFLARE_ACCOUNT_ID, PATTERN_CONTROL_CHARACTER } from './regex.mjs';

/**
 * Lib - Workers Dev - Describe Accounts.
 *
 * Lists accounts as "Name (id)", so an error can say which accounts the token
 * reaches and which ID to set.
 *
 * @param {{ id: string, name: string }[]} accounts - Accounts.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function describeAccounts(accounts) {
  return accounts.map((account) => `${Array.from(account['name']).filter((character) => PATTERN_CONTROL_CHARACTER.test(character) === false).join('')} (${account['id']})`).join(', ');
}

/**
 * Lib - Workers Dev - Pick Account ID.
 *
 * Chooses the account when there is no zone to read it from: a configured
 * CLOUDFLARE_ACCOUNT_ID the token reaches, else the only account it reaches.
 *
 * @param {{ id: string, name: string }[]} accounts    - Accounts.
 * @param {string | undefined}             preferredId - Preferred id.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function pickAccountId(accounts, preferredId) {
  if (accounts.length === 0) {
    throw new Error('This API token can\'t reach any Cloudflare account.');
  }

  // A configured account wins, even when the token reaches only one other account. Never echo a malformed value.
  if (preferredId !== undefined) {
    if (PATTERN_CLOUDFLARE_ACCOUNT_ID.test(preferredId) === false) {
      throw new Error('CLOUDFLARE_ACCOUNT_ID is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');
    }

    const preferredAccount = accounts.find((account) => account['id'].toLowerCase() === preferredId.toLowerCase());

    if (preferredAccount === undefined) {
      throw new Error(`CLOUDFLARE_ACCOUNT_ID ending in "${preferredId.slice(-4)}" is not an account this API token can reach.`);
    }

    return preferredAccount['id'];
  }

  const onlyAccount = (accounts.length === 1) ? accounts[0] : undefined;

  if (onlyAccount !== undefined) {
    return onlyAccount['id'];
  }

  throw new Error(`This API token can reach more than one Cloudflare account: ${describeAccounts(accounts)}. Add CLOUDFLARE_ACCOUNT_ID=<account-id> to the .env beside config.json to choose one.`);
}

/**
 * Lib - Workers Dev - Build Routing Lines.
 *
 * Writes the wrangler.toml routing block: a custom domain per HTTP context under
 * the base domain, or workers.dev when there is no base domain.
 *
 * @param {string | undefined} baseDomain - Base domain.
 * @param {string[]}           contextIds - Context ids.
 *
 * @returns {string[]}
 *
 * @since 0.0.0
 */
export function buildRoutingLines(baseDomain, contextIds) {
  if (baseDomain === undefined || baseDomain === '') {
    return [
      '#####################',
      '#### workers.dev ####',
      '#####################',
      'workers_dev = true',
    ];
  }

  return [
    '################',
    '#### Routes ####',
    '################',
    'workers_dev = false',
    'routes = [',
    ...contextIds.map((contextId) => `  { pattern = "${contextId}.${baseDomain}", custom_domain = true },`),
    ']',
  ];
}
