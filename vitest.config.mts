import {
  VitestCoverage,
  VitestReporters,
} from '@cbnventures/nova/toolkit';
import { defineConfig } from 'vitest/config';

/**
 * Vitest Configuration.
 *
 * Wires root-owned conformance tests while each workspace retains its own
 * independently configured test suite.
 *
 * @since 1.0.0
 */
export default defineConfig({
  test: {
    setupFiles: ['./tests/setup.ts'],
    include: [
      'scripts/**/*.test.mjs',
      'tests/**/*.test.ts',
    ],
    exclude: [
      'apps/**',
      'packages/**',
      '**/node_modules/**',
    ],
    globals: false,
    reporters: VitestReporters.options(),
    testTimeout: 30000, // 30 seconds.
    coverage: VitestCoverage.options(),
  },
});
