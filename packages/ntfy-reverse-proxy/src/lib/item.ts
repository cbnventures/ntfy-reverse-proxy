import type { Lib_Item_LegacyRootConfigEntries } from '../types/lib/item.d.ts';

/**
 * Lib - Item - App Name.
 *
 * Application identifier used for resolving the XDG
 * config directory, named worker folders, and environment file paths.
 *
 * @since 2.0.0
 */
const APP_NAME = 'ntfy-reverse-proxy';

/**
 * Lib - Item - Config File Name.
 *
 * Standard gitignored configuration filename stored in the working directory,
 * XDG root config folder, or named per-worker XDG subfolders.
 *
 * @since 2.7.0
 */
const CONFIG_FILE_NAME = 'config.json';

/**
 * Lib - Item - Default Worker Folder.
 *
 * Default named XDG worker subdirectory used when seeding first-run configs
 * or migrating legacy un-namespaced root files.
 *
 * @since 2.7.0
 */
const DEFAULT_WORKER_FOLDER = 'default';

/**
 * Lib - Item - Legacy Root Config Entries.
 *
 * Root-level files and directories moved into a named worker subdirectory
 * when migrating legacy un-namespaced XDG configurations.
 *
 * @since 2.7.0
 */
const legacyRootConfigEntries: Lib_Item_LegacyRootConfigEntries = [
  CONFIG_FILE_NAME,
  '.env',
  'wrangler.toml',
  '.wrangler',
];

/**
 * Lib - Item - Secret Path Prefix.
 *
 * Fixed folder every secret path sits under, so a single WAF rule
 * can let secret paths through without listing the secrets.
 *
 * @since 2.6.1
 */
const SECRET_PATH_PREFIX = '/inbound/';

/**
 * Lib - Item - Worker Folder Name Rule.
 *
 * Plain-language rule shown when a worker folder name is rejected, matching
 * the 64-character limit and Windows reserved names that Nova Bootstrap enforces.
 *
 * @since 2.7.0
 */
const workerFolderNameRule = 'Use 1 to 64 lowercase letters, digits, hyphens, or underscores, starting with a letter or digit. Windows reserved names such as "con" or "nul" aren\'t allowed.';

export {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  legacyRootConfigEntries,
  SECRET_PATH_PREFIX,
  workerFolderNameRule,
};
