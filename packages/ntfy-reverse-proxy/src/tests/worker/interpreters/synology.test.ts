import { describe, expect, it } from 'vitest';

import { synologyInterpreter } from '../../../worker/interpreters/synology.js';

import type {
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_AddsSynologyTag_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_DecodesABinaryBodyAsPlainText_Encoded,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_DecodesABinaryBodyAsPlainText_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_EnablesMarkdown_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_FallsBackToTheHostDateAndTimeFieldsWhenThereIsNoPrefix_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_GuessesThePriorityFromTheMessageWhenNoSeverityIsSent_Priorities,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_HandlesJSONSynologyWebhookWithKnownFields_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_HandlesPlainTextSynologyWebhook_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_LeavesOutTheDsmButtonWhenTheLinkIsNotAWebAddress_BrokenResult,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_LeavesOutTheDsmButtonWhenTheLinkIsNotAWebAddress_FtpResult,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_MapsSeverityToNtfyPriority_Error,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_MapsSeverityToNtfyPriority_Info,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_MapsSeverityToNtfyPriority_Warning,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_ReadsTheHostAndTimeFromTheDsmPrefixAndStripsItFromTheMessage_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_SendsTheWholePayloadAsTheMessageWhenItHasNoTextField_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_TagsTheEventAndSeverityAndLinksToDsm_Result,
  Tests_Worker_Interpreters_Synology_SynologyInterpreter_UsesAPrefixThatOnlyNamesTheHost_Result,
} from '../../../types/tests/worker/interpreters/synology.test.d.ts';

/**
 * Tests - Worker - Interpreters - Synology - Interpreter.
 *
 * @since 2.0.0
 */
describe('synologyInterpreter', () => {
  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.0.0
   */
  it('handles plain text Synology webhook', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_HandlesPlainTextSynologyWebhook_Result = synologyInterpreter('System: Storage pool 1 has degraded');

    expect(result['notification']['body']).toContain('Storage pool 1 has degraded');

    expect(result['notification']['tags']).toBeDefined();

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.0.0
   */
  it('handles JSON Synology webhook with known fields', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_HandlesJSONSynologyWebhookWithKnownFields_Result = synologyInterpreter({
      event: 'SystemEvent',
      severity: 'warning',
      message: 'Disk 1 has bad sectors',
      hostname: 'nas-01',
    });

    expect(result['notification']['body']).toContain('Disk 1 has bad sectors');

    expect(result['notification']['title']).toContain('nas-01');

    expect(result['notification']['priority']).toBeGreaterThanOrEqual(3);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.0.0
   */
  it('maps severity to ntfy priority', () => {
    const warning: Tests_Worker_Interpreters_Synology_SynologyInterpreter_MapsSeverityToNtfyPriority_Warning = synologyInterpreter({
      message: 'test',
      severity: 'warning',
    });
    const error: Tests_Worker_Interpreters_Synology_SynologyInterpreter_MapsSeverityToNtfyPriority_Error = synologyInterpreter({
      message: 'test',
      severity: 'error',
    });
    const info: Tests_Worker_Interpreters_Synology_SynologyInterpreter_MapsSeverityToNtfyPriority_Info = synologyInterpreter({
      message: 'test',
      severity: 'info',
    });

    expect(warning['notification']['priority']).toBe(3);

    expect(error['notification']['priority']).toBe(4);

    expect(info['notification']['priority']).toBe(2);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.0.0
   */
  it('adds synology tag', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_AddsSynologyTag_Result = synologyInterpreter('test message');

    expect(result['notification']['tags']).toContain('synology');

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.0.0
   */
  it('enables markdown', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_EnablesMarkdown_Result = synologyInterpreter('test');

    expect(result['notification']['markdown']).toBe(true);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.6.3
   */
  it('decodes a binary body as plain text', () => {
    const encoded: Tests_Worker_Interpreters_Synology_SynologyInterpreter_DecodesABinaryBodyAsPlainText_Encoded = new TextEncoder().encode('Volume 1 has degraded');
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_DecodesABinaryBodyAsPlainText_Result = synologyInterpreter(encoded.buffer);

    expect(result['notification']).toEqual({
      title: 'Synology DSM',
      body: 'Volume 1 has degraded',
      priority: 3,
      tags: ['synology'],
      markdown: true,
    });

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.6.3
   */
  it('reads the host and time from the dsm prefix and strips it from the message', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_ReadsTheHostAndTimeFromTheDsmPrefixAndStripsItFromTheMessage_Result = synologyInterpreter({
      prefix: 'nas-01 | 2026/11/30 10:00:00',
      text: 'nas-01 | 2026/11/30 10:00:00 LAN 1 is down',
    });

    expect(result['notification']).toEqual({
      title: 'nas-01',
      body: [
        '**2026/11/30 10:00:00**',
        'LAN 1 is down',
      ].join('\n'),
      priority: 5,
      tags: [
        'synology',
        'rotating_light',
      ],
      markdown: true,
    });

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.6.3
   */
  it('uses a prefix that only names the host', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_UsesAPrefixThatOnlyNamesTheHost_Result = synologyInterpreter({
      prefix: ' nas-02 ',
      message: 'Hyper Backup task completed successfully',
    });

    expect(result['notification']).toEqual({
      title: 'nas-02',
      body: 'Hyper Backup task completed successfully',
      priority: 2,
      tags: [
        'synology',
        'white_check_mark',
      ],
      markdown: true,
    });

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.6.3
   */
  it('falls back to the host, date, and time fields when there is no prefix', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_FallsBackToTheHostDateAndTimeFieldsWhenThereIsNoPrefix_Result = synologyInterpreter({
      host: 'nas-03',
      date: '2026/11/30',
      time: '10:00',
      body: 'Volume 1 is running out of space',
    });

    expect(result['notification']['title']).toBe('nas-03');

    expect(result['notification']['body']).toBe([
      '**2026/11/30 10:00**',
      'Volume 1 is running out of space',
    ].join('\n'));

    expect(result['notification']['priority']).toBe(3);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.6.3
   */
  it('guesses the priority from the message when no severity is sent', () => {
    const priorities: Tests_Worker_Interpreters_Synology_SynologyInterpreter_GuessesThePriorityFromTheMessageWhenNoSeverityIsSent_Priorities = [
      'Ethernet lost link',
      'Remote server is unreachable',
      'Drive 2 has a bad sector',
      'Fan failure detected',
      'Packet loss detected on bond 1',
      'High latency to the gateway',
      'Connection restored',
      'DSM 7.3 is available',
      'Disk read error',
      'Scheduled task ran',
    ].map((content) => synologyInterpreter({ content })['notification']['priority']);

    expect(priorities).toEqual([
      5,
      5,
      4,
      4,
      3,
      3,
      2,
      2,
      4,
      2,
    ]);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.6.3
   */
  it('tags the event and severity and links to dsm', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_TagsTheEventAndSeverityAndLinksToDsm_Result = synologyInterpreter({
      'category': 'Storage Pool',
      'level': 'CRITICAL',
      'description': 'Storage pool 1 has crashed',
      'device': 'nas-04',
      'ntfy-reverse-proxy': {
        url: 'https://nas.example.com:5001',
      },
    });

    expect(result['notification']).toEqual({
      title: 'nas-04',
      body: 'Storage pool 1 has crashed',
      priority: 5,
      tags: [
        'synology',
        'storagepool',
        'CRITICAL',
        'rotating_light',
      ],
      markdown: true,
      actions: 'view, Open DSM, https://nas.example.com:5001/, clear=true',
    });

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.6.3
   */
  it('leaves out the dsm button when the link is not a web address', () => {
    const ftpResult: Tests_Worker_Interpreters_Synology_SynologyInterpreter_LeavesOutTheDsmButtonWhenTheLinkIsNotAWebAddress_FtpResult = synologyInterpreter({
      'type': 'Backup',
      'severity': 'notice',
      'message': 'Backup started',
      'ntfy-reverse-proxy': {
        url: 'ftp://nas.example.com',
      },
    });
    const brokenResult: Tests_Worker_Interpreters_Synology_SynologyInterpreter_LeavesOutTheDsmButtonWhenTheLinkIsNotAWebAddress_BrokenResult = synologyInterpreter({
      'message': 'Backup started',
      'ntfy-reverse-proxy': {
        url: 'not a link',
      },
    });

    expect(ftpResult['notification']['actions']).toBeUndefined();

    expect(ftpResult['notification']['priority']).toBe(2);

    expect(ftpResult['notification']['tags']).toEqual([
      'synology',
      'backup',
      'notice',
      'white_check_mark',
    ]);

    expect(brokenResult['notification']['actions']).toBeUndefined();

    return;
  });

  /**
   * Tests - Worker - Interpreters - Synology.
   *
   * @since 2.6.3
   */
  it('sends the whole payload as the message when it has no text field', () => {
    const result: Tests_Worker_Interpreters_Synology_SynologyInterpreter_SendsTheWholePayloadAsTheMessageWhenItHasNoTextField_Result = synologyInterpreter({
      status: 'ok',
    });

    expect(result['notification']['title']).toBe('Synology DSM');

    expect(result['notification']['body']).toBe('{"status":"ok"}');

    return;
  });

  return;
});
