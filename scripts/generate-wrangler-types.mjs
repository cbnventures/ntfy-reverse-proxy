import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { trimLineEnds } from './lib/line-endings.mjs';
import {
  pointDurableObjectsAtSource,
  runWithWranglerConfig,
  stripGlobalProps,
} from './lib/wrangler-types.mjs';

/**
 * Generate Wrangler Types - Project Root.
 *
 * Absolute path to the repository root, resolved one level up from this
 * script's own directory so every other path anchors to it.
 *
 * @since 2.0.0
 */
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Generate Wrangler Types - Package Dir.
 *
 * Absolute path to the worker package directory that wrangler runs inside so
 * the generated declaration file lands beside its source.
 *
 * @since 2.0.0
 */
const packageDir = resolve(projectRoot, 'packages', 'ntfy-reverse-proxy');

/**
 * Generate Wrangler Types - Output File.
 *
 * Absolute path to the generated worker-configuration.d.ts that the strip step
 * post-processes and every check consumes.
 *
 * @since 2.0.0
 */
const outputFile = resolve(packageDir, 'worker-configuration.d.ts');

/**
 * Generate Wrangler Types - Local Config.
 *
 * Candidate path for a workspace-local gitignored wrangler.toml file.
 * Checked before the monorepo root so package settings take precedence.
 *
 * @since 0.0.0
 */
const localConfig = resolve(packageDir, 'wrangler.toml');

/**
 * Generate Wrangler Types - Root Config.
 *
 * Candidate path for a monorepo-root gitignored wrangler.toml file.
 * Used as a fallback when no workspace-local wrangler.toml is present.
 *
 * @since 2.0.0
 */
const rootConfig = resolve(projectRoot, 'wrangler.toml');

/**
 * Generate Wrangler Types - Generate Wrangler Types.
 *
 * Generates Cloudflare Workers runtime type definitions from wrangler.toml,
 * synthesizing a temporary fallback config in os.tmpdir() when none exists so
 * worker-configuration.d.ts never needs to be committed to Git.
 *
 * @returns {void}
 *
 * @since 2.0.0
 */
function generateWranglerTypes() {
  runWithWranglerConfig(localConfig, rootConfig, (wranglerConfig, usedFallback) => {
    if (usedFallback === true) {
      process.stdout.write('generate-wrangler-types: wrangler.toml not found. Generating worker-configuration.d.ts from temporary CI fallback config ...\n');
    } else {
      process.stdout.write('generate-wrangler-types: Regenerating worker-configuration.d.ts from wrangler.toml ...\n');
    }

    const wranglerPath = createRequire(resolve(packageDir, 'package.json')).resolve('wrangler');
    const result = spawnSync(process.execPath, [
      wranglerPath,
      'types',
      '--config',
      wranglerConfig,
      '--strict-vars=false',
      outputFile,
    ], {
      cwd: packageDir,
      stdio: 'inherit',
    });

    if (result['status'] !== 0) {
      process.exitCode = result['status'] ?? 1;

      return;
    }

    const rawContent = readFileSync(outputFile, 'utf-8');
    const afterGlobalProps = stripGlobalProps(rawContent);
    const afterDurableObjects = pointDurableObjectsAtSource(afterGlobalProps);
    const finalContent = trimLineEnds(afterDurableObjects);

    if (finalContent !== rawContent) {
      writeFileSync(outputFile, finalContent, 'utf-8');
    }

    if (afterGlobalProps !== rawContent) {
      process.stdout.write('generate-wrangler-types: Stripped GlobalProps interface (references build output).\n');
    }

    if (afterDurableObjects !== afterGlobalProps) {
      process.stdout.write('generate-wrangler-types: Pointed Durable Object types at the Worker source (generated entry is gitignored).\n');
    }

    if (finalContent !== afterDurableObjects) {
      process.stdout.write('generate-wrangler-types: Stripped trailing whitespace.\n');
    }

    process.stdout.write('generate-wrangler-types: Done.\n');

    return;
  });

  return;
}

generateWranglerTypes();
