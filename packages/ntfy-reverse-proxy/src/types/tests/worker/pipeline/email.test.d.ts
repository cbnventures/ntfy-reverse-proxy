import type { Worker_Pipeline_Email_ParseEmail_Returns } from '../../../worker/pipeline/email.d.ts';

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Extracts From And To Addresses.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result_From = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result_To = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result_Subject = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result_TextBody = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result = {
  from: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result_From;
  to: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result_To;
  subject: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result_Subject;
  textBody: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsFromAndToAddresses_Result_TextBody;
};

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Extracts Subject And Plain Text Body.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result_From = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result_To = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result_Subject = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result_TextBody = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result = {
  from: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result_From;
  to: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result_To;
  subject: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result_Subject;
  textBody: Tests_Worker_Pipeline_Email_ParseEmail_ExtractsSubjectAndPlainTextBody_Result_TextBody;
};

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Handles Multipart With Text Plain.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Boundary = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result_From = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result_To = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result_Subject = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result_TextBody = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result = {
  from: Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result_From;
  to: Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result_To;
  subject: Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result_Subject;
  textBody: Tests_Worker_Pipeline_Email_ParseEmail_HandlesMultipartWithTextPlain_Result_TextBody;
};

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Reads Display Name Addresses And Folded Subject Lines.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsDisplayNameAddressesAndFoldedSubjectLines_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsDisplayNameAddressesAndFoldedSubjectLines_Result = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Reads Mime Parts Whose Boundary Appears Only In The Body.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_TextRaw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_HtmlRaw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_UnreadableRaw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_TextResult = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;

export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_HtmlResult = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;

export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsMimePartsWhoseBoundaryAppearsOnlyInTheBody_UnreadableResult = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Reads The Plain Text Inside A Nested Multipart Part.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsThePlainTextInsideANestedMultipartPart_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ReadsThePlainTextInsideANestedMultipartPart_Result = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Returns An Empty Body When No Part Of A Multipart Email Is Readable.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_ReturnsAnEmptyBodyWhenNoPartOfAMultipartEmailIsReadable_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_ReturnsAnEmptyBodyWhenNoPartOfAMultipartEmailIsReadable_Result = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Strips HTML From HTML Only Emails.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result_From = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result_To = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result_Subject = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result_TextBody = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result = {
  from: Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result_From;
  to: Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result_To;
  subject: Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result_Subject;
  textBody: Tests_Worker_Pipeline_Email_ParseEmail_StripsHTMLFromHTMLOnlyEmails_Result_TextBody;
};

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Treats A Message Without A Blank Line As Headers With No Body.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_TreatsAMessageWithoutABlankLineAsHeadersWithNoBody_Result = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Uses The Html Inside A Nested Multipart Part When It Has No Plain Text.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlInsideANestedMultipartPartWhenItHasNoPlainText_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlInsideANestedMultipartPartWhenItHasNoPlainText_Result = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;

/**
 * Tests - Worker - Pipeline - Email - Parse Email - Uses The Html Part When A Multipart Email Has No Plain Text Part.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlPartWhenAMultipartEmailHasNoPlainTextPart_Raw = string;

export type Tests_Worker_Pipeline_Email_ParseEmail_UsesTheHtmlPartWhenAMultipartEmailHasNoPlainTextPart_Result = Awaited<Worker_Pipeline_Email_ParseEmail_Returns>;
