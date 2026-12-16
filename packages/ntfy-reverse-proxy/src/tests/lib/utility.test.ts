import { describe, expect, it } from 'vitest';

import { stripControlCharacters } from '../../lib/utility.js';

import type { Tests_Lib_Utility_StripControlCharacters_RemovesTerminalControlCharacters_Text } from '../../types/tests/lib/utility.test.d.ts';

/**
 * Tests - Lib - Utility - Strip Control Characters.
 *
 * @since 2.7.0
 */
describe('stripControlCharacters', () => {
  it('removes terminal control characters', () => {
    const text: Tests_Lib_Utility_StripControlCharacters_RemovesTerminalControlCharacters_Text = stripControlCharacters('Team\u001b[31m B\u0007\u009b');

    expect(text).toBe('Team[31m B');

    return;
  });

  return;
});
