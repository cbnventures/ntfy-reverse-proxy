import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import {
  getConfigSamplePath,
  getPackageRoot,
  getPackageVersion,
  getWorkerEntryPath,
  getWranglerCliPath,
} from '../../lib/package-runtime.js';

import type {
  Tests_Lib_PackageRuntime_ExpectedRoot,
  Tests_Lib_PackageRuntime_GetConfigSamplePath_FindsASampleConfigTheCommandLineCanCopy_SamplePath,
  Tests_Lib_PackageRuntime_GetPackageRoot_FindsTheFolderThatHoldsThePackageManifest_PackageRoot,
  Tests_Lib_PackageRuntime_GetPackageVersion_ReadsTheVersionFromThePackageManifest_Manifest,
  Tests_Lib_PackageRuntime_GetPackageVersion_ReadsTheVersionFromThePackageManifest_Version,
  Tests_Lib_PackageRuntime_GetWorkerEntryPath_PointsAtTheWorkerEntryNextToTheLibraryFolder_WorkerEntryPath,
  Tests_Lib_PackageRuntime_GetWranglerCliPath_ResolvesTheInstalledWranglerPackage_WranglerCliPath,
} from '../../types/tests/lib/package-runtime.test.d.ts';

/**
 * Tests - Lib - Package Runtime - Expected Root.
 *
 * The package folder these tests run from, which holds the "src/tests/lib" folder of this file.
 *
 * @since 2.6.3
 */
const expectedRoot: Tests_Lib_PackageRuntime_ExpectedRoot = dirname(dirname(dirname(dirname(fileURLToPath(import.meta.url)))));

/**
 * Tests - Lib - Package Runtime - Get Package Root.
 *
 * @since 2.6.3
 */
describe('getPackageRoot', () => {
  it('finds the folder that holds the package manifest', () => {
    const packageRoot: Tests_Lib_PackageRuntime_GetPackageRoot_FindsTheFolderThatHoldsThePackageManifest_PackageRoot = getPackageRoot();

    expect(packageRoot).toBe(expectedRoot);

    expect(existsSync(`${packageRoot}/package.json`)).toBe(true);

    return;
  });

  return;
});

/**
 * Tests - Lib - Package Runtime - Get Package Version.
 *
 * @since 2.6.3
 */
describe('getPackageVersion', () => {
  it('reads the version from the package manifest', () => {
    const manifest: Tests_Lib_PackageRuntime_GetPackageVersion_ReadsTheVersionFromThePackageManifest_Manifest = JSON.parse(readFileSync(`${expectedRoot}/package.json`, 'utf-8'));
    const version: Tests_Lib_PackageRuntime_GetPackageVersion_ReadsTheVersionFromThePackageManifest_Version = getPackageVersion();

    expect(version).toBe(manifest['version']);

    return;
  });

  return;
});

/**
 * Tests - Lib - Package Runtime - Get Config Sample Path.
 *
 * @since 2.6.3
 */
describe('getConfigSamplePath', () => {
  it('finds a sample config the command line can copy', () => {
    const samplePath: Tests_Lib_PackageRuntime_GetConfigSamplePath_FindsASampleConfigTheCommandLineCanCopy_SamplePath = getConfigSamplePath();

    expect(basename(samplePath)).toBe('config.sample.json');

    expect(existsSync(samplePath)).toBe(true);

    return;
  });

  return;
});

/**
 * Tests - Lib - Package Runtime - Get Worker Entry Path.
 *
 * @since 2.6.3
 */
describe('getWorkerEntryPath', () => {
  it('points at the worker entry next to the library folder', () => {
    const workerEntryPath: Tests_Lib_PackageRuntime_GetWorkerEntryPath_PointsAtTheWorkerEntryNextToTheLibraryFolder_WorkerEntryPath = getWorkerEntryPath();

    expect(workerEntryPath).toBe(`${expectedRoot}/src/worker/index.ts`);

    return;
  });

  return;
});

/**
 * Tests - Lib - Package Runtime - Get Wrangler CLI Path.
 *
 * @since 2.6.3
 */
describe('getWranglerCliPath', () => {
  it('resolves the installed wrangler package', () => {
    const wranglerCliPath: Tests_Lib_PackageRuntime_GetWranglerCliPath_ResolvesTheInstalledWranglerPackage_WranglerCliPath = getWranglerCliPath();

    expect(wranglerCliPath).toContain('wrangler');

    expect(existsSync(wranglerCliPath)).toBe(true);

    return;
  });

  return;
});
