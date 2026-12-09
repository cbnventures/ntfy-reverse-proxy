import { describe, expect, it } from 'vitest';

import { unifiInterpreter } from '../../../worker/interpreters/unifi.js';

import type {
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_AddsApDeviceTag_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_AddsGatewayTagForWANEvents_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_AddsUnifiTag_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_DecodesABinaryBody_Encoded,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_DecodesABinaryBody_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_EnablesMarkdown_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_ExtractsEventFromSubject_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_FallsBackToTheWholePayloadAndKeepsAPrefixOnlySubject_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_FormatsTheAlertDeviceTimeAndDeviceLinkFromTheEmailBody_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_HandlesStringInputAsFallback_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_LeavesOutADeviceLinkThatCannotBeParsed_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_ListsDeviceDetailsWithoutAnAlertLine_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_MapsDisconnectToHighPriority_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_MapsReconnectToLowPriority_Result,
  Tests_Worker_Interpreters_Unifi_UnifiInterpreter_MapsSecurityEventsToHighestPriority_Result,
} from '../../../types/tests/worker/interpreters/unifi.test.d.ts';

/**
 * Tests - Worker - Interpreters - Unifi - Interpreter.
 *
 * @since 2.0.0
 */
describe('unifiInterpreter', () => {
  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('extracts event from subject', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_ExtractsEventFromSubject_Result = unifiInterpreter({
      subject: '[UniFi Network] AP Disconnected',
      textBody: 'AP-LivingRoom has disconnected from the network.',
      from: 'noreply@ui.com',
      to: 'unifi@ntfy.example.com',
    });

    expect(result['notification']['title']).toContain('AP Disconnected');

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('maps disconnect to high priority', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_MapsDisconnectToHighPriority_Result = unifiInterpreter({
      subject: '[UniFi Network] AP Disconnected',
      textBody: 'AP down',
      from: 'a@b',
      to: 'c@d',
    });

    expect(result['notification']['priority']).toBeGreaterThanOrEqual(4);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('maps reconnect to low priority', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_MapsReconnectToLowPriority_Result = unifiInterpreter({
      subject: '[UniFi Network] AP Connected',
      textBody: 'AP reconnected',
      from: 'a@b',
      to: 'c@d',
    });

    expect(result['notification']['priority']).toBeLessThanOrEqual(2);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('adds unifi tag', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_AddsUnifiTag_Result = unifiInterpreter({
      subject: 'UniFi Alert',
      textBody: 'test',
      from: 'a@b',
      to: 'c@d',
    });

    expect(result['notification']['tags']).toContain('unifi');

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('handles string input as fallback', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_HandlesStringInputAsFallback_Result = unifiInterpreter('plain text fallback');

    expect(result['notification']['body']).toContain('plain text fallback');

    expect(result['notification']['tags']).toContain('unifi');

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('enables markdown', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_EnablesMarkdown_Result = unifiInterpreter({
      subject: '[UniFi Network] AP Disconnected',
      textBody: 'AP down',
      from: 'a@b',
      to: 'c@d',
    });

    expect(result['notification']['markdown']).toBe(true);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('adds ap device tag', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_AddsApDeviceTag_Result = unifiInterpreter({
      subject: '[UniFi Network] AP Disconnected',
      textBody: 'AP-LivingRoom disconnected',
      from: 'a@b',
      to: 'c@d',
    });

    expect(result['notification']['tags']).toContain('ap');

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('adds gateway tag for WAN events', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_AddsGatewayTagForWANEvents_Result = unifiInterpreter({
      subject: '[UniFi Network] WAN Failover',
      textBody: 'WAN failover detected',
      from: 'a@b',
      to: 'c@d',
    });

    expect(result['notification']['tags']).toContain('gateway');

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.0.0
   */
  it('maps security events to highest priority', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_MapsSecurityEventsToHighestPriority_Result = unifiInterpreter({
      subject: '[UniFi Network] IDS Alert',
      textBody: 'IDS detected suspicious traffic',
      from: 'a@b',
      to: 'c@d',
    });

    expect(result['notification']['priority']).toBe(5);

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.6.3
   */
  it('formats the alert, device, time, and device link from the email body', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_FormatsTheAlertDeviceTimeAndDeviceLinkFromTheEmailBody_Result = unifiInterpreter({
      subject: '[UniFi Network] Port Down',
      textBody: [
        'Alert - Switch Port 4 link lost',
        'Device Name: USW-Office',
        'Time: 11/30/2026 10:00 PM',
        'Device url: https://unifi.example.com/device/abc',
      ].join('\n'),
    });

    expect(result['notification']).toEqual({
      title: 'Port Down',
      body: [
        'Switch Port 4 link lost',
        '',
        '**Device:** USW-Office',
        '**Time:** 11/30/2026 10:00 PM',
      ].join('\n'),
      priority: 4,
      tags: [
        'unifi',
        'switch',
        'warning',
      ],
      markdown: true,
      actions: 'view, Open UniFi, https://unifi.example.com/device/abc, clear=true',
    });

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.6.3
   */
  it('lists device details without an alert line', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_ListsDeviceDetailsWithoutAnAlertLine_Result = unifiInterpreter({
      textBody: [
        'Device Name: U7-Pro',
        'Time: 10:00',
      ].join('\n'),
    });

    expect(result['notification']).toEqual({
      title: 'UniFi',
      body: [
        '**Device:** U7-Pro',
        '**Time:** 10:00',
      ].join('\n'),
      priority: 3,
      tags: [
        'unifi',
        'bell',
      ],
      markdown: true,
    });

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.6.3
   */
  it('falls back to the whole payload and keeps a prefix-only subject', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_FallsBackToTheWholePayloadAndKeepsAPrefixOnlySubject_Result = unifiInterpreter({
      subject: '[UniFi Network]',
    });

    expect(result['notification']['title']).toBe('[UniFi Network]');

    expect(result['notification']['body']).toBe('{"subject":"[UniFi Network]"}');

    expect(result['notification']['actions']).toBeUndefined();

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.6.3
   */
  it('decodes a binary body', () => {
    const encoded: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_DecodesABinaryBody_Encoded = new TextEncoder().encode('Gateway WAN restored');
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_DecodesABinaryBody_Result = unifiInterpreter(encoded.buffer);

    expect(result['notification']).toEqual({
      title: 'UniFi',
      body: 'Gateway WAN restored',
      priority: 2,
      tags: [
        'unifi',
        'gateway',
        'white_check_mark',
      ],
      markdown: true,
    });

    return;
  });

  /**
   * Tests - Worker - Interpreters - Unifi.
   *
   * @since 2.6.3
   */
  it('leaves out a device link that cannot be parsed', () => {
    const result: Tests_Worker_Interpreters_Unifi_UnifiInterpreter_LeavesOutADeviceLinkThatCannotBeParsed_Result = unifiInterpreter({
      subject: '[UniFi Network] Notice',
      textBody: [
        'Alert - Firmware ready',
        'Device url: http://[unifi',
      ].join('\n'),
    });

    expect(result['notification']['body']).toBe('Firmware ready');

    expect(result['notification']['actions']).toBeUndefined();

    return;
  });

  return;
});
