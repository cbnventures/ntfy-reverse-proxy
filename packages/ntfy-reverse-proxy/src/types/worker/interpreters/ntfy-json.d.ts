import type {
  Worker_Pipeline_Interpret_Input,
  Worker_Pipeline_Interpret_Result,
} from '../pipeline/interpret.d.ts';

/**
 * Worker - Interpreters - Ntfy JSON.
 *
 * @since 2.0.0
 */
export type Worker_Interpreters_NtfyJson_Input = Worker_Pipeline_Interpret_Input;

export type Worker_Interpreters_NtfyJson_Returns = Worker_Pipeline_Interpret_Result;

/**
 * Worker - Interpreters - Ntfy JSON - Ntfy JSON Interpreter.
 *
 * @since 2.0.0
 */
export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter = (input: Worker_Interpreters_NtfyJson_Input) => Worker_Interpreters_NtfyJson_Returns;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Parsed = unknown;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Decoder = TextDecoder;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_DecodedBody = string;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated_Body = string | undefined;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated_Attachment = string | undefined;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated_AttachmentMessage = string | undefined;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated = Omit<Worker_Pipeline_Interpret_Result['notification'], 'body'> & {
  body?: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated_Body;
  attachment?: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated_Attachment;
  attachment_message?: Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Validated_AttachmentMessage;
};

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Notification = Worker_Pipeline_Interpret_Result['notification'];

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Encoder = TextEncoder;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_AttachmentBytes = Uint8Array;

export type Worker_Interpreters_NtfyJson_NtfyJsonInterpreter_Attachment = ArrayBuffer;
