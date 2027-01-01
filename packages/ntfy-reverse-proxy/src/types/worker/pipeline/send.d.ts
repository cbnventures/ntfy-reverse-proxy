import type { Lib_Schema_ServerConfig } from '../../lib/schema.d.ts';
import type { Shared_NtfyDelivery, Shared_NtfyMessage } from '../../shared.d.ts';
import type { Worker_Pipeline_Split_MessagePart } from './split.d.ts';

/**
 * Worker - Pipeline - Send.
 *
 * @since 2.0.0
 */
export type Worker_Pipeline_Send_ServerResultName = string;

export type Worker_Pipeline_Send_ServerResultSuccess = boolean;

export type Worker_Pipeline_Send_ServerResultStatus = number;

export type Worker_Pipeline_Send_ServerResultStages = string[];

export type Worker_Pipeline_Send_ServerResultError = string | undefined;

export type Worker_Pipeline_Send_ServerResult = {
  name: Worker_Pipeline_Send_ServerResultName;
  success: Worker_Pipeline_Send_ServerResultSuccess;
  status: Worker_Pipeline_Send_ServerResultStatus;
  stages: Worker_Pipeline_Send_ServerResultStages;
  error?: Worker_Pipeline_Send_ServerResultError;
};

export type Worker_Pipeline_Send_ResultResults = Worker_Pipeline_Send_ServerResult[];

export type Worker_Pipeline_Send_ResultFallbackUsed = boolean;

export type Worker_Pipeline_Send_ResultFallbackNote = string | undefined;

export type Worker_Pipeline_Send_Result = {
  results: Worker_Pipeline_Send_ResultResults;
  fallbackUsed: Worker_Pipeline_Send_ResultFallbackUsed;
  fallbackNote?: Worker_Pipeline_Send_ResultFallbackNote;
};

export type Worker_Pipeline_Send_ToServerReturns = Promise<Worker_Pipeline_Send_ServerResult>;

export type Worker_Pipeline_Send_OptionsMessages = Worker_Pipeline_Split_MessagePart[];

export type Worker_Pipeline_Send_OptionsServers = Lib_Schema_ServerConfig[];

export type Worker_Pipeline_Send_OptionsPrimaryServer = Lib_Schema_ServerConfig;

export type Worker_Pipeline_Send_OptionsTopic = string;

export type Worker_Pipeline_Send_OptionsMode = 'send-once' | 'send-all';

export type Worker_Pipeline_Send_OptionsVisitorIp = string | undefined;

export type Worker_Pipeline_Send_OptionsAttachment = ArrayBuffer | undefined;

export type Worker_Pipeline_Send_OptionsFilename = string | undefined;

export type Worker_Pipeline_Send_OptionsAttachmentTitle = string | undefined;

export type Worker_Pipeline_Send_OptionsAttachmentPriority = number | undefined;

export type Worker_Pipeline_Send_OptionsAttachmentTags = string[] | undefined;

export type Worker_Pipeline_Send_OptionsAttachmentMessage = string | undefined;

export type Worker_Pipeline_Send_OptionsDeliveryId = string | undefined;

export type Worker_Pipeline_Send_OptionsCompletedStages = Record<string, string[]> | undefined;

export type Worker_Pipeline_Send_OptionsOnStageSuccess_ServerName = string;

export type Worker_Pipeline_Send_OptionsOnStageSuccess_Stage = string;

export type Worker_Pipeline_Send_OptionsOnStageSuccess_Returns = Promise<void> | void;

export type Worker_Pipeline_Send_OptionsOnStageSuccess = (
  serverName: Worker_Pipeline_Send_OptionsOnStageSuccess_ServerName,
  stage: Worker_Pipeline_Send_OptionsOnStageSuccess_Stage,
) => Worker_Pipeline_Send_OptionsOnStageSuccess_Returns;

export type Worker_Pipeline_Send_Options = {
  messages: Worker_Pipeline_Send_OptionsMessages;
  servers: Worker_Pipeline_Send_OptionsServers;
  primaryServer: Worker_Pipeline_Send_OptionsPrimaryServer;
  topic: Worker_Pipeline_Send_OptionsTopic;
  mode: Worker_Pipeline_Send_OptionsMode;
  visitorIp?: Worker_Pipeline_Send_OptionsVisitorIp;
  attachment?: Worker_Pipeline_Send_OptionsAttachment;
  filename?: Worker_Pipeline_Send_OptionsFilename;
  attachmentTitle?: Worker_Pipeline_Send_OptionsAttachmentTitle;
  attachmentPriority?: Worker_Pipeline_Send_OptionsAttachmentPriority;
  attachmentTags?: Worker_Pipeline_Send_OptionsAttachmentTags;
  attachmentMessage?: Worker_Pipeline_Send_OptionsAttachmentMessage;
  deliveryId?: Worker_Pipeline_Send_OptionsDeliveryId;
  completedStages?: Worker_Pipeline_Send_OptionsCompletedStages;
  onStageSuccess?: Worker_Pipeline_Send_OptionsOnStageSuccess;
};

export type Worker_Pipeline_Send_Returns = Promise<Worker_Pipeline_Send_Result>;

export type Worker_Pipeline_Send_Messages = Worker_Pipeline_Send_OptionsMessages;

export type Worker_Pipeline_Send_Servers = Worker_Pipeline_Send_OptionsServers;

export type Worker_Pipeline_Send_PrimaryServer = Worker_Pipeline_Send_OptionsPrimaryServer;

export type Worker_Pipeline_Send_Topic = Worker_Pipeline_Send_OptionsTopic;

export type Worker_Pipeline_Send_Mode = Worker_Pipeline_Send_OptionsMode;

export type Worker_Pipeline_Send_VisitorIp = Worker_Pipeline_Send_OptionsVisitorIp;

export type Worker_Pipeline_Send_Attachment = Worker_Pipeline_Send_OptionsAttachment;

export type Worker_Pipeline_Send_Filename = Worker_Pipeline_Send_OptionsFilename;

export type Worker_Pipeline_Send_AttachmentTitle = Worker_Pipeline_Send_OptionsAttachmentTitle;

export type Worker_Pipeline_Send_AttachmentPriority = Worker_Pipeline_Send_OptionsAttachmentPriority;

export type Worker_Pipeline_Send_AttachmentTags = Worker_Pipeline_Send_OptionsAttachmentTags;

export type Worker_Pipeline_Send_AttachmentMessage = Worker_Pipeline_Send_OptionsAttachmentMessage;

export type Worker_Pipeline_Send_DeliveryId = Worker_Pipeline_Send_OptionsDeliveryId;

export type Worker_Pipeline_Send_CompletedStages = Worker_Pipeline_Send_OptionsCompletedStages;

export type Worker_Pipeline_Send_OnStageSuccess = Worker_Pipeline_Send_OptionsOnStageSuccess | undefined;

export type Worker_Pipeline_Send_Results = Worker_Pipeline_Send_ServerResult[];

export type Worker_Pipeline_Send_OrderedServers = Worker_Pipeline_Send_OptionsServers;

export type Worker_Pipeline_Send_FallbackResults = Worker_Pipeline_Send_ServerResult[];

export type Worker_Pipeline_Send_IsFallback = boolean;

export type Worker_Pipeline_Send_MessagesToSend = Worker_Pipeline_Send_OptionsMessages;

export type Worker_Pipeline_Send_FallbackDeliveryNote = string;

/**
 * Worker - Pipeline - Send - Send.
 *
 * @since 2.0.0
 */
export type Worker_Pipeline_Send_Send_FallbackNote = string;

export type Worker_Pipeline_Send_Send_CombinedBody = string;

export type Worker_Pipeline_Send_Send_Encoder = TextEncoder;

export type Worker_Pipeline_Send_Send_CombinedByteLength = number;

export type Worker_Pipeline_Send_Send_CurrentChunk = string;

export type Worker_Pipeline_Send_Send_CurrentBytes = number;

export type Worker_Pipeline_Send_Send_CharBytes = number;

export type Worker_Pipeline_Send_Send_OverflowChunk = string;

export type Worker_Pipeline_Send_Send_BaseTitle = string;

export type Worker_Pipeline_Send_Send_NewTotal = number;

export type Worker_Pipeline_Send_Send_RenumberedMessages = Array<Shared_NtfyMessage & {}>;

/**
 * Worker - Pipeline - Send - Send To Server.
 *
 * @since 2.0.0
 */
export type Worker_Pipeline_Send_SendToServer_Server = Lib_Schema_ServerConfig;

export type Worker_Pipeline_Send_SendToServer_Messages = Worker_Pipeline_Split_MessagePart[];

export type Worker_Pipeline_Send_SendToServer_Topic = string;

export type Worker_Pipeline_Send_SendToServer_VisitorIp = string | undefined;

export type Worker_Pipeline_Send_SendToServer_Attachment = ArrayBuffer | undefined;

export type Worker_Pipeline_Send_SendToServer_Filename = string | undefined;

export type Worker_Pipeline_Send_SendToServer_AttachmentTitle = string | undefined;

export type Worker_Pipeline_Send_SendToServer_AttachmentPriority = number | undefined;

export type Worker_Pipeline_Send_SendToServer_AttachmentTags = string[] | undefined;

export type Worker_Pipeline_Send_SendToServer_AttachmentMessage = string | undefined;

export type Worker_Pipeline_Send_SendToServer_DeliveryId = string | undefined;

export type Worker_Pipeline_Send_SendToServer_CompletedStages = Record<string, string[]> | undefined;

export type Worker_Pipeline_Send_SendToServer_OnStageSuccess_ServerName = string;

export type Worker_Pipeline_Send_SendToServer_OnStageSuccess_Stage = string;

export type Worker_Pipeline_Send_SendToServer_OnStageSuccess_Returns = Promise<void> | void;

export type Worker_Pipeline_Send_SendToServer_OnStageSuccess = ((
  serverName: Worker_Pipeline_Send_SendToServer_OnStageSuccess_ServerName,
  stage: Worker_Pipeline_Send_SendToServer_OnStageSuccess_Stage,
) => Worker_Pipeline_Send_SendToServer_OnStageSuccess_Returns) | undefined;

export type Worker_Pipeline_Send_SendToServer_Stage = string;

export type Worker_Pipeline_Send_SendToServer_Stages = Worker_Pipeline_Send_SendToServer_Stage[];

export type Worker_Pipeline_Send_SendToServer_LastStatus = number;

export type Worker_Pipeline_Send_SendToServer_TotalParts = number;

export type Worker_Pipeline_Send_SendToServer_PartIndex = number;

export type Worker_Pipeline_Send_SendToServer_PartLabel = string;

export type Worker_Pipeline_Send_SendToServer_StageKey = string;

export type Worker_Pipeline_Send_SendToServer_StageCompleted = boolean;

export type Worker_Pipeline_Send_SendToServer_Response = Shared_NtfyDelivery;

export type Worker_Pipeline_Send_SendToServer_ErrorMessage = string;

export type Worker_Pipeline_Send_SendToServer_AttachmentStageKey = string;

export type Worker_Pipeline_Send_SendToServer_AttachmentStageCompleted = boolean;

export type Worker_Pipeline_Send_SendToServer_AttachmentResponse = Shared_NtfyDelivery;

export type Worker_Pipeline_Send_SendToServer_AttachmentErrorMessage = string;
