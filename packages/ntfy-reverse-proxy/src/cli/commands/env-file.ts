import { randomBytes } from 'node:crypto';
import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import { Bootstrap } from '@cbnventures/nova/toolkit';

import { APP_NAME, DEFAULT_WORKER_FOLDER } from '../../lib/item.js';
import { LIB_REGEX_ENV_LINE, LIB_REGEX_ENV_TEMP_FILE, LIB_REGEX_LINE_BREAK } from '../../lib/regex.js';

import type {
  Cli_Commands_EnvFile_GetEnvFilePath_ConfigDir,
  Cli_Commands_EnvFile_GetEnvFilePath_Returns,
  Cli_Commands_EnvFile_IsEnvValueTail_Returns,
  Cli_Commands_EnvFile_IsEnvValueTail_Tail,
  Cli_Commands_EnvFile_IsEnvValueTail_TrimmedTail,
  Cli_Commands_EnvFile_MakePrivateDir_Current,
  Cli_Commands_EnvFile_MakePrivateDir_DirPath,
  Cli_Commands_EnvFile_MakePrivateDir_FirstCreated,
  Cli_Commands_EnvFile_MakePrivateDir_PrivateMode,
  Cli_Commands_EnvFile_MakePrivateDir_Returns,
  Cli_Commands_EnvFile_MakePrivateDir_Stop,
  Cli_Commands_EnvFile_ParseEnvContent_Content,
  Cli_Commands_EnvFile_ParseEnvContent_Entries,
  Cli_Commands_EnvFile_ParseEnvContent_Key,
  Cli_Commands_EnvFile_ParseEnvContent_Match,
  Cli_Commands_EnvFile_ParseEnvContent_Returns,
  Cli_Commands_EnvFile_ParseEnvContent_TrimmedLine,
  Cli_Commands_EnvFile_ParseEnvContent_Value,
  Cli_Commands_EnvFile_ParseEnvValue_Escaped,
  Cli_Commands_EnvFile_ParseEnvValue_Position,
  Cli_Commands_EnvFile_ParseEnvValue_RawValue,
  Cli_Commands_EnvFile_ParseEnvValue_Result,
  Cli_Commands_EnvFile_ParseEnvValue_Returns,
  Cli_Commands_EnvFile_ParseEnvValue_SingleQuoteEnd,
  Cli_Commands_EnvFile_ParseEnvValue_TrimmedValue,
  Cli_Commands_EnvFile_ReadEnvFileEntries_EnvFilePath,
  Cli_Commands_EnvFile_ReadEnvFileEntries_Returns,
  Cli_Commands_EnvFile_ReadEnvFileValue_EnvFilePath,
  Cli_Commands_EnvFile_ReadEnvFileValue_Key,
  Cli_Commands_EnvFile_ReadEnvFileValue_Returns,
  Cli_Commands_EnvFile_ReadEnvFileValue_Value,
  Cli_Commands_EnvFile_ReadEnvValue_ConfigDir,
  Cli_Commands_EnvFile_ReadEnvValue_EnvFilePath,
  Cli_Commands_EnvFile_ReadEnvValue_FileValue,
  Cli_Commands_EnvFile_ReadEnvValue_Key,
  Cli_Commands_EnvFile_ReadEnvValue_Returns,
  Cli_Commands_EnvFile_ReadEnvValue_ShellValue,
  Cli_Commands_EnvFile_StaleTempFileAgeMs,
  Cli_Commands_EnvFile_SweepStaleTempFiles_Cutoff,
  Cli_Commands_EnvFile_SweepStaleTempFiles_DirPath,
  Cli_Commands_EnvFile_SweepStaleTempFiles_Names,
  Cli_Commands_EnvFile_SweepStaleTempFiles_Pattern,
  Cli_Commands_EnvFile_SweepStaleTempFiles_Returns,
  Cli_Commands_EnvFile_SweepStaleTempFiles_TempPath,
  Cli_Commands_EnvFile_SweepStaleTempFiles_TempStats,
  Cli_Commands_EnvFile_WarnAboutSharedRootKey_EnvFilePath,
  Cli_Commands_EnvFile_WarnAboutSharedRootKey_Key,
  Cli_Commands_EnvFile_WarnAboutSharedRootKey_Returns,
  Cli_Commands_EnvFile_WarnAboutSharedRootKey_SharedEnvPath,
  Cli_Commands_EnvFile_WarnAboutSharedRootKey_WarningKey,
  Cli_Commands_EnvFile_WarnedSharedRootKeys,
  Cli_Commands_EnvFile_WriteEnvValue_ConfigDir,
  Cli_Commands_EnvFile_WriteEnvValue_Content,
  Cli_Commands_EnvFile_WriteEnvValue_EnvFilePath,
  Cli_Commands_EnvFile_WriteEnvValue_Key,
  Cli_Commands_EnvFile_WriteEnvValue_Line,
  Cli_Commands_EnvFile_WriteEnvValue_Regex,
  Cli_Commands_EnvFile_WriteEnvValue_Returns,
  Cli_Commands_EnvFile_WriteEnvValue_TemporaryPath,
  Cli_Commands_EnvFile_WriteEnvValue_Value,
} from '../../types/cli/commands/env-file.d.ts';

/**
 * CLI - Commands - Env File - Warned Shared Root Keys.
 *
 * Keys already reported by warnAboutSharedRootKey in this process, so a command
 * that reads the same key several times warns once.
 *
 * @since 2.7.0
 */
const warnedSharedRootKeys: Cli_Commands_EnvFile_WarnedSharedRootKeys = new Set();

/**
 * CLI - Commands - Env File - Get Env File Path.
 *
 * The .env file in the active config folder, the same folder as its
 * config.json, so each worker folder keeps its own secrets.
 *
 * @param {Cli_Commands_EnvFile_GetEnvFilePath_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_EnvFile_GetEnvFilePath_Returns}
 *
 * @since 2.7.0
 */
function getEnvFilePath(configDir: Cli_Commands_EnvFile_GetEnvFilePath_ConfigDir): Cli_Commands_EnvFile_GetEnvFilePath_Returns {
  return resolve(configDir, '.env');
}

/**
 * CLI - Commands - Env File - Stale Temp File Age Ms.
 *
 * How old a leftover temporary file must be before a later write removes it. A younger
 * one may belong to a write still running in another process, so it is left alone.
 *
 * @since 2.7.0
 */
const staleTempFileAgeMs: Cli_Commands_EnvFile_StaleTempFileAgeMs = 60 * 1000;

/**
 * CLI - Commands - Env File - Is Env Value Tail.
 *
 * Whether the text after a closing quote is empty or a comment, matching Nova's
 * Bootstrap.loadEnv, so a quoted value followed by stray text is rejected.
 *
 * @param {Cli_Commands_EnvFile_IsEnvValueTail_Tail} tail - Tail.
 *
 * @returns {Cli_Commands_EnvFile_IsEnvValueTail_Returns}
 *
 * @since 2.7.0
 */
function isEnvValueTail(tail: Cli_Commands_EnvFile_IsEnvValueTail_Tail): Cli_Commands_EnvFile_IsEnvValueTail_Returns {
  const trimmedTail: Cli_Commands_EnvFile_IsEnvValueTail_TrimmedTail = tail.trim();

  return trimmedTail === '' || trimmedTail.startsWith('#') === true;
}

/**
 * CLI - Commands - Env File - Parse Env Value.
 *
 * Unquotes one raw .env value like Nova's Bootstrap.loadEnv: double quotes unescape \\
 * and \", single quotes are literal, and an unquoted value is kept as written, "#" too.
 * An unterminated quote or text after the closing quote returns undefined.
 *
 * @param {Cli_Commands_EnvFile_ParseEnvValue_RawValue} rawValue - Raw value.
 *
 * @returns {Cli_Commands_EnvFile_ParseEnvValue_Returns}
 *
 * @since 2.7.0
 */
function parseEnvValue(rawValue: Cli_Commands_EnvFile_ParseEnvValue_RawValue): Cli_Commands_EnvFile_ParseEnvValue_Returns {
  const trimmedValue: Cli_Commands_EnvFile_ParseEnvValue_TrimmedValue = rawValue.trim();

  if (trimmedValue.startsWith('\'') === true) {
    const singleQuoteEnd: Cli_Commands_EnvFile_ParseEnvValue_SingleQuoteEnd = trimmedValue.indexOf('\'', 1);

    if (singleQuoteEnd < 0 || isEnvValueTail(trimmedValue.slice(singleQuoteEnd + 1)) === false) {
      return undefined;
    }

    return trimmedValue.slice(1, singleQuoteEnd);
  }

  if (trimmedValue.startsWith('"') === false) {
    return trimmedValue;
  }

  let result: Cli_Commands_EnvFile_ParseEnvValue_Result = '';
  let escaped: Cli_Commands_EnvFile_ParseEnvValue_Escaped = false;
  let position: Cli_Commands_EnvFile_ParseEnvValue_Position = 1;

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
 * CLI - Commands - Env File - Parse Env Content.
 *
 * Reads every KEY=value line of a .env file into a map, following Nova's Bootstrap.loadEnv:
 * blank, "#" and "export KEY=value" lines are skipped, a malformed value is skipped, and the
 * first valid line for a key wins.
 *
 * @param {Cli_Commands_EnvFile_ParseEnvContent_Content} content - Content.
 *
 * @returns {Cli_Commands_EnvFile_ParseEnvContent_Returns}
 *
 * @since 2.7.0
 */
function parseEnvContent(content: Cli_Commands_EnvFile_ParseEnvContent_Content): Cli_Commands_EnvFile_ParseEnvContent_Returns {
  const entries: Cli_Commands_EnvFile_ParseEnvContent_Entries = new Map();

  for (const line of content.split(LIB_REGEX_LINE_BREAK)) {
    const trimmedLine: Cli_Commands_EnvFile_ParseEnvContent_TrimmedLine = line.trim();

    if (trimmedLine === '' || trimmedLine.startsWith('#') === true) {
      continue;
    }

    const match: Cli_Commands_EnvFile_ParseEnvContent_Match = trimmedLine.match(LIB_REGEX_ENV_LINE);

    if (match === null) {
      continue;
    }

    const key: Cli_Commands_EnvFile_ParseEnvContent_Key = match[1] ?? '';
    const value: Cli_Commands_EnvFile_ParseEnvContent_Value = parseEnvValue(match[2] ?? '');

    if (value === undefined || entries.has(key) === true) {
      continue;
    }

    entries.set(key, value);
  }

  return entries;
}

/**
 * CLI - Commands - Env File - Read Env File Entries.
 *
 * Every key and value in one .env file, parsed the way Nova's Bootstrap.loadEnv
 * reads it, or an empty map when the file is missing.
 *
 * @param {Cli_Commands_EnvFile_ReadEnvFileEntries_EnvFilePath} envFilePath - Env file path.
 *
 * @returns {Cli_Commands_EnvFile_ReadEnvFileEntries_Returns}
 *
 * @since 2.7.0
 */
function readEnvFileEntries(envFilePath: Cli_Commands_EnvFile_ReadEnvFileEntries_EnvFilePath): Cli_Commands_EnvFile_ReadEnvFileEntries_Returns {
  if (existsSync(envFilePath) === false) {
    return new Map();
  }

  return parseEnvContent(readFileSync(envFilePath, 'utf-8'));
}

/**
 * CLI - Commands - Env File - Read Env File Value.
 *
 * Reads one non-empty value from a single .env file, parsed the way Nova's
 * Bootstrap.loadEnv reads it, or undefined when the file or the key is missing.
 *
 * @param {Cli_Commands_EnvFile_ReadEnvFileValue_EnvFilePath} envFilePath - Env file path.
 * @param {Cli_Commands_EnvFile_ReadEnvFileValue_Key}         key         - Key.
 *
 * @returns {Cli_Commands_EnvFile_ReadEnvFileValue_Returns}
 *
 * @since 2.7.0
 */
function readEnvFileValue(
  envFilePath: Cli_Commands_EnvFile_ReadEnvFileValue_EnvFilePath,
  key: Cli_Commands_EnvFile_ReadEnvFileValue_Key,
): Cli_Commands_EnvFile_ReadEnvFileValue_Returns {
  const value: Cli_Commands_EnvFile_ReadEnvFileValue_Value = readEnvFileEntries(envFilePath).get(key);

  return (value !== undefined && value !== '') ? value : undefined;
}

/**
 * CLI - Commands - Env File - Make Private Dir.
 *
 * Creates a folder, and any missing parents, readable only by its owner. Folders
 * that already exist keep their mode, so a folder the user chose is never changed.
 *
 * @param {Cli_Commands_EnvFile_MakePrivateDir_DirPath} dirPath - Dir path.
 *
 * @returns {Cli_Commands_EnvFile_MakePrivateDir_Returns}
 *
 * @since 2.7.0
 */
function makePrivateDir(dirPath: Cli_Commands_EnvFile_MakePrivateDir_DirPath): Cli_Commands_EnvFile_MakePrivateDir_Returns {
  const privateMode: Cli_Commands_EnvFile_MakePrivateDir_PrivateMode = parseInt('700', 8);
  const firstCreated: Cli_Commands_EnvFile_MakePrivateDir_FirstCreated = mkdirSync(dirPath, {
    recursive: true,
    mode: privateMode,
  });

  if (firstCreated === undefined) {
    return;
  }

  const stop: Cli_Commands_EnvFile_MakePrivateDir_Stop = resolve(firstCreated);
  let current: Cli_Commands_EnvFile_MakePrivateDir_Current = resolve(dirPath);

  // The mode above is narrowed by the umask only, never widened, but chmod makes each new folder exact.
  while (current !== stop && dirname(current) !== current) {
    chmodSync(current, privateMode);

    current = dirname(current);
  }

  chmodSync(stop, privateMode);

  return;
}

/**
 * CLI - Commands - Env File - Sweep Stale Temp Files.
 *
 * Removes temporary files left in a folder by an earlier interrupted write. Only regular
 * files whose names match our own temporary name and that are older than a minute go.
 *
 * @param {Cli_Commands_EnvFile_SweepStaleTempFiles_DirPath} dirPath - Dir path.
 * @param {Cli_Commands_EnvFile_SweepStaleTempFiles_Pattern} pattern - Pattern.
 *
 * @returns {Cli_Commands_EnvFile_SweepStaleTempFiles_Returns}
 *
 * @since 2.7.0
 */
function sweepStaleTempFiles(
  dirPath: Cli_Commands_EnvFile_SweepStaleTempFiles_DirPath,
  pattern: Cli_Commands_EnvFile_SweepStaleTempFiles_Pattern,
): Cli_Commands_EnvFile_SweepStaleTempFiles_Returns {
  let names: Cli_Commands_EnvFile_SweepStaleTempFiles_Names = [];

  try {
    names = readdirSync(dirPath);
  } catch {
    return;
  }

  const cutoff: Cli_Commands_EnvFile_SweepStaleTempFiles_Cutoff = Date.now() - staleTempFileAgeMs;

  for (const name of names) {
    if (pattern.test(name) === false) {
      continue;
    }

    const tempPath: Cli_Commands_EnvFile_SweepStaleTempFiles_TempPath = join(dirPath, name);

    try {
      const tempStats: Cli_Commands_EnvFile_SweepStaleTempFiles_TempStats = lstatSync(tempPath);

      if (tempStats.isFile() === true && tempStats['mtimeMs'] < cutoff) {
        rmSync(tempPath, { force: true });
      }
    } catch {
      // The sweep is a cleanup; a file another process removed first is not an error.
    }
  }

  return;
}

/**
 * CLI - Commands - Env File - Warn About Shared Root Key.
 *
 * Writes one line to stderr when a key missing from the active .env is still in the
 * shared root .env, which is no longer read for a worker, so the user can move it.
 *
 * @param {Cli_Commands_EnvFile_WarnAboutSharedRootKey_EnvFilePath} envFilePath - Env file path.
 * @param {Cli_Commands_EnvFile_WarnAboutSharedRootKey_Key}         key         - Key.
 *
 * @returns {Cli_Commands_EnvFile_WarnAboutSharedRootKey_Returns}
 *
 * @since 2.7.0
 */
function warnAboutSharedRootKey(
  envFilePath: Cli_Commands_EnvFile_WarnAboutSharedRootKey_EnvFilePath,
  key: Cli_Commands_EnvFile_WarnAboutSharedRootKey_Key,
): Cli_Commands_EnvFile_WarnAboutSharedRootKey_Returns {
  let sharedEnvPath: Cli_Commands_EnvFile_WarnAboutSharedRootKey_SharedEnvPath = '';

  try {
    sharedEnvPath = join(dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER)), '.env');
  } catch {
    return;
  }

  const warningKey: Cli_Commands_EnvFile_WarnAboutSharedRootKey_WarningKey = `${envFilePath}\0${key}`;

  if (
    resolve(sharedEnvPath) === resolve(envFilePath)
    || warnedSharedRootKeys.has(warningKey) === true
    || readEnvFileValue(sharedEnvPath, key) === undefined
  ) {
    return;
  }

  warnedSharedRootKeys.add(warningKey);

  // stderr keeps command output clean for scripts.
  process.stderr.write(`${key} is in "${sharedEnvPath}", which isn't read for this Worker anymore. Move it into "${envFilePath}".\n`);

  return;
}

/**
 * CLI - Commands - Env File - Read Env Value.
 *
 * Reads one value from the .env beside the active config.json, and only then from
 * the shell environment, or undefined when absent. No other .env file is read.
 *
 * @param {Cli_Commands_EnvFile_ReadEnvValue_Key}       key       - Key.
 * @param {Cli_Commands_EnvFile_ReadEnvValue_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_EnvFile_ReadEnvValue_Returns}
 *
 * @since 2.7.0
 */
function readEnvValue(
  key: Cli_Commands_EnvFile_ReadEnvValue_Key,
  configDir: Cli_Commands_EnvFile_ReadEnvValue_ConfigDir,
): Cli_Commands_EnvFile_ReadEnvValue_Returns {
  const envFilePath: Cli_Commands_EnvFile_ReadEnvValue_EnvFilePath = getEnvFilePath(configDir);
  const fileValue: Cli_Commands_EnvFile_ReadEnvValue_FileValue = readEnvFileValue(envFilePath, key);

  if (fileValue !== undefined) {
    return fileValue;
  }

  warnAboutSharedRootKey(envFilePath, key);

  const shellValue: Cli_Commands_EnvFile_ReadEnvValue_ShellValue = process.env[key];

  return (shellValue !== undefined && shellValue.trim() !== '') ? shellValue.trim() : undefined;
}

/**
 * CLI - Commands - Env File - Write Env Value.
 *
 * Sets one value in the .env beside the active config.json through an owner-only temporary
 * file renamed into place, so it is never half written or readable by others. A missing
 * folder is created owner-only, and stale temporary files are swept first.
 *
 * @param {Cli_Commands_EnvFile_WriteEnvValue_Key}       key       - Key.
 * @param {Cli_Commands_EnvFile_WriteEnvValue_Value}     value     - Value.
 * @param {Cli_Commands_EnvFile_WriteEnvValue_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_EnvFile_WriteEnvValue_Returns}
 *
 * @since 2.7.0
 */
function writeEnvValue(
  key: Cli_Commands_EnvFile_WriteEnvValue_Key,
  value: Cli_Commands_EnvFile_WriteEnvValue_Value,
  configDir: Cli_Commands_EnvFile_WriteEnvValue_ConfigDir,
): Cli_Commands_EnvFile_WriteEnvValue_Returns {
  makePrivateDir(configDir);

  sweepStaleTempFiles(configDir, LIB_REGEX_ENV_TEMP_FILE);

  const envFilePath: Cli_Commands_EnvFile_WriteEnvValue_EnvFilePath = getEnvFilePath(configDir);
  const line: Cli_Commands_EnvFile_WriteEnvValue_Line = `${key}=${value}`;
  let content: Cli_Commands_EnvFile_WriteEnvValue_Content = `${line}\n`;

  if (existsSync(envFilePath) === true) {
    content = readFileSync(envFilePath, 'utf-8');

    const regex: Cli_Commands_EnvFile_WriteEnvValue_Regex = new RegExp(`^[ \\t]*${key}=.*$`, 'm');

    if (regex.test(content) === true) {
      // A function replacer keeps "$&" or "$1" in the value literal.
      content = content.replace(regex, () => line);
    } else {
      content = [
        content.trimEnd(),
        line,
        '',
      ].join('\n');
    }
  }

  const temporaryPath: Cli_Commands_EnvFile_WriteEnvValue_TemporaryPath = join(dirname(envFilePath), `.env.${randomBytes(6).toString('hex')}.tmp`);

  try {
    writeFileSync(temporaryPath, content, {
      mode: parseInt('600', 8),
      flag: 'wx',
    });

    // The mode above is narrowed by the umask only, never widened, but chmod makes it exact.
    chmodSync(temporaryPath, parseInt('600', 8));

    renameSync(temporaryPath, envFilePath);
  } catch (error) {
    rmSync(temporaryPath, { force: true });

    throw error;
  }

  return;
}

export {
  getEnvFilePath,
  makePrivateDir,
  readEnvFileEntries,
  readEnvValue,
  sweepStaleTempFiles,
  writeEnvValue,
};
