/**
 * Lib - Regex - Pattern Env Line.
 *
 * Matches one KEY=value line of a .env file, the same pattern Nova's
 * Bootstrap.loadEnv uses, so "export KEY=value" lines never match.
 *
 * @since 0.0.0
 */
export const PATTERN_ENV_LINE = /^([A-Z_][A-Z0-9_]*)=([\s\S]*)$/;

/**
 * Lib - Regex - Pattern Line Break.
 *
 * Matches an LF or CRLF line break so streamed wrangler output splits into
 * clean lines whichever line endings the platform writes.
 *
 * @since 0.0.0
 */
export const PATTERN_LINE_BREAK = /\r?\n/;

/**
 * Lib - Regex - Pattern Plain Command Argument.
 *
 * Matches a command argument made only of word characters and the flag, path,
 * and name punctuation that the Windows command shell reads literally.
 *
 * @since 0.0.0
 */
export const PATTERN_PLAIN_COMMAND_ARGUMENT = /^[\w./:=@-]+$/;

/**
 * Lib - Regex - Pattern Temp File Random Part.
 *
 * Matches the 12 hex characters writePrivateFile puts in its temporary file
 * names, so the stale temp sweep only ever removes its own leftovers.
 *
 * @since 0.0.0
 */
export const PATTERN_TEMP_FILE_RANDOM_PART = /^[0-9a-f]{12}$/;

/**
 * Lib - Regex - Pattern Cloudflare Account ID.
 *
 * Matches a Cloudflare account ID, 32 hexadecimal characters, so a configured
 * CLOUDFLARE_ACCOUNT_ID is checked before tail uses it.
 *
 * @since 0.0.0
 */
export const PATTERN_CLOUDFLARE_ACCOUNT_ID = /^[0-9a-fA-F]{32}$/;

/**
 * Lib - Regex - Pattern Control Character.
 *
 * Matches one C0 control, DEL, or C1 control character, so account names from
 * Cloudflare print as plain text.
 *
 * @since 0.0.0
 */
export const PATTERN_CONTROL_CHARACTER = /[\u0000-\u001f\u007f-\u009f]/;
