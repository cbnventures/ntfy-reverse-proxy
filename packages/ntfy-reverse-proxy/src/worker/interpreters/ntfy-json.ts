import { z } from 'zod';

import { LIB_REGEX_CONTROL_CHARACTER } from '../../lib/regex.js';

import type {
  Worker_Interpreters_NtfyJson_Input,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Attachment,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_AttachmentBytes,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_DecodedBody,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Decoder,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Encoder,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Notification,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Parsed,
  Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated,
  Worker_Interpreters_NtfyJson_Returns,
} from '../../types/worker/interpreters/ntfy-json.d.ts';

/**
 * Worker - Interpreters - Ntfy JSON - Ntfy JSON Header String.
 *
 * Defines the Zod validator for header-bound string fields so control
 * characters and line breaks are rejected at the HTTP 422 boundary.
 *
 * @since 2.8.0
 */
const ntfyJsonHeaderString = z.string().refine(
  (value) => LIB_REGEX_CONTROL_CHARACTER.test(value) === false,
  { message: 'Must not contain control characters' },
);

/**
 * Worker - Interpreters - Ntfy JSON - Ntfy JSON Schema.
 *
 * Defines the expected shape of incoming ntfy JSON payloads using Zod
 * so malformed requests are caught before delivery.
 *
 * @since 2.0.0
 */
const ntfyJsonSchema = z.object({
  title: ntfyJsonHeaderString.optional(),
  body: z.string().optional(),
  priority: z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
  ]).optional(),
  tags: z.array(ntfyJsonHeaderString).optional(),
  icon: ntfyJsonHeaderString.optional(),
  actions: ntfyJsonHeaderString.optional(),
  attach: ntfyJsonHeaderString.optional(),
  attachment: z.string().min(1).optional(),
  attachment_message: z.string().min(1).optional(),
  filename: ntfyJsonHeaderString.optional(),
  markdown: z.boolean().optional(),
}).superRefine((data, ctx) => {
  if (
    data['attachment'] === undefined
    && data['body'] === undefined
  ) {
    ctx.addIssue({
      code: 'custom',
      path: ['body'],
      message: 'Required when attachment is not provided',
    });
  }

  if (
    data['attachment'] !== undefined
    && data['attach'] !== undefined
  ) {
    ctx.addIssue({
      code: 'custom',
      path: ['attachment'],
      message: 'Cannot combine inline attachment with attach URL',
    });
  }

  if (
    data['attachment'] !== undefined
    && (
      data['filename'] === undefined
      || data['filename'].trim().length === 0
    )
  ) {
    ctx.addIssue({
      code: 'custom',
      path: ['filename'],
      message: 'Required when attachment is provided',
    });
  }

  if (
    data['attachment'] === undefined
    && data['attachment_message'] !== undefined
  ) {
    ctx.addIssue({
      code: 'custom',
      path: ['attachment_message'],
      message: 'Only allowed when attachment is provided',
    });
  }

  if (
    data['attachment_message'] !== undefined
    && (
      data['attachment_message'].trim().length === 0
      || LIB_REGEX_CONTROL_CHARACTER.test(data['attachment_message']) === true
    )
  ) {
    ctx.addIssue({
      code: 'custom',
      path: ['attachment_message'],
      message: 'Must be a non-empty single line without control characters',
    });
  }

  return;
});

/**
 * Worker - Interpreters - Ntfy JSON - Ntfy JSON Interpreter.
 *
 * Parses incoming payloads against the ntfy JSON schema and returns
 * the validated notification object and optional inline attachment.
 *
 * @returns {Worker_Interpreters_NtfyJson_Returns}
 *
 * @since 2.0.0
 */
const ntfyJsonInterpreter: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter = (input: Worker_Interpreters_NtfyJson_Input): Worker_Interpreters_NtfyJson_Returns => {
  let parsed: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Parsed = undefined;

  if (typeof input === 'string') {
    parsed = JSON.parse(input);
  } else if (input instanceof ArrayBuffer) {
    const decoder: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Decoder = new TextDecoder('utf-8');
    const decodedBody: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_DecodedBody = decoder.decode(input);

    parsed = JSON.parse(decodedBody);
  } else {
    parsed = input;
  }

  const validated: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated = ntfyJsonSchema.parse(parsed);
  const notification: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Notification = {
    body: validated['body'] ?? '',
    ...((validated['title'] !== undefined) ? { title: validated['title'] } : {}),
    ...((validated['priority'] !== undefined) ? { priority: validated['priority'] } : {}),
    ...((validated['tags'] !== undefined) ? { tags: validated['tags'] } : {}),
    ...((validated['icon'] !== undefined) ? { icon: validated['icon'] } : {}),
    ...((validated['actions'] !== undefined) ? { actions: validated['actions'] } : {}),
    ...((validated['attach'] !== undefined) ? { attach: validated['attach'] } : {}),
    ...((validated['filename'] !== undefined) ? { filename: validated['filename'] } : {}),
    ...((validated['markdown'] !== undefined) ? { markdown: validated['markdown'] } : {}),
  };

  if (validated['attachment'] !== undefined) {
    const encoder: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Encoder = new TextEncoder();
    const attachmentBytes: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_AttachmentBytes = encoder.encode(validated['attachment']);
    const attachment: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Attachment = attachmentBytes.buffer.slice(
      attachmentBytes.byteOffset,
      attachmentBytes.byteOffset + attachmentBytes.byteLength,
    ) as ArrayBuffer;

    return {
      notification,
      attachment,
      ...((validated['attachment_message'] !== undefined) ? { attachmentMessage: validated['attachment_message'] } : {}),
    };
  }

  return {
    notification,
  };
};

export {
  ntfyJsonInterpreter,
};
