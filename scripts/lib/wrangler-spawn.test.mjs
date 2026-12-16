import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import {
  buildWranglerSpawn,
  buildWranglerTailSpawn,
  resolveWranglerCliPath,
} from './wrangler-spawn.mjs';

/**
 * Lib - Wrangler Spawn - Wrangler Spawn.
 *
 * Wrangler starts beside the chosen wrangler.toml, or in the tail's throwaway folder,
 * as the package's pinned Wrangler through Node, never through npx, which could
 * download a different version.
 *
 * @since 0.0.0
 */
describe('Wrangler spawn', () => {
  const configPath = join('/', 'config', 'ntfy-reverse-proxy', 'alpha', 'wrangler.toml');
  const env = { CLOUDFLARE_API_TOKEN: 'worker-token' };

  it('resolves the Wrangler CLI installed for the package', () => {
    const packageJsonPath = fileURLToPath(new URL('../../packages/ntfy-reverse-proxy/package.json', import.meta.url));
    const cliPath = resolveWranglerCliPath();

    expect(cliPath).toBe(createRequire(packageJsonPath).resolve('wrangler'));

    expect(existsSync(cliPath)).toBe(true);

    expect(cliPath).toContain(join('node_modules', 'wrangler'));

    expect(JSON.parse(readFileSync(join(cliPath, '..', '..', 'package.json'), 'utf-8'))['name']).toBe('wrangler');

    return;
  });

  it('runs the local Wrangler with Node beside wrangler.toml', () => {
    const spawnPlan = buildWranglerSpawn([
      'dev',
      '--inspector-port=0',
    ], configPath, env);

    expect(spawnPlan['command']).toBe(process.execPath);

    expect(spawnPlan['args']).toEqual([
      resolveWranglerCliPath(),
      'dev',
      '--inspector-port=0',
    ]);

    expect(spawnPlan['options']).toEqual({
      cwd: join('/', 'config', 'ntfy-reverse-proxy', 'alpha'),
      env,
      stdio: 'inherit',
    });

    expect(spawnPlan['options']['cwd']).not.toBe(process.cwd());

    return;
  });

  it('runs wrangler tail with Node in the throwaway folder', () => {
    const tailDir = join('/', 'tmp', 'nrp-tail-abc123');
    const tailEnv = {
      CLOUDFLARE_API_TOKEN: 'worker-token',
      CLOUDFLARE_ACCOUNT_ID: 'account-id',
    };
    const spawnPlan = buildWranglerTailSpawn(tailDir, tailEnv);

    expect(spawnPlan['command']).toBe(process.execPath);

    expect(spawnPlan['args']).toEqual([
      resolveWranglerCliPath(),
      'tail',
      '--format',
      'json',
    ]);

    expect(spawnPlan['options']).toEqual({
      cwd: tailDir,
      env: tailEnv,
      stdio: [
        'ignore',
        'pipe',
        'pipe',
      ],
    });

    return;
  });

  it('never starts npx or a shell', () => {
    const plans = [
      buildWranglerSpawn(['dev'], configPath, env),
      buildWranglerTailSpawn(join('/', 'tmp', 'nrp-tail-abc123'), env),
    ];

    plans.forEach((spawnPlan) => {
      expect(spawnPlan['command']).not.toContain('npx');

      expect(spawnPlan['args']).not.toContain('npx');

      expect(spawnPlan['options']).not.toHaveProperty('shell');

      return;
    });

    return;
  });

  return;
});
