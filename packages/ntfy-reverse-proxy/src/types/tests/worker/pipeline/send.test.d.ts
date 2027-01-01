import type {
  Worker_Pipeline_Send_OptionsOnStageSuccess,
  Worker_Pipeline_Send_Result,
} from '../../../worker/pipeline/send.d.ts';

/**
 * Tests - Worker - Pipeline - Send.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Send_Server_Name = string;

export type Tests_Worker_Pipeline_Send_Server_Server = string;

export type Tests_Worker_Pipeline_Send_Server_Token = string;

export type Tests_Worker_Pipeline_Send_Server = {
  name: Tests_Worker_Pipeline_Send_Server_Name;
  server: Tests_Worker_Pipeline_Send_Server_Server;
  token: Tests_Worker_Pipeline_Send_Server_Token;
};

export type Tests_Worker_Pipeline_Send_Servers = Tests_Worker_Pipeline_Send_Server[];

export type Tests_Worker_Pipeline_Send_Message_Body = string;

export type Tests_Worker_Pipeline_Send_Message_Title = string;

export type Tests_Worker_Pipeline_Send_Message = {
  body: Tests_Worker_Pipeline_Send_Message_Body;
  title: Tests_Worker_Pipeline_Send_Message_Title;
};

export type Tests_Worker_Pipeline_Send_Messages = Tests_Worker_Pipeline_Send_Message[];

/**
 * Tests - Worker - Pipeline - Send - Send - Adds A Part When The Fallback Note Pushes A Message Over The Size Limit.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Send_Send_AddsAPartWhenTheFallbackNotePushesAMessageOverTheSizeLimit_Result = Readonly<Worker_Pipeline_Send_Result>;

export type Tests_Worker_Pipeline_Send_Send_AddsAPartWhenTheFallbackNotePushesAMessageOverTheSizeLimit_FallbackTitles = unknown[];

/**
 * Tests - Worker - Pipeline - Send - Send - Falls Back To Next Server When Primary Fails In Send Once.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Send_Send_FallsBackToNextServerWhenPrimaryFailsInSendOnce_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Forwards Attachment Metadata Headers On Attachment Only Upload.
 *
 * @since 2.8.0
 */
export type Tests_Worker_Pipeline_Send_Send_ForwardsAttachmentMetadataHeadersOnAttachmentOnlyUpload_Attachment = ArrayBuffer;

export type Tests_Worker_Pipeline_Send_Send_ForwardsAttachmentMetadataHeadersOnAttachmentOnlyUpload_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Handles Stage 2 Binary Attachment.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Send_Send_HandlesStage2BinaryAttachment_Attachment = ArrayBuffer;

export type Tests_Worker_Pipeline_Send_Send_HandlesStage2BinaryAttachment_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Numbers Each Part Of A Split Message And Stops At The First Http Failure.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Send_Send_NumbersEachPartOfASplitMessageAndStopsAtTheFirstHttpFailure_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Reports A Failed Attachment Upload By Its Status Or Its Error.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_Attachment = ArrayBuffer;

export type Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_StatusResult = Readonly<Worker_Pipeline_Send_Result>;

export type Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_ErrorResult = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Reports No Fallback When Every Server Fails.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Send_Send_ReportsNoFallbackWhenEveryServerFails_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Resumes At The First Unfinished Stage.
 *
 * @since 2.2.1
 */
export type Tests_Worker_Pipeline_Send_Send_ResumesAtTheFirstUnfinishedStage_Attachment = ArrayBuffer;

export type Tests_Worker_Pipeline_Send_Send_ResumesAtTheFirstUnfinishedStage_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Sends Nothing When The Message And Attachment Were Already Delivered.
 *
 * @since 2.6.3
 */
export type Tests_Worker_Pipeline_Send_Send_SendsNothingWhenTheMessageAndAttachmentWereAlreadyDelivered_Attachment = ArrayBuffer;

export type Tests_Worker_Pipeline_Send_Send_SendsNothingWhenTheMessageAndAttachmentWereAlreadyDelivered_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Sends To All Servers In Send All Mode.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Send_Send_SendsToAllServersInSendAllMode_Result = Readonly<Worker_Pipeline_Send_Result>;

export type Tests_Worker_Pipeline_Send_Send_SendsToAllServersInSendAllMode_EveryResult = boolean;

/**
 * Tests - Worker - Pipeline - Send - Send - Sends To Primary Server In Send Once Mode.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Send_Send_SendsToPrimaryServerInSendOnceMode_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Skips Stage 2 If Stage 1 Fails On A Server.
 *
 * @since 2.0.0
 */
export type Tests_Worker_Pipeline_Send_Send_SkipsStage2IfStage1FailsOnAServer_Attachment = ArrayBuffer;

export type Tests_Worker_Pipeline_Send_Send_SkipsStage2IfStage1FailsOnAServer_Result = Readonly<Worker_Pipeline_Send_Result>;

/**
 * Tests - Worker - Pipeline - Send - Send - Uses Stable Sequence IDs And Checkpoints Successful Stages.
 *
 * @since 2.2.1
 */
export type Tests_Worker_Pipeline_Send_Send_UsesStableSequenceIDsAndCheckpointsSuccessfulStages_OnStageSuccess = Worker_Pipeline_Send_OptionsOnStageSuccess & {};

export type Tests_Worker_Pipeline_Send_Send_UsesStableSequenceIDsAndCheckpointsSuccessfulStages_Result = Readonly<Worker_Pipeline_Send_Result>;
