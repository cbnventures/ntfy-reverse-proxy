import { describe, expect, it } from 'vitest';

import { ntfyJsonInterpreter } from '../../../worker/interpreters/ntfy-json.js';

import type {
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_EncodesInlineAttachmentAndOptionalMessage_Decoded,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_EncodesInlineAttachmentAndOptionalMessage_Result,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_HandlesStringInputByParsingJSON_Result,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_IgnoresUnknownFields_RecordCast,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_IgnoresUnknownFields_Result,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_IgnoresUnknownFields_UnknownField,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_KeepsNonEmptyBodyWithInlineAttachment_Result,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_MapsJSONFieldsToNotificationObject_Result,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_MapsOptionalNtfyFields_Result,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsControlCharactersInHeaderBoundFields_ControlFilenameWithoutAttachment,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsControlCharactersInHeaderBoundFields_ControlTag,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsControlCharactersInHeaderBoundFields_ControlTitle,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_BlankAttachmentMessage,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_BlankFilename,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_CombinedAttach,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_ControlFilename,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_EmptyAttachment,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_MissingFilename,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_MultilineAttachmentMessage,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_OrphanAttachmentMessage,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RequiresBodyField_Input,
  Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_ThrowsOnNonJSONStringInput_Input,
} from '../../../types/tests/worker/interpreters/ntfy-json.test.d.ts';

/**
 * Tests - Worker - Interpreters - Ntfy JSON - Ntfy JSON Interpreter.
 *
 * @since 2.0.0
 */
describe('ntfyJsonInterpreter', () => {
  it('maps JSON fields to notification object', () => {
    const result: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_MapsJSONFieldsToNotificationObject_Result = ntfyJsonInterpreter({
      title: 'Alert',
      body: 'Something happened',
      priority: 4,
      tags: ['warning'],
    });

    expect(result['notification']['title']).toBe('Alert');

    expect(result['notification']['body']).toBe('Something happened');

    expect(result['notification']['priority']).toBe(4);

    expect(result['notification']['tags']).toEqual(['warning']);

    return;
  });

  it('requires body field', () => {
    const input: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RequiresBodyField_Input = { title: 'No body' };

    expect(() => ntfyJsonInterpreter(input)).toThrow();

    return;
  });

  it('ignores unknown fields', () => {
    const result: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_IgnoresUnknownFields_Result = ntfyJsonInterpreter({
      body: 'test',
      unknown_field: 'ignored',
    });

    const unknownField: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_IgnoresUnknownFields_UnknownField = (result['notification'] as Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_IgnoresUnknownFields_RecordCast)['unknown_field'];

    expect(result['notification']['body']).toBe('test');

    expect(unknownField).toBeUndefined();

    return;
  });

  it('handles string input by parsing JSON', () => {
    const result: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_HandlesStringInputByParsingJSON_Result = ntfyJsonInterpreter('{"body":"from string"}');

    expect(result['notification']['body']).toBe('from string');

    return;
  });

  it('throws on non-JSON string input', () => {
    const input: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_ThrowsOnNonJSONStringInput_Input = 'not json';

    expect(() => ntfyJsonInterpreter(input)).toThrow(SyntaxError);

    return;
  });

  it('maps optional ntfy fields', () => {
    const result: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_MapsOptionalNtfyFields_Result = ntfyJsonInterpreter({
      body: 'test',
      icon: 'https://example.com/icon.png',
      attach: 'https://example.com/file.pdf',
      filename: 'report.pdf',
      markdown: true,
    });

    expect(result['notification']['icon']).toBe('https://example.com/icon.png');

    expect(result['notification']['attach']).toBe('https://example.com/file.pdf');

    expect(result['notification']['filename']).toBe('report.pdf');

    expect(result['notification']['markdown']).toBe(true);

    return;
  });

  it('encodes inline attachment and optional message', () => {
    const result: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_EncodesInlineAttachmentAndOptionalMessage_Result = ntfyJsonInterpreter({
      title: 'Diagnostic Report',
      priority: 4,
      tags: [
        'warning',
        'report',
      ],
      attachment: '{"ok":true,"note":"café"}',
      filename: 'diagnostic-report.json',
      attachment_message: 'See attached diagnostic JSON.',
    });

    expect(result['notification']['title']).toBe('Diagnostic Report');

    expect(result['notification']['body']).toBe('');

    expect(result['notification']['priority']).toBe(4);

    expect(result['notification']['tags']).toEqual([
      'warning',
      'report',
    ]);

    expect(result['notification']['filename']).toBe('diagnostic-report.json');

    expect(result['attachment']).toBeInstanceOf(ArrayBuffer);

    const decoded: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_EncodesInlineAttachmentAndOptionalMessage_Decoded = new TextDecoder('utf-8').decode(result['attachment']);

    expect(decoded).toBe('{"ok":true,"note":"café"}');

    expect(result['attachmentMessage']).toBe('See attached diagnostic JSON.');

    return;
  });

  it('keeps non empty body with inline attachment', () => {
    const result: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_KeepsNonEmptyBodyWithInlineAttachment_Result = ntfyJsonInterpreter({
      body: 'Summary text',
      attachment: 'raw payload',
      filename: 'payload.txt',
    });

    expect(result['notification']['body']).toBe('Summary text');

    expect(result['notification']['filename']).toBe('payload.txt');

    expect(result['attachment']).toBeInstanceOf(ArrayBuffer);

    return;
  });

  it('rejects invalid inline attachment combinations', () => {
    const missingFilename: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_MissingFilename = {
      attachment: '{"ok":true}',
    };
    const blankFilename: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_BlankFilename = {
      attachment: '{"ok":true}',
      filename: '   ',
    };
    const combinedAttach: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_CombinedAttach = {
      attach: 'https://example.com/file.json',
      attachment: '{"ok":true}',
      filename: 'file.json',
    };
    const emptyAttachment: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_EmptyAttachment = {
      attachment: '',
      filename: 'empty.json',
    };
    const orphanAttachmentMessage: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_OrphanAttachmentMessage = {
      body: 'Hello',
      attachment_message: 'Orphan message',
    };
    const blankAttachmentMessage: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_BlankAttachmentMessage = {
      attachment: '{"ok":true}',
      filename: 'report.json',
      attachment_message: '   ',
    };
    const multilineAttachmentMessage: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_MultilineAttachmentMessage = {
      attachment: '{"ok":true}',
      filename: 'report.json',
      attachment_message: [
        'Line 1',
        'Line 2',
      ].join('\n'),
    };
    const controlFilename: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsInvalidInlineAttachmentCombinations_ControlFilename = {
      attachment: '{"ok":true}',
      filename: [
        'report',
        '.json',
      ].join('\r\n'),
    };

    expect(() => ntfyJsonInterpreter(missingFilename)).toThrow();

    expect(() => ntfyJsonInterpreter(blankFilename)).toThrow();

    expect(() => ntfyJsonInterpreter(combinedAttach)).toThrow();

    expect(() => ntfyJsonInterpreter(emptyAttachment)).toThrow();

    expect(() => ntfyJsonInterpreter(orphanAttachmentMessage)).toThrow();

    expect(() => ntfyJsonInterpreter(blankAttachmentMessage)).toThrow();

    expect(() => ntfyJsonInterpreter(multilineAttachmentMessage)).toThrow();

    expect(() => ntfyJsonInterpreter(controlFilename)).toThrow();

    return;
  });

  it('rejects control characters in header bound fields', () => {
    const controlTitle: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsControlCharactersInHeaderBoundFields_ControlTitle = {
      title: [
        'Line 1',
        'Line 2',
      ].join('\n'),
      body: 'Body',
    };
    const controlTag: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsControlCharactersInHeaderBoundFields_ControlTag = {
      body: 'Body',
      tags: [[
        'bad',
        'tag',
      ].join('\r\n')],
    };
    const controlFilenameWithoutAttachment: Tests_Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_RejectsControlCharactersInHeaderBoundFields_ControlFilenameWithoutAttachment = {
      body: 'Body',
      attach: 'https://example.com/report.json',
      filename: [
        'report',
        '.json',
      ].join('\n'),
    };

    expect(() => ntfyJsonInterpreter(controlTitle)).toThrow();

    expect(() => ntfyJsonInterpreter(controlTag)).toThrow();

    expect(() => ntfyJsonInterpreter(controlFilenameWithoutAttachment)).toThrow();

    return;
  });

  return;
});
