import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';

import {
  buildFallbackWranglerToml,
  postProcessWranglerTypes,
  resolveWranglerConfigPath,
  runWithWranglerConfig,
} from './wrangler-types.mjs';

/**
 * Lib - Wrangler Types - Wrangler Types.
 *
 * Ensures CI type generation synthesizes a minimal wrangler.toml with all
 * required Worker bindings when no local config exists and cleans up its
 * temporary directory afterwards.
 *
 * @since 0.0.0
 */
describe('Wrangler types', () => {
  const createdDirs = Array.from({ length: 0 }, () => '');

  afterEach(() => {
    while (createdDirs.length > 0) {
      const dir = createdDirs.pop();

      if (dir !== undefined) {
        rmSync(dir, {
          force: true,
          recursive: true,
        });
      }
    }

    return;
  });

  it('builds a fallback wrangler.toml containing KV and DELIVERY_OUTBOX bindings', () => {
    const toml = buildFallbackWranglerToml();

    expect(toml).toContain('name = "ntfy-reverse-proxy"');

    expect(toml).toContain('compatibility_date = ');

    expect(toml).toContain('name = "DELIVERY_OUTBOX"');

    expect(toml).toContain('class_name = "DeliveryOutbox"');

    expect(toml).toContain('new_sqlite_classes = ["DeliveryOutbox"]');

    expect(toml).toContain('binding = "KV"');

    return;
  });

  it('prefers package-local wrangler.toml over root wrangler.toml', () => {
    const tempRoot = mkdtempSync(join(tmpdir(), 'nrp-wrangler-resolve-'));

    createdDirs.push(tempRoot);

    const localConfig = join(tempRoot, 'package-wrangler.toml');
    const rootConfig = join(tempRoot, 'root-wrangler.toml');

    expect(resolveWranglerConfigPath(localConfig, rootConfig)).toBeUndefined();

    writeFileSync(rootConfig, 'name = "root"\n', 'utf-8');

    expect(resolveWranglerConfigPath(localConfig, rootConfig)).toBe(rootConfig);

    writeFileSync(localConfig, 'name = "local"\n', 'utf-8');

    expect(resolveWranglerConfigPath(localConfig, rootConfig)).toBe(localConfig);

    return;
  });

  it('creates a temporary wrangler.toml when none exists and cleans it up after running', () => {
    const tempRoot = mkdtempSync(join(tmpdir(), 'nrp-wrangler-fallback-'));

    createdDirs.push(tempRoot);

    let capturedConfigPath = '';
    let capturedConfigContent = '';

    runWithWranglerConfig(
      join(tempRoot, 'missing-local.toml'),
      join(tempRoot, 'missing-root.toml'),
      (configPath, usedFallback) => {
        capturedConfigPath = configPath;
        capturedConfigContent = readFileSync(configPath, 'utf-8');

        expect(usedFallback).toBe(true);

        expect(existsSync(configPath)).toBe(true);

        return;
      },
    );

    expect(capturedConfigPath).not.toBe('');

    expect(capturedConfigContent).toContain('name = "DELIVERY_OUTBOX"');

    expect(capturedConfigContent).toContain('binding = "KV"');

    expect(existsSync(capturedConfigPath)).toBe(false);

    return;
  });

  it('cleans up the temporary directory even when the callback throws', () => {
    const tempRoot = mkdtempSync(join(tmpdir(), 'nrp-wrangler-throw-'));

    createdDirs.push(tempRoot);

    let capturedConfigPath = '';

    expect(() => {
      runWithWranglerConfig(
        join(tempRoot, 'missing-local.toml'),
        join(tempRoot, 'missing-root.toml'),
        (configPath) => {
          capturedConfigPath = configPath;

          if (capturedConfigPath.length > 0) {
            throw new Error('wrangler failed');
          }

          return;
        },
      );

      return;
    }).toThrow('wrangler failed');

    expect(capturedConfigPath).not.toBe('');

    expect(existsSync(capturedConfigPath)).toBe(false);

    return;
  });

  it('uses an existing local wrangler.toml without creating or deleting it', () => {
    const tempRoot = mkdtempSync(join(tmpdir(), 'nrp-wrangler-existing-'));

    createdDirs.push(tempRoot);

    const existingConfig = join(tempRoot, 'wrangler.toml');

    writeFileSync(existingConfig, 'name = "custom"\n', 'utf-8');

    runWithWranglerConfig(
      join(tempRoot, 'missing-local.toml'),
      existingConfig,
      (configPath, usedFallback) => {
        expect(usedFallback).toBe(false);

        expect(configPath).toBe(existingConfig);

        return;
      },
    );

    expect(existsSync(existingConfig)).toBe(true);

    return;
  });

  it('strips GlobalProps, rewrites Durable Object imports, and trims trailing whitespace', () => {
    const raw = [
      'declare namespace Cloudflare {',
      '\tinterface Env {}',
      '\tinterface GlobalProps {',
      '\t\tmainModule: typeof import("./build/worker/index");',
      '\t}',
      '}',
      'type Outbox = DurableObjectNamespace<import("../../.wrangler/ntfy-reverse-proxy/worker").DeliveryOutbox>;  ',
      '',
    ].join('\n');

    const processed = postProcessWranglerTypes(raw);

    expect(processed).not.toContain('interface GlobalProps');

    expect(processed).toContain('import("./src/worker/index").DeliveryOutbox');

    expect(processed).not.toContain('  \n');

    return;
  });

  return;
});
