import { describe, expect, it } from 'vitest';

import { parseEmail } from '../../../worker/pipeline/email.js';

import type {
  Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Boundary,
  Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsDisplayNameAddressesAndFoldedSubjectLines_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsDisplayNameAddressesAndFoldedSubjectLines_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_HtmlRaw,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_HtmlResult,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_TextRaw,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_TextResult,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_UnreadableRaw,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_UnreadableResult,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsThePlainTextInsideANestedMultipartPart_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_ReadsThePlainTextInsideANestedMultipartPart_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_ReturnsAnEmptyBodyWhenNoPartOfAMultipartEmailIsReadable_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_ReturnsAnEmptyBodyWhenNoPartOfAMultipartEmailIsReadable_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_TreatsAMessageWithoutABlankLineAsHeadersWithNoBody_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlInsideANestedMultipartPartWhenItHasNoPlainText_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlInsideANestedMultipartPartWhenItHasNoPlainText_Result,
  Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlPartWhenAMultipartEmailHasNoPlainTextPart_Raw,
  Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlPartWhenAMultipartEmailHasNoPlainTextPart_Result,
} from '../../../types/tests/worker/pipeline/email.test.d.ts';

/**
 * Tests - Worker - Pipeline - Email - Parse Email.
 *
 * @since 2.0.0
 */
describe('parseEmail', () => {
  it('extracts subject and plain text body', async () => {
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Raw = [
      'From: admin@pfsense.local',
      'To: pfsense@ntfy.example.com',
      'Subject: firewall.example.com - Notification',
      'Content-Type: text/plain; charset=UTF-8',
      '',
      'Notifications in this message: 1',
      '========================================',
      '14:32:05 Gateway WAN_DHCP is down',
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result = await parseEmail(raw);

    expect(result['subject']).toBe('firewall.example.com - Notification');

    expect(result['textBody']).toContain('Gateway WAN_DHCP is down');

    return;
  });

  it('strips HTML from HTML-only emails', async () => {
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Raw = [
      'From: noreply@ui.com',
      'To: unifi@ntfy.example.com',
      'Subject: [UniFi Network] AP Disconnected',
      'Content-Type: text/html; charset=UTF-8',
      '',
      '<html><body><h1>Alert</h1><p>AP-LivingRoom has <b>disconnected</b></p></body></html>',
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result = await parseEmail(raw);

    expect(result['subject']).toBe('[UniFi Network] AP Disconnected');

    expect(result['textBody']).toContain('AP-LivingRoom has disconnected');

    expect(result['textBody']).not.toContain('<');

    return;
  });

  it('handles multipart with text/plain', async () => {
    const boundary: Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Boundary = '----boundary123';
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Raw = [
      'From: admin@pfsense.local',
      'To: pfsense@ntfy.example.com',
      'Subject: Test Multipart',
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
      '',
      `--${boundary}`,
      'Content-Type: text/plain; charset=UTF-8',
      '',
      'This is plain text.',
      `--${boundary}`,
      'Content-Type: text/html; charset=UTF-8',
      '',
      '<html><body><p>This is HTML.</p></body></html>',
      `--${boundary}--`,
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result = await parseEmail(raw);

    expect(result['textBody']).toBe('This is plain text.');

    return;
  });

  it('extracts from and to addresses', async () => {
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Raw = [
      'From: admin@pfsense.local',
      'To: pfsense@ntfy.example.com',
      'Subject: Test',
      'Content-Type: text/plain',
      '',
      'body text',
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result = await parseEmail(raw);

    expect(result['from']).toBe('admin@pfsense.local');

    expect(result['to']).toBe('pfsense@ntfy.example.com');

    return;
  });

  it('reads display-name addresses and folded subject lines', async () => {
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_ReadsDisplayNameAddressesAndFoldedSubjectLines_Raw = [
      'From: Synology NAS <nas@example.com>',
      'To: Alerts <alerts@ntfy.example.com>',
      'Subject: Disk 2',
      '\thas bad sectors',
      'not-a-header-line',
      '',
      'Please check Disk 2.',
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_ReadsDisplayNameAddressesAndFoldedSubjectLines_Result = await parseEmail(raw);

    expect(result).toEqual({
      from: 'nas@example.com',
      to: 'alerts@ntfy.example.com',
      subject: 'Disk 2 has bad sectors',
      textBody: 'Please check Disk 2.',
    });

    return;
  });

  it('uses the html part when a multipart email has no plain text part', async () => {
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlPartWhenAMultipartEmailHasNoPlainTextPart_Raw = [
      'From: noreply@ui.com',
      'To: unifi@ntfy.example.com',
      'Subject: Update available',
      'Content-Type: multipart/mixed; boundary=b1',
      '',
      '--b1',
      'Content-Type: application/pdf',
      '',
      'JVBERi0xLjQK',
      '--b1',
      'Content-Type: text/html; charset=UTF-8',
      '',
      '<p>Firmware 9.1 &amp; release notes are ready</p>',
      '--b1',
      'part-without-headers',
      '--b1--',
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlPartWhenAMultipartEmailHasNoPlainTextPart_Result = await parseEmail(raw);

    expect(result['textBody']).toBe('Firmware 9.1 & release notes are ready');

    return;
  });

  it('reads the plain text inside a nested multipart part', async () => {
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_ReadsThePlainTextInsideANestedMultipartPart_Raw = [
      'From: backup@example.com',
      'To: nas@ntfy.example.com',
      'Subject: Backup finished',
      'Content-Type: multipart/mixed; boundary="outer"',
      '',
      '--outer',
      'Content-Type: multipart/alternative; boundary="inner"',
      '',
      '--inner',
      'Content-Type: text/plain',
      '',
      'Backup task finished.',
      '--inner',
      'Content-Type: text/plain',
      '',
      'Second plain part is ignored.',
      '--inner',
      'Content-Type: text/html',
      '',
      '<p>Backup task finished.</p>',
      '--inner',
      'no-headers-here',
      '--inner--',
      '--outer',
      'Content-Type: application/zip',
      '',
      'UEsDBA==',
      '--outer--',
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_ReadsThePlainTextInsideANestedMultipartPart_Result = await parseEmail(raw);

    expect(result['textBody']).toBe('Backup task finished.');

    return;
  });

  it('uses the html inside a nested multipart part when it has no plain text', async () => {
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlInsideANestedMultipartPartWhenItHasNoPlainText_Raw = [
      'Subject: Status',
      'Content-Type: multipart/mixed; boundary="outer"',
      '',
      '--outer',
      'Content-Type: multipart/alternative; boundary="inner"',
      '',
      '--inner',
      'Content-Type: text/html',
      '',
      '<b>All services are up</b>',
      '--inner--',
      '--outer--',
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlInsideANestedMultipartPartWhenItHasNoPlainText_Result = await parseEmail(raw);

    expect(result).toEqual({
      from: '',
      to: '',
      subject: 'Status',
      textBody: 'All services are up',
    });

    return;
  });

  it('returns an empty body when no part of a multipart email is readable', async () => {
    const raw: Tests_Worker_Pipeline_Email_ParseEmail_ReturnsAnEmptyBodyWhenNoPartOfAMultipartEmailIsReadable_Raw = [
      'Subject: Attachment only',
      'Content-Type: multipart/mixed; boundary="outer"',
      '',
      '--outer',
      'Content-Type: multipart/alternative',
      '',
      'nested part without a boundary',
      '--outer',
      'Content-Type: image/png',
      '',
      'iVBORw0KGgo=',
      '--outer--',
    ].join('\r\n');

    const result: Tests_Worker_Pipeline_Email_ParseEmail_ReturnsAnEmptyBodyWhenNoPartOfAMultipartEmailIsReadable_Result = await parseEmail(raw);

    expect(result['textBody']).toBe('');

    return;
  });

  it('reads mime parts whose boundary appears only in the body', async () => {
    const textRaw: Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_TextRaw = [
      'Subject: Embedded',
      'Content-Type: text/plain',
      '',
      '--embedded',
      'Content-Type: text/plain',
      '',
      'Embedded plain text.',
      '--embedded--',
    ].join('\r\n');
    const htmlRaw: Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_HtmlRaw = [
      'Subject: Embedded',
      '',
      '--embedded',
      'Content-Type: text/html',
      '',
      '<p>Embedded &lt;html&gt;</p>',
      '--embedded--',
    ].join('\r\n');
    const unreadableRaw: Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_UnreadableRaw = [
      'Subject: Embedded',
      '',
      '--embedded',
      'Content-Type: image/png',
      '',
      'iVBORw0KGgo=',
      '--embedded--',
    ].join('\r\n');

    const textResult: Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_TextResult = await parseEmail(textRaw);
    const htmlResult: Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_HtmlResult = await parseEmail(htmlRaw);
    const unreadableResult: Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_UnreadableResult = await parseEmail(unreadableRaw);

    expect(textResult['textBody']).toBe('Embedded plain text.');

    expect(htmlResult['textBody']).toBe('Embedded <html>');

    expect(unreadableResult['textBody']).toContain('iVBORw0KGgo=');

    return;
  });

  it('treats a message without a blank line as headers with no body', async () => {
    const result: Tests_Worker_Pipeline_Email_ParseEmail_TreatsAMessageWithoutABlankLineAsHeadersWithNoBody_Result = await parseEmail([
      'From: a@example.com',
      'Subject: Ping',
    ].join('\r\n'));

    expect(result).toEqual({
      from: 'a@example.com',
      to: '',
      subject: 'Ping',
      textBody: '',
    });

    return;
  });

  return;
});
