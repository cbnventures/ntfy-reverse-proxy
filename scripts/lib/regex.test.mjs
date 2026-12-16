import { describe, expect, it } from 'vitest';

import { PATTERN_ENV_LINE, PATTERN_LINE_BREAK } from './regex.mjs';

/**
 * Lib - Regex - Regex.
 *
 * Wrangler output read by tail-logs may use CRLF on Windows, so the line break
 * pattern must split both endings without leaving a carriage return behind.
 *
 * @since 0.0.0
 */
describe('Regex', () => {
  it('splits LF and CRLF output into the same lines', () => {
    const lines = [
      '{"a":1}',
      '{"b":2}',
      '',
    ];

    expect(lines.join('\r\n').split(PATTERN_LINE_BREAK)).toEqual(lines);

    expect(lines.join('\n').split(PATTERN_LINE_BREAK)).toEqual(lines);

    return;
  });

  it('matches an env line only when the key starts the line', () => {
    expect('# CLOUDFLARE_API_TOKEN=commented'.match(PATTERN_ENV_LINE)).toBeNull();

    expect('export CLOUDFLARE_API_TOKEN=exported'.match(PATTERN_ENV_LINE)).toBeNull();

    const lookAlike = 'OLD_CLOUDFLARE_API_TOKEN=stale'.match(PATTERN_ENV_LINE);

    expect((lookAlike === null) ? undefined : lookAlike[1]).toBe('OLD_CLOUDFLARE_API_TOKEN');

    const realLines = [
      '# CLOUDFLARE_API_TOKEN=commented',
      'OLD_CLOUDFLARE_API_TOKEN=stale',
      'CLOUDFLARE_API_TOKEN="real-token"',
      '',
    ].join('\r\n').split(PATTERN_LINE_BREAK).map((line) => line.match(PATTERN_ENV_LINE)).filter((match) => match !== null && match[1] === 'CLOUDFLARE_API_TOKEN');

    expect(realLines.length).toBe(1);

    expect((realLines[0] === null || realLines[0] === undefined) ? undefined : realLines[0][2]).toBe('"real-token"');

    return;
  });

  return;
});
