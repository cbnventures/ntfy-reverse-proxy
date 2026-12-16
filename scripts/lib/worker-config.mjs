import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

/**
 * Lib - Worker Config - Config File Name.
 *
 * The file each worker folder, the shared folder, the working directory, or
 * the project root holds when it configures a Worker.
 *
 * @since 0.0.0
 */
const CONFIG_FILE_NAME = 'config.json';

/**
 * Lib - Worker Config - Worker Folder Name Rule.
 *
 * The same plain-words rule the CLI shows for a bad worker folder name, kept
 * equal to the CLI's text by a test.
 *
 * @since 0.0.0
 */
export const WORKER_FOLDER_NAME_RULE = 'Use 1 to 64 lowercase letters, digits, hyphens, or underscores, starting with a letter or digit. Windows reserved names such as "con" or "nul" aren\'t allowed.';

/**
 * Lib - Worker Config - Config Args.
 *
 * The config choice read from the command line: a worker folder name, a
 * config.json path, or neither.
 *
 * @typedef {{ worker?: string, config?: string }} ConfigArgs
 *
 * @since 0.0.0
 */

/**
 * Lib - Worker Config - Bootstrap Like.
 *
 * The Nova Bootstrap helpers the selection needs, passed in so the scripts
 * load Nova behind their own guarded import.
 *
 * @typedef {Pick<typeof import('@cbnventures/nova/toolkit').Bootstrap, 'getConfigSubdirPath' | 'isValidConfigSubdirName' | 'resolveFileDirs'>} BootstrapLike
 *
 * @since 0.0.0
 */

/**
 * Lib - Worker Config - Parse Config Args.
 *
 * Reads --worker/-w and --config/-c, with the value as the next argument or
 * after "=", and rejects anything else so a typo never runs the wrong Worker.
 *
 * @param {string[]} args - Args.
 *
 * @returns {ConfigArgs}
 *
 * @since 0.0.0
 */
export function parseConfigArgs(args) {
  const parsed = /** @type {ConfigArgs} */ ({});

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index] ?? '';
    const equalsIndex = arg.indexOf('=');
    const flag = (arg.startsWith('--') === true && equalsIndex !== -1) ? arg.slice(0, equalsIndex) : arg;

    let key = /** @type {'worker' | 'config' | undefined} */ (undefined);

    if (flag === '--worker' || flag === '-w') {
      key = 'worker';
    } else if (flag === '--config' || flag === '-c') {
      key = 'config';
    }

    if (key === undefined) {
      throw new Error(`Unknown option "${arg}". Use "--worker <name>" or "--config <path>".`);
    }

    let value = '';

    if (flag !== arg) {
      value = arg.slice(equalsIndex + 1);
    } else {
      value = args[index + 1] ?? '';
      index += 1;
    }

    if (value.trim() === '' || value.startsWith('-') === true) {
      throw new Error(`"${flag}" needs a value.`);
    }

    Reflect.set(parsed, key, value.trim());
  }

  return parsed;
}

/**
 * Lib - Worker Config - Find Config Paths.
 *
 * Lists every config.json the CLI would consider, in the CLI's order: working
 * directory, project root, shared folder, then worker folders by name.
 *
 * @param {BootstrapLike} bootstrap - Bootstrap.
 * @param {string}        appName   - App name.
 *
 * @returns {string[]}
 *
 * @since 0.0.0
 */
export function findConfigPaths(bootstrap, appName) {
  return bootstrap.resolveFileDirs(appName, CONFIG_FILE_NAME, [
    'cwd',
    'project-root',
    'config-dir',
    'config-subdirs',
  ]).map((directory) => join(directory, CONFIG_FILE_NAME));
}

/**
 * Lib - Worker Config - Select Config Path.
 *
 * Picks config.json the way the CLI does: --config wins, then --worker, then
 * the first one found. Returns undefined when nothing exists.
 *
 * @param {BootstrapLike} bootstrap - Bootstrap.
 * @param {string}        appName   - App name.
 * @param {ConfigArgs}    options   - Options.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
export function selectConfigPath(bootstrap, appName, options) {
  if (options.config !== undefined && options.config.trim() !== '') {
    const configPath = resolve(options.config);

    if (existsSync(configPath) === false) {
      throw new Error(`No config.json at "${configPath}".`);
    }

    return configPath;
  }

  if (options.worker !== undefined && options.worker.trim() !== '') {
    if (bootstrap.isValidConfigSubdirName(options.worker) === false) {
      throw new Error(`Invalid worker folder name "${options.worker}". ${WORKER_FOLDER_NAME_RULE}`);
    }

    const configPath = join(bootstrap.getConfigSubdirPath(appName, options.worker), CONFIG_FILE_NAME);

    if (existsSync(configPath) === false) {
      throw new Error(`Worker folder "${options.worker}" does not exist. Run "npx ${appName} worker list".`);
    }

    return configPath;
  }

  return findConfigPaths(bootstrap, appName)[0];
}
