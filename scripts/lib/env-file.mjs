import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { PATTERN_ENV_LINE, PATTERN_LINE_BREAK } from './regex.mjs';

/**
 * Lib - Env File - Is Env Value Tail.
 *
 * Whether the text after a closing quote is empty or a comment, matching Nova's
 * Bootstrap.loadEnv, so a quoted value followed by stray text is rejected.
 *
 * @param {string} tail - Tail.
 *
 * @returns {boolean}
 *
 * @since 0.0.0
 */
function isEnvValueTail(tail) {
  const trimmedTail = tail.trim();

  return trimmedTail === '' || trimmedTail.startsWith('#') === true;
}

/**
 * Lib - Env File - Parse Env Value.
 *
 * Unquotes one raw .env value like Nova's Bootstrap.loadEnv: double quotes unescape \\
 * and \", single quotes are literal, and an unquoted value is kept as written, "#" too.
 * An unterminated quote or text after the closing quote returns undefined.
 *
 * @param {string} rawValue - Raw value.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
function parseEnvValue(rawValue) {
  const trimmedValue = rawValue.trim();

  if (trimmedValue.startsWith('\'') === true) {
    const singleQuoteEnd = trimmedValue.indexOf('\'', 1);

    if (singleQuoteEnd < 0 || isEnvValueTail(trimmedValue.slice(singleQuoteEnd + 1)) === false) {
      return undefined;
    }

    return trimmedValue.slice(1, singleQuoteEnd);
  }

  if (trimmedValue.startsWith('"') === false) {
    return trimmedValue;
  }

  let result = '';
  let escaped = false;
  let position = 1;

  for (const character of trimmedValue.slice(1)) {
    // Advance by UTF-16 code units so a surrogate pair keeps "slice" aligned.
    position += character.length;

    if (escaped === true) {
      // Only an escaped backslash or double quote is unescaped; any other pair stays literal.
      result += (character === '\\' || character === '"') ? character : `\\${character}`;

      escaped = false;

      continue;
    }

    if (character === '\\') {
      escaped = true;

      continue;
    }

    if (character === '"') {
      return (isEnvValueTail(trimmedValue.slice(position)) === true) ? result : undefined;
    }

    result += character;
  }

  return undefined;
}

/**
 * Lib - Env File - Read Env File Value.
 *
 * Reads one non-empty value from a .env file the way Nova's Bootstrap.loadEnv does:
 * blank, "#" and "export KEY=value" lines are skipped, a malformed value is skipped,
 * and the first valid line for the key wins.
 *
 * @param {string} envPath - Env path.
 * @param {string} key     - Key.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
function readEnvFileValue(envPath, key) {
  if (existsSync(envPath) === false) {
    return undefined;
  }

  for (const line of readFileSync(envPath, 'utf-8').split(PATTERN_LINE_BREAK)) {
    const trimmedLine = line.trim();

    if (trimmedLine === '' || trimmedLine.startsWith('#') === true) {
      continue;
    }

    const match = trimmedLine.match(PATTERN_ENV_LINE);

    if (match === null || match[1] !== key) {
      continue;
    }

    const value = parseEnvValue(match[2] ?? '');

    if (value !== undefined) {
      return (value !== '') ? value : undefined;
    }
  }

  return undefined;
}

/**
 * Lib - Env File - Read Value Beside Config.
 *
 * Reads one key from the .env in the same folder as the chosen config.json, then
 * from the shell, so a Worker never borrows another folder's settings or secrets.
 *
 * @param {string}                             configPath - Config path.
 * @param {string}                             key        - Key.
 * @param {Record<string, string | undefined>} env        - Env.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
export function readValueBesideConfig(configPath, key, env) {
  const fileValue = readEnvFileValue(join(dirname(configPath), '.env'), key);

  if (fileValue !== undefined) {
    return fileValue;
  }

  const shellValue = env[key];

  return (shellValue !== undefined && shellValue.trim() !== '') ? shellValue.trim() : undefined;
}

/**
 * Lib - Env File - Read Token Beside Config.
 *
 * Reads CLOUDFLARE_API_TOKEN from the .env in the same folder as the chosen
 * config.json, then from the shell, so a Worker never borrows another folder's token.
 *
 * @param {string}                             configPath - Config path.
 * @param {Record<string, string | undefined>} env        - Env.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
export function readTokenBesideConfig(configPath, env) {
  return readValueBesideConfig(configPath, 'CLOUDFLARE_API_TOKEN', env);
}

/**
 * Lib - Env File - Build Wrangler Env.
 *
 * Copies the environment for a Wrangler child process with the worker's own token and,
 * when known, its account id, so a shell export never wins and Wrangler never calls
 * /memberships, which needs a permission the documented token doesn't have.
 *
 * @param {Record<string, string | undefined>} baseEnv     - Base env.
 * @param {string | undefined}                 token       - Token.
 * @param {string | undefined}                 [accountId] - Account id.
 *
 * @returns {Record<string, string | undefined>}
 *
 * @since 0.0.0
 */
export function buildWranglerEnv(baseEnv, token, accountId = undefined) {
  const wranglerEnv = { ...baseEnv };

  if (token !== undefined) {
    Reflect.set(wranglerEnv, 'CLOUDFLARE_API_TOKEN', token);
  }

  if (accountId !== undefined && accountId !== '') {
    Reflect.set(wranglerEnv, 'CLOUDFLARE_ACCOUNT_ID', accountId);
  }

  return wranglerEnv;
}

/**
 * Lib - Env File - Build Wrangler Dev Env.
 *
 * The Wrangler env for wrangler dev, which also stops Wrangler from binding the worker
 * .env, and the Cloudflare API token in it, into the local Worker. .dev.vars still works.
 *
 * @param {Record<string, string | undefined>} baseEnv - Base env.
 * @param {string | undefined}                 token   - Token.
 *
 * @returns {Record<string, string | undefined>}
 *
 * @since 0.0.0
 */
export function buildWranglerDevEnv(baseEnv, token) {
  return {
    ...buildWranglerEnv(baseEnv, token),
    CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'false',
  };
}
