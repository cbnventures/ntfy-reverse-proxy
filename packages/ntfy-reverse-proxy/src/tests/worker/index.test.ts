import {
  describe, expect, it, vi,
} from 'vitest';

import { handleEmail, handleRequest } from '../../worker/handlers.js';
import { createWorker } from '../../worker/index.js';
import { send } from '../../worker/pipeline/send.js';

import type {
  Tests_Worker_Index_CloudflareWorkers_DurableObject,
  Tests_Worker_Index_CreateMockKv_KvCast,
  Tests_Worker_Index_CreateMockKv_Resolved,
  Tests_Worker_Index_CreateMockKv_Returns,
  Tests_Worker_Index_CreateMockKv_Store,
  Tests_Worker_Index_CreateWorker_IgnoresAnEmailWhenTheConfigIsInvalid_Message,
  Tests_Worker_Index_CreateWorker_IgnoresAnEmailWhenTheConfigIsInvalid_MockFetch,
  Tests_Worker_Index_CreateWorker_IgnoresAnEmailWhenTheConfigIsInvalid_RawEmail,
  Tests_Worker_Index_CreateWorker_IgnoresAnEmailWhenTheConfigIsInvalid_Worker,
  Tests_Worker_Index_CreateWorker_ProcessesAnEmailWithAValidConfig_Message,
  Tests_Worker_Index_CreateWorker_ProcessesAnEmailWithAValidConfig_MockFetch,
  Tests_Worker_Index_CreateWorker_ProcessesAnEmailWithAValidConfig_RawEmail,
  Tests_Worker_Index_CreateWorker_ProcessesAnEmailWithAValidConfig_Worker,
  Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_Body,
  Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_MockFetch,
  Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_Request,
  Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_Response,
  Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_Worker,
  Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_Body,
  Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_MockFetch,
  Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_Request,
  Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_Response,
  Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_Worker,
  Tests_Worker_Index_CreateWorker_RoutesInboundEmailBySMTPEnvelopeRecipientRatherThanTheVisibleToHeader_BccEmail,
  Tests_Worker_Index_CreateWorker_RoutesInboundEmailBySMTPEnvelopeRecipientRatherThanTheVisibleToHeader_MockFetch,
  Tests_Worker_Index_CreateWorker_RoutesInboundEmailBySMTPEnvelopeRecipientRatherThanTheVisibleToHeader_SpoofedHeaderEmail,
  Tests_Worker_Index_CreateWorker_RoutesInboundEmailBySMTPEnvelopeRecipientRatherThanTheVisibleToHeader_Worker,
  Tests_Worker_Index_Env,
  Tests_Worker_Index_HandleEmail_AcceptsEmailFromAuthorizedSender_MockFetch,
  Tests_Worker_Index_HandleEmail_AcceptsEmailFromAuthorizedSender_RawEmail,
  Tests_Worker_Index_HandleEmail_AcceptsTheEmailWithoutThrowingWhenDeliveryFails_FailingOutbox,
  Tests_Worker_Index_HandleEmail_AcceptsTheEmailWithoutThrowingWhenDeliveryFails_InfoSpy,
  Tests_Worker_Index_HandleEmail_AcceptsTheEmailWithoutThrowingWhenDeliveryFails_RawEmail,
  Tests_Worker_Index_HandleEmail_AllowsEmailWhenNoAllowedFromIsConfigured_MockFetch,
  Tests_Worker_Index_HandleEmail_AllowsEmailWhenNoAllowedFromIsConfigured_RawEmail,
  Tests_Worker_Index_HandleEmail_ProcessesAValidEmailThroughThePipeline_MockFetch,
  Tests_Worker_Index_HandleEmail_ProcessesAValidEmailThroughThePipeline_RawEmail,
  Tests_Worker_Index_HandleEmail_RejectsEmailFromUnauthorizedSender_MockFetch,
  Tests_Worker_Index_HandleEmail_RejectsEmailFromUnauthorizedSender_RawEmail,
  Tests_Worker_Index_HandleEmail_ReportsAnInterpreterFailureToTheErrorTopicWithoutSendingTheEmail_CalledUrls,
  Tests_Worker_Index_HandleEmail_ReportsAnInterpreterFailureToTheErrorTopicWithoutSendingTheEmail_Config,
  Tests_Worker_Index_HandleEmail_ReportsAnInterpreterFailureToTheErrorTopicWithoutSendingTheEmail_MockFetch,
  Tests_Worker_Index_HandleEmail_ReportsAnInterpreterFailureToTheErrorTopicWithoutSendingTheEmail_RawEmail,
  Tests_Worker_Index_HandleEmail_ReportsARejectedSenderToTheErrorTopic_CalledUrls,
  Tests_Worker_Index_HandleEmail_ReportsARejectedSenderToTheErrorTopic_Config,
  Tests_Worker_Index_HandleEmail_ReportsARejectedSenderToTheErrorTopic_MockFetch,
  Tests_Worker_Index_HandleEmail_ReportsARejectedSenderToTheErrorTopic_RawEmail,
  Tests_Worker_Index_HandleEmail_SilentlyIgnoresEmailsWithNoMatchingContext_MockFetch,
  Tests_Worker_Index_HandleEmail_SilentlyIgnoresEmailsWithNoMatchingContext_RawEmail,
  Tests_Worker_Index_HandleEmail_SuppressesAuthErrorNotificationWhenEmailErrorEventsExcludesAuthentication_MockFetch,
  Tests_Worker_Index_HandleEmail_SuppressesAuthErrorNotificationWhenEmailErrorEventsExcludesAuthentication_RawEmail,
  Tests_Worker_Index_HandleRequest_AcceptsARequestOnTheSecretPath_Body,
  Tests_Worker_Index_HandleRequest_AcceptsARequestOnTheSecretPath_Request,
  Tests_Worker_Index_HandleRequest_AcceptsARequestOnTheSecretPath_Response,
  Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_Kv,
  Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_MessageRequest,
  Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_MessageResponse,
  Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_ReplayRequest,
  Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_ReplayResponse,
  Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_SessionBody,
  Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_SessionRequest,
  Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_SessionResponse,
  Tests_Worker_Index_HandleRequest_AcceptsTheSecretPathWithOneTrailingSlash_Request,
  Tests_Worker_Index_HandleRequest_AcceptsTheSecretPathWithOneTrailingSlash_Response,
  Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_Bodies,
  Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_MockFetch,
  Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_NotFoundBody,
  Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_NotFoundRequest,
  Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_NotFoundResponse,
  Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_Paths,
  Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_Responses,
  Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_Body,
  Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_Config,
  Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_MockFetch,
  Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_Request,
  Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_Response,
  Tests_Worker_Index_HandleRequest_HidesTheInternalErrorMessageUnlessResponseOutputIsTurnedOn_FailingOutbox,
  Tests_Worker_Index_HandleRequest_HidesTheInternalErrorMessageUnlessResponseOutputIsTurnedOn_QuietResponse,
  Tests_Worker_Index_HandleRequest_HidesTheInternalErrorMessageUnlessResponseOutputIsTurnedOn_VerboseConfig,
  Tests_Worker_Index_HandleRequest_HidesTheInternalErrorMessageUnlessResponseOutputIsTurnedOn_VerboseResponse,
  Tests_Worker_Index_HandleRequest_IgnoresTheContextHeaderOutsideLocalhost_Request,
  Tests_Worker_Index_HandleRequest_IgnoresTheContextHeaderOutsideLocalhost_Response,
  Tests_Worker_Index_HandleRequest_KeepsEveryPathOpenForAContextWithoutASecretPath_Request,
  Tests_Worker_Index_HandleRequest_KeepsEveryPathOpenForAContextWithoutASecretPath_Response,
  Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_AttachmentBody,
  Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_AttachmentInit,
  Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_AttachmentText,
  Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_Config,
  Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_MockFetch,
  Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_Request,
  Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_Response,
  Tests_Worker_Index_HandleRequest_PassesThroughWhenNoTokenConfigured_Request,
  Tests_Worker_Index_HandleRequest_PassesThroughWhenNoTokenConfigured_Response,
  Tests_Worker_Index_HandleRequest_PreservesBinaryRequestBodiesAsAttachments_Bytes,
  Tests_Worker_Index_HandleRequest_PreservesBinaryRequestBodiesAsAttachments_MockFetch,
  Tests_Worker_Index_HandleRequest_PreservesBinaryRequestBodiesAsAttachments_Request,
  Tests_Worker_Index_HandleRequest_PreservesBinaryRequestBodiesAsAttachments_Response,
  Tests_Worker_Index_HandleRequest_ProcessesAValidPOSTRequestThroughThePipeline_Body,
  Tests_Worker_Index_HandleRequest_ProcessesAValidPOSTRequestThroughThePipeline_Request,
  Tests_Worker_Index_HandleRequest_ProcessesAValidPOSTRequestThroughThePipeline_Response,
  Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_Enqueue,
  Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_FailedRequest,
  Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_FailedResponse,
  Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_IsolatedOutbox,
  Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_MockFetch,
  Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_ValidRequest,
  Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_ValidResponse,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_AttachmentBody,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_AttachmentInit,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_AttachmentText,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_MockFetch,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_Request,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_Response,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_AttachmentBody,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_AttachmentInit,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_AttachmentText,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_MockFetch,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_Request,
  Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_Response,
  Tests_Worker_Index_HandleRequest_RedirectsPlainHttpRequestsToHttps_Request,
  Tests_Worker_Index_HandleRequest_RedirectsPlainHttpRequestsToHttps_Response,
  Tests_Worker_Index_HandleRequest_RejectsAMessageWithoutASessionTokenWhenSessionsAreOn_Request,
  Tests_Worker_Index_HandleRequest_RejectsAMessageWithoutASessionTokenWhenSessionsAreOn_Response,
  Tests_Worker_Index_HandleRequest_RejectsAnEmptyRequestBodyAsAnUnknownContentType_Body,
  Tests_Worker_Index_HandleRequest_RejectsAnEmptyRequestBodyAsAnUnknownContentType_Request,
  Tests_Worker_Index_HandleRequest_RejectsAnEmptyRequestBodyAsAnUnknownContentType_Response,
  Tests_Worker_Index_HandleRequest_Returns403WithNoAuthorizationHeaderWhenTokenRequired_Request,
  Tests_Worker_Index_HandleRequest_Returns403WithNoAuthorizationHeaderWhenTokenRequired_Response,
  Tests_Worker_Index_HandleRequest_Returns403WithWrongToken_Body,
  Tests_Worker_Index_HandleRequest_Returns403WithWrongToken_Request,
  Tests_Worker_Index_HandleRequest_Returns403WithWrongToken_Response,
  Tests_Worker_Index_HandleRequest_Returns404ForUnmatchedSubdomain_Request,
  Tests_Worker_Index_HandleRequest_Returns404ForUnmatchedSubdomain_Response,
  Tests_Worker_Index_HandleRequest_Returns404OnTheSessionPathWhenSessionsAreOff_Body,
  Tests_Worker_Index_HandleRequest_Returns404OnTheSessionPathWhenSessionsAreOff_Request,
  Tests_Worker_Index_HandleRequest_Returns404OnTheSessionPathWhenSessionsAreOff_Response,
  Tests_Worker_Index_HandleRequest_Returns405ForUnsupportedMethods_Request,
  Tests_Worker_Index_HandleRequest_Returns405ForUnsupportedMethods_Response,
  Tests_Worker_Index_HandleRequest_RoutesALocalhostRequestByItsContextHeader_Body,
  Tests_Worker_Index_HandleRequest_RoutesALocalhostRequestByItsContextHeader_Request,
  Tests_Worker_Index_HandleRequest_RoutesALocalhostRequestByItsContextHeader_Response,
  Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_Config,
  Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_InvalidRequest,
  Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_InvalidResponse,
  Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_MockFetch,
  Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_PutBody,
  Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_PutInit,
  Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_Request,
  Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_Response,
  Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_Config,
  Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_MockFetch,
  Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_PostHeaders,
  Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_Request,
  Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_Response,
  Tests_Worker_Index_HandleRequest_SendsErrorNotificationWhenAuthFailsAndErrorTopicConfigured_MockFetch,
  Tests_Worker_Index_HandleRequest_SendsErrorNotificationWhenAuthFailsAndErrorTopicConfigured_Request,
  Tests_Worker_Index_HandleRequest_SendsErrorNotificationWhenAuthFailsAndErrorTopicConfigured_Response,
  Tests_Worker_Index_HandleRequest_ServesLandingPageForGETRequests_ContentType,
  Tests_Worker_Index_HandleRequest_ServesLandingPageForGETRequests_Request,
  Tests_Worker_Index_HandleRequest_ServesLandingPageForGETRequests_Response,
  Tests_Worker_Index_HandleRequest_SucceedsWithCorrectTokenInAuthorizationHeader_Body,
  Tests_Worker_Index_HandleRequest_SucceedsWithCorrectTokenInAuthorizationHeader_Request,
  Tests_Worker_Index_HandleRequest_SucceedsWithCorrectTokenInAuthorizationHeader_Response,
  Tests_Worker_Index_HandleRequest_SuppressesAuthErrorNotificationWhenErrorEventsExcludesAuthentication_MockFetch,
  Tests_Worker_Index_HandleRequest_SuppressesAuthErrorNotificationWhenErrorEventsExcludesAuthentication_Request,
  Tests_Worker_Index_HandleRequest_SuppressesAuthErrorNotificationWhenErrorEventsExcludesAuthentication_Response,
  Tests_Worker_Index_MockConfig,
  Tests_Worker_Index_MockConfigWithErrorTopic,
  Tests_Worker_Index_MockConfigWithErrorTopicAndErrorEvents,
  Tests_Worker_Index_MockConfigWithSecretPath,
  Tests_Worker_Index_MockConfigWithSession,
  Tests_Worker_Index_MockConfigWithToken,
  Tests_Worker_Index_MockEmailConfig,
  Tests_Worker_Index_MockEmailConfigWithAllowedFrom,
  Tests_Worker_Index_MockEmailConfigWithErrorTopicAndErrorEvents,
  Tests_Worker_Index_MockWorkersDevConfig,
  Tests_Worker_Index_MockWorkersDevConfigWithSecretPath,
  Tests_Worker_Index_MockWorkersDevConfigWithSession,
  Tests_Worker_Index_Outbox,
  Tests_Worker_Index_SendResult,
  Tests_Worker_Index_WorkersDevRouting_AnswersAnUnknownOrMissingPathSegmentWith404_Responses,
  Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_Accepted,
  Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_MockFetch,
  Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_Rejected,
  Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_RejectedBodies,
  Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_Unknown,
  Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_UnknownBody,
  Tests_Worker_Index_WorkersDevRouting_HandsOutSessionTokensOnTheContextSessionPath_Body,
  Tests_Worker_Index_WorkersDevRouting_HandsOutSessionTokensOnTheContextSessionPath_Response,
  Tests_Worker_Index_WorkersDevRouting_KeepsHostRoutingOnTheCustomDomain_Responses,
  Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_AttachmentBody,
  Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_AttachmentInit,
  Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_AttachmentText,
  Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_MockFetch,
  Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_Response,
  Tests_Worker_Index_WorkersDevRouting_LetsALocalhostContextHeaderNameTheContextWithoutABaseDomain_Responses,
  Tests_Worker_Index_WorkersDevRouting_RedirectsPlainHttpOnWorkersDevToHttps_Response,
  Tests_Worker_Index_WorkersDevRouting_RoutesARequestByTheFirstPathSegment_Responses,
} from '../../types/tests/worker/index.test.d.ts';

/**
 * Tests - Worker.
 *
 * Stands in for the Workers runtime module, because the Worker entry also exports
 * the delivery outbox Durable Object, which extends a class only Workers provide.
 *
 * @since 2.3.0
 */
vi.mock('cloudflare:workers', () => {
  const durableObject: Tests_Worker_Index_CloudflareWorkers_DurableObject = vi.fn();

  return {
    DurableObject: durableObject,
  };
});

/**
 * Tests - Worker.
 *
 * @since 2.0.0
 */
vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('ok', { status: 200 })));

/**
 * Tests - Worker - Mock Config.
 *
 * @since 2.0.0
 */
const mockConfig: Tests_Worker_Index_MockConfig = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [{
    id: 'abc123',
    name: 'test-context',
    type: 'http' as const,
    interpreter: 'plain-text' as const,
    topic: 'test-topic',
    error_topic: undefined,
    mode: 'send-once' as const,
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
    token: undefined,
  }],
};

/**
 * Tests - Worker - Mock Config With Token.
 *
 * @since 2.0.0
 */
const mockConfigWithToken: Tests_Worker_Index_MockConfigWithToken = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [{
    id: 'secured',
    name: 'token-context',
    type: 'http' as const,
    interpreter: 'plain-text' as const,
    topic: 'secure-topic',
    error_topic: undefined,
    mode: 'send-once' as const,
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
    token: 'my-secret-token',
  }],
};

/**
 * Tests - Worker - Mock Config With Error Topic.
 *
 * @since 2.0.0
 */
const mockConfigWithErrorTopic: Tests_Worker_Index_MockConfigWithErrorTopic = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [{
    id: 'errctx',
    name: 'error-context',
    type: 'http' as const,
    interpreter: 'plain-text' as const,
    topic: 'error-topic',
    error_topic: 'error-notifications',
    mode: 'send-once' as const,
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
    token: 'my-secret-token',
  }],
};

/**
 * Tests - Worker - Mock Email Config.
 *
 * @since 2.0.0
 */
const mockEmailConfig: Tests_Worker_Index_MockEmailConfig = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [{
    id: 'pfsense',
    name: 'email-context',
    type: 'email' as const,
    interpreter: 'pfsense' as const,
    topic: 'email-topic',
    error_topic: undefined,
    mode: 'send-once' as const,
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
    allowed_from: undefined,
  }],
};

/**
 * Tests - Worker - Mock Email Config With Allowed From.
 *
 * @since 2.0.0
 */
const mockEmailConfigWithAllowedFrom: Tests_Worker_Index_MockEmailConfigWithAllowedFrom = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [{
    id: 'restricted',
    name: 'restricted-email',
    type: 'email' as const,
    interpreter: 'pfsense' as const,
    topic: 'restricted-topic',
    error_topic: undefined,
    mode: 'send-once' as const,
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
    allowed_from: 'trusted@example.com',
  }],
};

/**
 * Tests - Worker - Mock Email Config With Error Topic And Error Events.
 *
 * @since 2.1.0
 */
const mockEmailConfigWithErrorTopicAndErrorEvents: Tests_Worker_Index_MockEmailConfigWithErrorTopicAndErrorEvents = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [{
    id: 'email-filtered',
    name: 'email-filtered-context',
    type: 'email' as const,
    interpreter: 'pfsense' as const,
    topic: 'email-filtered-topic',
    error_topic: 'error-notifications',
    error_events: ['interpretation'] as const,
    mode: 'send-once' as const,
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
    allowed_from: 'trusted@example.com',
  }],
};

/**
 * Tests - Worker - Mock Config With Error Topic And Error Events.
 *
 * @since 2.1.0
 */
const mockConfigWithErrorTopicAndErrorEvents: Tests_Worker_Index_MockConfigWithErrorTopicAndErrorEvents = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [{
    id: 'filtered',
    name: 'filtered-error-context',
    type: 'http' as const,
    interpreter: 'plain-text' as const,
    topic: 'filtered-topic',
    error_topic: 'error-notifications',
    error_events: ['interpretation'] as const,
    mode: 'send-once' as const,
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
    token: 'my-secret-token',
  }],
};

/**
 * Tests - Worker - Mock Config With Session.
 *
 * @since 2.4.0
 */
const mockConfigWithSession: Tests_Worker_Index_MockConfigWithSession = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [{
    id: 'sessioned',
    name: 'session-context',
    type: 'http' as const,
    interpreter: 'plain-text' as const,
    topic: 'session-topic',
    error_topic: undefined,
    mode: 'send-once' as const,
    show_visitor_info: false,
    primary_server: 'alpha',
    servers: ['alpha'],
    session: {
      secret: 'test-secret-that-is-at-least-32-characters-long',
    },
  }],
};

/**
 * Tests - Worker - Mock Config With Secret Path.
 *
 * Holds contexts that only answer on a secret path, one open, one with a token,
 * and one whose interpreter rejects unknown payloads.
 *
 * @since 2.6.0
 */
const mockConfigWithSecretPath: Tests_Worker_Index_MockConfigWithSecretPath = {
  settings: {
    worker_name: 'test-worker',
    base_domain: 'ntfy.example.com',
    show_response_output: false,
  },
  servers: [{
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  }],
  contexts: [
    {
      id: 'statushook',
      name: 'secret-path-context',
      type: 'http' as const,
      interpreter: 'plain-text' as const,
      topic: 'status-topic',
      error_topic: 'error-notifications',
      mode: 'send-once' as const,
      show_visitor_info: false,
      primary_server: 'alpha',
      servers: ['alpha'],
      secret_path: 'k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
    },
    {
      id: 'statusauth',
      name: 'secret-path-token-context',
      type: 'http' as const,
      interpreter: 'plain-text' as const,
      topic: 'status-topic',
      error_topic: 'error-notifications',
      mode: 'send-once' as const,
      show_visitor_info: false,
      primary_server: 'alpha',
      servers: ['alpha'],
      token: 'my-secret-token',
      secret_path: 'k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
    },
    {
      id: 'statusjson',
      name: 'secret-path-statuspage-context',
      type: 'http' as const,
      interpreter: 'statuspage' as const,
      topic: 'status-topic',
      error_topic: 'error-notifications',
      mode: 'send-once' as const,
      show_visitor_info: false,
      primary_server: 'alpha',
      servers: ['alpha'],
      secret_path: 'k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
    },
  ],
};

/**
 * Tests - Worker - Create Mock Kv.
 *
 * Map-backed stand-in for the KV namespace that session tokens use to
 * count requests and remember spent tokens.
 *
 * @returns {Tests_Worker_Index_CreateMockKv_Returns}
 *
 * @since 2.4.0
 */
function createMockKv(): Tests_Worker_Index_CreateMockKv_Returns {
  const store: Tests_Worker_Index_CreateMockKv_Store = new Map();

  return {
    get: vi.fn((key) => {
      const resolved: Tests_Worker_Index_CreateMockKv_Resolved = store.get(key) ?? null;

      return Promise.resolve(resolved);
    }),
    put: vi.fn((key, value) => {
      store.set(key, value);

      return Promise.resolve();
    }),
  } as Tests_Worker_Index_CreateMockKv_KvCast as KVNamespace;
}

/**
 * Tests - Worker - Outbox.
 *
 * Lightweight adapter used by pipeline-focused handler tests. Durable
 * persistence and FIFO behavior are covered by the Workers runtime tests.
 *
 * @since 2.2.1
 */
const outbox: Tests_Worker_Index_Outbox = {
  getByName: () => ({
    enqueue: async (options) => {
      const sendResult: Tests_Worker_Index_SendResult = await send({
        messages: options['messages'],
        servers: [{
          name: 'alpha',
          server: 'https://ntfy.alpha.example.com',
          token: 'tk_abc',
        }],
        primaryServer: {
          name: 'alpha',
          server: 'https://ntfy.alpha.example.com',
          token: 'tk_abc',
        },
        topic: options['topic'],
        mode: options['mode'],
        visitorIp: options['visitorIp'],
        attachment: options['attachment'],
        filename: options['filename'],
        attachmentTitle: options['attachmentTitle'],
        attachmentPriority: options['attachmentPriority'],
        attachmentTags: options['attachmentTags'],
        attachmentMessage: options['attachmentMessage'],
        deliveryId: 'test-delivery',
      });

      return {
        deliveryId: 'test-delivery',
        state: 'delivered',
        pending: 0,
        sendResult,
      };
    },
  }),
};

/**
 * Tests - Worker - Env.
 *
 * Bindings handed to the Worker handlers. The KV namespace stays unset, like a
 * deploy that has not created one yet.
 *
 * @since 2.3.0
 */
const env: Tests_Worker_Index_Env = {
  DELIVERY_OUTBOX: outbox,
};

/**
 * Tests - Worker - Create Worker.
 *
 * @since 2.3.0
 */
describe('createWorker', () => {
  /**
   * Tests - Worker.
   *
   * @since 2.3.0
   */
  it('processes a request with a valid config', async () => {
    const mockFetch: Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const worker: Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_Worker = createWorker(mockConfig);
    const request: Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_Request = new Request('https://abc123.ntfy.example.com/', {
      method: 'POST',
      body: 'Hello world',
    });
    const response: Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_Response = await worker.fetch(request, env);

    expect(response['status']).toBe(200);

    const body: Tests_Worker_Index_CreateWorker_ProcessesARequestWithAValidConfig_Body = await response.json();

    expect(body['status']).toBe('success');

    expect(mockFetch).toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.3.0
   */
  it('returns 500 for a request when the config is invalid', async () => {
    const mockFetch: Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const worker: Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_Worker = createWorker({
      ...mockConfig,
      contexts: 'not-a-list',
    });
    const request: Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_Request = new Request('https://abc123.ntfy.example.com/', {
      method: 'POST',
      body: 'Hello world',
    });
    const response: Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_Response = await worker.fetch(request, env);

    expect(response['status']).toBe(500);

    const body: Tests_Worker_Index_CreateWorker_Returns500ForARequestWhenTheConfigIsInvalid_Body = await response.json();

    expect(body['status']).toBe('error');

    expect(body['message']).toBe('Invalid configuration');

    expect(mockFetch).not.toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.3.0
   */
  it('processes an email with a valid config', async () => {
    const mockFetch: Tests_Worker_Index_CreateWorker_ProcessesAnEmailWithAValidConfig_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const worker: Tests_Worker_Index_CreateWorker_ProcessesAnEmailWithAValidConfig_Worker = createWorker(mockEmailConfig);
    const rawEmail: Tests_Worker_Index_CreateWorker_ProcessesAnEmailWithAValidConfig_RawEmail = [
      'From: sender@example.com',
      'To: pfsense@ntfy.example.com',
      'Subject: Test Alert',
      'Content-Type: text/plain',
      '',
      'This is a test email body.',
    ].join('\r\n');
    const message: Tests_Worker_Index_CreateWorker_ProcessesAnEmailWithAValidConfig_Message = {
      from: 'sender@example.com',
      to: 'pfsense@ntfy.example.com',
      headers: new Headers(),
      raw: new Blob([rawEmail]).stream(),
    };

    await worker.email(message, env);

    expect(mockFetch).toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.3.0
   */
  it('ignores an email when the config is invalid', async () => {
    const mockFetch: Tests_Worker_Index_CreateWorker_IgnoresAnEmailWhenTheConfigIsInvalid_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const worker: Tests_Worker_Index_CreateWorker_IgnoresAnEmailWhenTheConfigIsInvalid_Worker = createWorker({
      ...mockEmailConfig,
      contexts: 'not-a-list',
    });
    const rawEmail: Tests_Worker_Index_CreateWorker_IgnoresAnEmailWhenTheConfigIsInvalid_RawEmail = [
      'From: sender@example.com',
      'To: pfsense@ntfy.example.com',
      'Subject: Test Alert',
      'Content-Type: text/plain',
      '',
      'This is a test email body.',
    ].join('\r\n');
    const message: Tests_Worker_Index_CreateWorker_IgnoresAnEmailWhenTheConfigIsInvalid_Message = {
      from: 'sender@example.com',
      to: 'pfsense@ntfy.example.com',
      headers: new Headers(),
      raw: new Blob([rawEmail]).stream(),
    };

    await worker.email(message, env);

    expect(mockFetch).not.toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.8.1
   */
  it('routes inbound email by SMTP envelope recipient rather than the visible To header', async () => {
    const mockFetch: Tests_Worker_Index_CreateWorker_RoutesInboundEmailBySMTPEnvelopeRecipientRatherThanTheVisibleToHeader_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const worker: Tests_Worker_Index_CreateWorker_RoutesInboundEmailBySMTPEnvelopeRecipientRatherThanTheVisibleToHeader_Worker = createWorker(mockEmailConfig);
    const bccEmail: Tests_Worker_Index_CreateWorker_RoutesInboundEmailBySMTPEnvelopeRecipientRatherThanTheVisibleToHeader_BccEmail = [
      'From: sender@example.com',
      'To: mailing-list@example.com',
      'Subject: BCC Alert',
      'Content-Type: text/plain',
      '',
      'Routed via envelope recipient.',
    ].join('\r\n');

    await worker.email({
      from: 'sender@example.com',
      to: 'pfsense@ntfy.example.com',
      headers: new Headers(),
      raw: new Blob([bccEmail]).stream(),
    }, env);

    expect(mockFetch).toHaveBeenCalledTimes(1);

    const spoofedHeaderEmail: Tests_Worker_Index_CreateWorker_RoutesInboundEmailBySMTPEnvelopeRecipientRatherThanTheVisibleToHeader_SpoofedHeaderEmail = [
      'From: sender@example.com',
      'To: pfsense@ntfy.example.com',
      'Subject: Spoofed Visible To',
      'Content-Type: text/plain',
      '',
      'Envelope recipient is unknown.',
    ].join('\r\n');

    await worker.email({
      from: 'sender@example.com',
      to: 'unknown@ntfy.example.com',
      headers: new Headers(),
      raw: new Blob([spoofedHeaderEmail]).stream(),
    }, env);

    expect(mockFetch).toHaveBeenCalledTimes(1);

    await worker.email({
      from: 'sender@example.com',
      to: '  <PFSENSE@ntfy.example.com>  ',
      headers: new Headers(),
      raw: new Blob([bccEmail]).stream(),
    }, env);

    expect(mockFetch).toHaveBeenCalledTimes(2);

    await worker.email({
      from: 'sender@example.com',
      to: 'pfsense',
      headers: new Headers(),
      raw: new Blob([bccEmail]).stream(),
    }, env);

    expect(mockFetch).toHaveBeenCalledTimes(2);

    return;
  });

  return;
});

/**
 * Tests - Worker - Handle Request.
 *
 * @since 2.0.0
 */
describe('handleRequest', () => {
  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('processes a valid POST request through the pipeline', async () => {
    const request: Tests_Worker_Index_HandleRequest_ProcessesAValidPOSTRequestThroughThePipeline_Request = new Request('https://abc123.ntfy.example.com/', {
      method: 'POST',
      body: 'Hello world',
    });
    const response: Tests_Worker_Index_HandleRequest_ProcessesAValidPOSTRequestThroughThePipeline_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(200);

    const body: Tests_Worker_Index_HandleRequest_ProcessesAValidPOSTRequestThroughThePipeline_Body = await response.json();

    expect(body['status']).toBe('success');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.3.0
   */
  it('preserves binary request bodies as attachments', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_PreservesBinaryRequestBodiesAsAttachments_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const bytes: Tests_Worker_Index_HandleRequest_PreservesBinaryRequestBodiesAsAttachments_Bytes = new Uint8Array([
      137,
      80,
      78,
      71,
      0,
      255,
    ]);
    const request: Tests_Worker_Index_HandleRequest_PreservesBinaryRequestBodiesAsAttachments_Request = new Request('https://abc123.ntfy.example.com/', {
      method: 'POST',
      headers: { 'Content-Type': 'image/png' },
      body: bytes.buffer,
    });
    const response: Tests_Worker_Index_HandleRequest_PreservesBinaryRequestBodiesAsAttachments_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(200);

    expect(mockFetch).toHaveBeenCalledOnce();

    expect(mockFetch).toHaveBeenCalledWith('https://ntfy.alpha.example.com/test-topic', expect.objectContaining({ method: 'PUT' }));

    expect(new Uint8Array((mockFetch.mock.calls[0]![1] as RequestInit)['body'] as ArrayBuffer)).toEqual(bytes);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.8.0
   */
  it('sends attachment only ntfy JSON as single PUT even with visitor info enabled', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const config: Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_Config = {
      ...mockConfig,
      contexts: [{
        name: 'JSON Report Context',
        type: 'http',
        id: 'jsonattach',
        interpreter: 'ntfy-json',
        topic: 'reports',
        mode: 'send-once',
        show_visitor_info: true,
        primary_server: 'alpha',
        servers: ['alpha'],
      }],
    };
    const request: Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_Request = new Request('https://jsonattach.ntfy.example.com/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'cf-connecting-ip': '203.0.113.42',
      },
      body: JSON.stringify({
        title: 'ADT Diagnostic Report',
        priority: 4,
        tags: [
          'warning',
          'adt',
        ],
        attachment: '{"panel":"armed","ok":true}',
        filename: 'adt-report.json',
        attachment_message: 'Panel diagnostic snapshot attached.',
      }),
    });

    Object.defineProperty(request, 'cf', {
      value: {
        country: 'US',
        region: 'Texas',
        colo: 'DFW',
        latitude: '32.77',
        longitude: '-96.79',
        asOrganization: 'Example ISP',
        asn: 64512,
      },
    });

    const response: Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_Response = await handleRequest(request, config, undefined, outbox);

    expect(response['status']).toBe(200);

    expect(mockFetch).toHaveBeenCalledOnce();

    expect(mockFetch).toHaveBeenCalledWith('https://ntfy.alpha.example.com/reports', expect.objectContaining({
      method: 'PUT',
      headers: expect.objectContaining({
        'X-Title': 'ADT Diagnostic Report',
        'X-Priority': '4',
        'X-Tags': 'warning,adt',
        'X-Message': 'Panel diagnostic snapshot attached.',
        'X-Filename': 'adt-report.json',
      }),
    }));

    const putInit: Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_PutInit = mockFetch.mock.calls[0]![1];
    const putBody: Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_PutBody = new TextDecoder('utf-8').decode(putInit['body'] as ArrayBuffer);

    expect(putBody).toBe('{"panel":"armed","ok":true}');

    const invalidRequest: Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_InvalidRequest = new Request(request['url'], {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Diagnostic summary 📋',
        attachment: 'Diagnostic snapshot',
        filename: 'diagnostics.txt',
      }),
    });
    const invalidResponse: Tests_Worker_Index_HandleRequest_SendsAttachmentOnlyNtfyJSONAsSinglePUTEvenWithVisitorInfoEnabled_InvalidResponse = await handleRequest(invalidRequest, config, undefined, outbox);

    expect(invalidResponse['status']).toBe(422);

    expect(mockFetch).toHaveBeenCalledOnce();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.8.0
   */
  it('sends body and inline attachment without leaking filename onto Stage 1 POST', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const config: Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_Config = {
      ...mockConfig,
      contexts: [{
        name: 'JSON Report Context',
        type: 'http',
        id: 'jsonboth',
        interpreter: 'ntfy-json',
        topic: 'reports',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'alpha',
        servers: ['alpha'],
      }],
    };
    const request: Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_Request = new Request('https://jsonboth.ntfy.example.com/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'ADT Diagnostic Report',
        body: 'Summary message before attachment.',
        priority: 4,
        tags: ['warning'],
        attachment: '{"panel":"armed"}',
        filename: 'adt-report.json',
        attachment_message: 'Panel diagnostic snapshot attached.',
      }),
    });
    const response: Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_Response = await handleRequest(request, config, undefined, outbox);

    expect(response['status']).toBe(200);

    expect(mockFetch).toHaveBeenCalledTimes(2);

    expect(mockFetch).toHaveBeenNthCalledWith(1, 'https://ntfy.alpha.example.com/reports', expect.objectContaining({
      method: 'POST',
      body: 'Summary message before attachment.',
    }));

    const postHeaders: Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_PostHeaders = (mockFetch.mock.calls[0]![1] as RequestInit)['headers'] as Tests_Worker_Index_HandleRequest_SendsBodyAndInlineAttachmentWithoutLeakingFilenameOntoStage1POST_PostHeaders;

    expect(postHeaders['X-Filename']).toBeUndefined();

    expect(mockFetch).toHaveBeenNthCalledWith(2, 'https://ntfy.alpha.example.com/reports', expect.objectContaining({
      method: 'PUT',
      headers: expect.objectContaining({
        'X-Title': 'ADT Diagnostic Report',
        'X-Priority': '4',
        'X-Tags': 'warning',
        'X-Message': 'Panel diagnostic snapshot attached.',
        'X-Filename': 'adt-report.json',
      }),
    }));

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('serves landing page for GET requests', async () => {
    const request: Tests_Worker_Index_HandleRequest_ServesLandingPageForGETRequests_Request = new Request('https://abc123.ntfy.example.com/', {
      method: 'GET',
    });
    const response: Tests_Worker_Index_HandleRequest_ServesLandingPageForGETRequests_Response = await handleRequest(request, mockConfig, undefined, outbox);
    const contentType: Tests_Worker_Index_HandleRequest_ServesLandingPageForGETRequests_ContentType = response.headers.get('content-type');

    expect(contentType).toContain('text/html');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('returns 405 for unsupported methods', async () => {
    const request: Tests_Worker_Index_HandleRequest_Returns405ForUnsupportedMethods_Request = new Request('https://abc123.ntfy.example.com/', {
      method: 'DELETE',
    });
    const response: Tests_Worker_Index_HandleRequest_Returns405ForUnsupportedMethods_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(405);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('returns 404 for unmatched subdomain', async () => {
    const request: Tests_Worker_Index_HandleRequest_Returns404ForUnmatchedSubdomain_Request = new Request('https://unknown.ntfy.example.com/', {
      method: 'POST',
      body: 'test',
    });
    const response: Tests_Worker_Index_HandleRequest_Returns404ForUnmatchedSubdomain_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(404);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.3.0
   */
  it('routes a localhost request by its context header', async () => {
    const request: Tests_Worker_Index_HandleRequest_RoutesALocalhostRequestByItsContextHeader_Request = new Request('http://localhost/', {
      method: 'POST',
      headers: { 'X-NRP-Context': 'abc123' },
      body: 'Hello world',
    });
    const response: Tests_Worker_Index_HandleRequest_RoutesALocalhostRequestByItsContextHeader_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(200);

    const body: Tests_Worker_Index_HandleRequest_RoutesALocalhostRequestByItsContextHeader_Body = await response.json();

    expect(body['status']).toBe('success');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.3.0
   */
  it('ignores the context header outside localhost', async () => {
    const request: Tests_Worker_Index_HandleRequest_IgnoresTheContextHeaderOutsideLocalhost_Request = new Request('https://unknown.ntfy.example.com/', {
      method: 'POST',
      headers: { 'X-NRP-Context': 'abc123' },
      body: 'test',
    });
    const response: Tests_Worker_Index_HandleRequest_IgnoresTheContextHeaderOutsideLocalhost_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(404);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('succeeds with correct token in Authorization header', async () => {
    const request: Tests_Worker_Index_HandleRequest_SucceedsWithCorrectTokenInAuthorizationHeader_Request = new Request('https://secured.ntfy.example.com/', {
      method: 'POST',
      body: 'Authenticated request',
      headers: { Authorization: 'Bearer my-secret-token' },
    });
    const response: Tests_Worker_Index_HandleRequest_SucceedsWithCorrectTokenInAuthorizationHeader_Response = await handleRequest(request, mockConfigWithToken, undefined, outbox);

    expect(response['status']).toBe(200);

    const body: Tests_Worker_Index_HandleRequest_SucceedsWithCorrectTokenInAuthorizationHeader_Body = await response.json();

    expect(body['status']).toBe('success');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('returns 403 with wrong token', async () => {
    const request: Tests_Worker_Index_HandleRequest_Returns403WithWrongToken_Request = new Request('https://secured.ntfy.example.com/', {
      method: 'POST',
      body: 'Authenticated request',
      headers: { Authorization: 'Bearer wrong-token' },
    });
    const response: Tests_Worker_Index_HandleRequest_Returns403WithWrongToken_Response = await handleRequest(request, mockConfigWithToken, undefined, outbox);

    expect(response['status']).toBe(403);

    const body: Tests_Worker_Index_HandleRequest_Returns403WithWrongToken_Body = await response.json();

    expect(body['message']).toBe('Unauthorized');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('returns 403 with no Authorization header when token required', async () => {
    const request: Tests_Worker_Index_HandleRequest_Returns403WithNoAuthorizationHeaderWhenTokenRequired_Request = new Request('https://secured.ntfy.example.com/', {
      method: 'POST',
      body: 'No auth header',
    });
    const response: Tests_Worker_Index_HandleRequest_Returns403WithNoAuthorizationHeaderWhenTokenRequired_Response = await handleRequest(request, mockConfigWithToken, undefined, outbox);

    expect(response['status']).toBe(403);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('passes through when no token configured', async () => {
    const request: Tests_Worker_Index_HandleRequest_PassesThroughWhenNoTokenConfigured_Request = new Request('https://abc123.ntfy.example.com/', {
      method: 'POST',
      body: 'No auth needed',
    });
    const response: Tests_Worker_Index_HandleRequest_PassesThroughWhenNoTokenConfigured_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(200);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('sends error notification when auth fails and error_topic configured', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_SendsErrorNotificationWhenAuthFailsAndErrorTopicConfigured_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const request: Tests_Worker_Index_HandleRequest_SendsErrorNotificationWhenAuthFailsAndErrorTopicConfigured_Request = new Request('https://errctx.ntfy.example.com/', {
      method: 'POST',
      body: 'Bad auth',
      headers: { Authorization: 'Bearer wrong' },
    });
    const response: Tests_Worker_Index_HandleRequest_SendsErrorNotificationWhenAuthFailsAndErrorTopicConfigured_Response = await handleRequest(request, mockConfigWithErrorTopic, undefined, outbox);

    expect(response['status']).toBe(403);

    expect(mockFetch).toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.3.0
   */
  it('processes later notifications after an error-topic attachment fails', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_MockFetch = vi.fn()
      .mockResolvedValueOnce(new Response('too large', { status: 413 }));
    const enqueue: Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_Enqueue = vi.fn().mockResolvedValue({
      deliveryId: 'later-delivery',
      state: 'delivered',
      pending: 0,
      sendResult: {
        results: [{
          name: 'alpha',
          success: true,
          status: 200,
          stages: ['stage-1: ok'],
        }],
        fallbackUsed: false,
      },
    });
    const isolatedOutbox: Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_IsolatedOutbox = {
      getByName: vi.fn(() => ({ enqueue })),
    };

    vi.stubGlobal('fetch', mockFetch);

    const failedRequest: Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_FailedRequest = new Request('https://errctx.ntfy.example.com/', {
      method: 'POST',
      body: 'Bad auth',
      headers: { Authorization: 'Bearer wrong' },
    });
    const failedResponse: Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_FailedResponse = await handleRequest(failedRequest, mockConfigWithErrorTopic, undefined, isolatedOutbox);

    expect(failedResponse['status']).toBe(403);

    expect(mockFetch).toHaveBeenCalledOnce();

    expect(mockFetch).toHaveBeenCalledWith('https://ntfy.alpha.example.com/error-notifications', expect.objectContaining({ method: 'PUT' }));

    expect(enqueue).not.toHaveBeenCalled();

    const validRequest: Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_ValidRequest = new Request('https://errctx.ntfy.example.com/', {
      method: 'POST',
      body: 'Later alert',
      headers: { Authorization: 'Bearer my-secret-token' },
    });
    const validResponse: Tests_Worker_Index_HandleRequest_ProcessesLaterNotificationsAfterAnErrorTopicAttachmentFails_ValidResponse = await handleRequest(validRequest, mockConfigWithErrorTopic, undefined, isolatedOutbox);

    expect(validResponse['status']).toBe(200);

    expect(enqueue).toHaveBeenCalledOnce();

    expect(enqueue).toHaveBeenCalledWith(expect.objectContaining({ topic: 'error-topic' }));

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.1.0
   */
  it('suppresses auth error notification when error_events excludes authentication', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_SuppressesAuthErrorNotificationWhenErrorEventsExcludesAuthentication_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const request: Tests_Worker_Index_HandleRequest_SuppressesAuthErrorNotificationWhenErrorEventsExcludesAuthentication_Request = new Request('https://filtered.ntfy.example.com/', {
      method: 'POST',
      body: 'Bad auth',
      headers: { Authorization: 'Bearer wrong' },
    });
    const response: Tests_Worker_Index_HandleRequest_SuppressesAuthErrorNotificationWhenErrorEventsExcludesAuthentication_Response = await handleRequest(request, mockConfigWithErrorTopicAndErrorEvents, undefined, outbox);

    expect(response['status']).toBe(403);

    expect(mockFetch).not.toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.4.0
   */
  it('accepts one message with a session token from the session path', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('ok', { status: 200 })));

    const kv: Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_Kv = createMockKv();
    const sessionRequest: Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_SessionRequest = new Request('https://sessioned.ntfy.example.com/session', {
      method: 'POST',
      headers: { 'CF-Connecting-IP': '203.0.113.10' },
    });
    const sessionResponse: Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_SessionResponse = await handleRequest(sessionRequest, mockConfigWithSession, kv, outbox);

    expect(sessionResponse['status']).toBe(200);

    const sessionBody: Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_SessionBody = await sessionResponse.json();

    expect(sessionBody['expires_in']).toBe(300);

    const messageRequest: Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_MessageRequest = new Request('https://sessioned.ntfy.example.com/', {
      method: 'POST',
      body: 'Session request',
      headers: {
        'Authorization': `Bearer ${sessionBody['token']}`,
        'CF-Connecting-IP': '203.0.113.10',
      },
    });
    const messageResponse: Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_MessageResponse = await handleRequest(messageRequest, mockConfigWithSession, kv, outbox);

    expect(messageResponse['status']).toBe(200);

    const replayRequest: Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_ReplayRequest = new Request('https://sessioned.ntfy.example.com/', {
      method: 'POST',
      body: 'Session request',
      headers: {
        'Authorization': `Bearer ${sessionBody['token']}`,
        'CF-Connecting-IP': '203.0.113.10',
      },
    });
    const replayResponse: Tests_Worker_Index_HandleRequest_AcceptsOneMessageWithASessionTokenFromTheSessionPath_ReplayResponse = await handleRequest(replayRequest, mockConfigWithSession, kv, outbox);

    expect(replayResponse['status']).toBe(403);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.4.0
   */
  it('rejects a message without a session token when sessions are on', async () => {
    const request: Tests_Worker_Index_HandleRequest_RejectsAMessageWithoutASessionTokenWhenSessionsAreOn_Request = new Request('https://sessioned.ntfy.example.com/', {
      method: 'POST',
      body: 'No session',
      headers: { 'CF-Connecting-IP': '203.0.113.10' },
    });
    const response: Tests_Worker_Index_HandleRequest_RejectsAMessageWithoutASessionTokenWhenSessionsAreOn_Response = await handleRequest(request, mockConfigWithSession, createMockKv(), outbox);

    expect(response['status']).toBe(403);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.4.0
   */
  it('returns 404 on the session path when sessions are off', async () => {
    const request: Tests_Worker_Index_HandleRequest_Returns404OnTheSessionPathWhenSessionsAreOff_Request = new Request('https://abc123.ntfy.example.com/session', {
      method: 'POST',
    });
    const response: Tests_Worker_Index_HandleRequest_Returns404OnTheSessionPathWhenSessionsAreOff_Response = await handleRequest(request, mockConfig, createMockKv(), outbox);

    expect(response['status']).toBe(404);

    const body: Tests_Worker_Index_HandleRequest_Returns404OnTheSessionPathWhenSessionsAreOff_Body = await response.json();

    expect(body['message']).toBe('Sessions are not enabled for this context');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.0
   */
  it('accepts a request on the secret path', async () => {
    const request: Tests_Worker_Index_HandleRequest_AcceptsARequestOnTheSecretPath_Request = new Request('https://statushook.ntfy.example.com/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4', {
      method: 'POST',
      body: 'Status update',
    });
    const response: Tests_Worker_Index_HandleRequest_AcceptsARequestOnTheSecretPath_Response = await handleRequest(request, mockConfigWithSecretPath, undefined, outbox);

    expect(response['status']).toBe(200);

    const body: Tests_Worker_Index_HandleRequest_AcceptsARequestOnTheSecretPath_Body = await response.json();

    expect(body['status']).toBe('success');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.0
   */
  it('accepts the secret path with one trailing slash', async () => {
    const request: Tests_Worker_Index_HandleRequest_AcceptsTheSecretPathWithOneTrailingSlash_Request = new Request('https://statushook.ntfy.example.com/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4/', {
      method: 'POST',
      body: 'Status update',
    });
    const response: Tests_Worker_Index_HandleRequest_AcceptsTheSecretPathWithOneTrailingSlash_Response = await handleRequest(request, mockConfigWithSecretPath, undefined, outbox);

    expect(response['status']).toBe(200);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.0
   */
  it('answers a wrong secret path exactly like an unknown host without notifying', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const paths: Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_Paths = [
      '/',
      '/wrong',
      '/k3j9x0q2m7v4b8n1',
      '/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4/extra',
      '/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4//',
      '/K3J9X0Q2M7V4B8N1C6Z5L0P9W2E7R4T1Y8U3I6O0A5S2D9F4',
      '/session',
      '/inbound/',
      '/inbound/wrong',
      '/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4/extra',
      '/inbound/K3J9X0Q2M7V4B8N1C6Z5L0P9W2E7R4T1Y8U3I6O0A5S2D9F4',
      '/other/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
    ];
    const responses: Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_Responses = await Promise.all(paths.map((path) => handleRequest(new Request(`https://statushook.ntfy.example.com${path}`, {
      method: 'POST',
      body: '<?xml version="1.0"?><probe/>',
      headers: { 'Content-Type': 'application/xml' },
    }), mockConfigWithSecretPath, undefined, outbox)));
    const notFoundRequest: Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_NotFoundRequest = new Request('https://statushook.ntfy.example.com/', {
      method: 'POST',
      body: '<?xml version="1.0"?><probe/>',
      headers: { 'Content-Type': 'application/xml' },
    });
    const notFoundResponse: Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_NotFoundResponse = await handleRequest(notFoundRequest, mockConfig, undefined, outbox);
    const notFoundBody: Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_NotFoundBody = await notFoundResponse.text();
    const bodies: Tests_Worker_Index_HandleRequest_AnswersAWrongSecretPathExactlyLikeAnUnknownHostWithoutNotifying_Bodies = await Promise.all(responses.map((response) => response.text()));

    for (const response of responses) {
      expect(response['status']).toBe(404);

      expect([...response['headers'].entries()]).toEqual([...notFoundResponse['headers'].entries()]);
    }

    expect(bodies).toEqual(paths.map(() => notFoundBody));

    expect(notFoundBody).toContain('No context found for http identifier: statushook');

    expect(mockFetch).not.toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.0
   */
  it('redacts the secret path in authentication error attachments', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const request: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_Request = new Request('https://statusauth.ntfy.example.com/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4?source=test', {
      method: 'POST',
      body: 'Bad auth',
      headers: { Authorization: 'Bearer wrong' },
    });
    const response: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_Response = await handleRequest(request, mockConfigWithSecretPath, undefined, outbox);

    expect(response['status']).toBe(403);

    expect(mockFetch).toHaveBeenCalledOnce();

    const attachmentInit: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_AttachmentInit = mockFetch.mock.calls[0]![1];
    const attachmentText: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_AttachmentText = new TextDecoder().decode(attachmentInit['body'] as Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInAuthenticationErrorAttachments_AttachmentBody);

    expect(attachmentText).toContain('"url": "https://statusauth.ntfy.example.com/REDACTED?source=test"');

    expect(attachmentText).not.toContain('k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.0
   */
  it('redacts the secret path in interpretation error attachments', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const request: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_Request = new Request('https://statusjson.ntfy.example.com/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4', {
      method: 'POST',
      body: JSON.stringify({ unexpected: true }),
      headers: { 'Content-Type': 'application/json' },
    });
    const response: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_Response = await handleRequest(request, mockConfigWithSecretPath, undefined, outbox);

    expect(response['status']).toBe(422);

    expect(mockFetch).toHaveBeenCalledOnce();

    const attachmentInit: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_AttachmentInit = mockFetch.mock.calls[0]![1];
    const attachmentText: Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_AttachmentText = new TextDecoder().decode(attachmentInit['body'] as Tests_Worker_Index_HandleRequest_RedactsTheSecretPathInInterpretationErrorAttachments_AttachmentBody);

    expect(attachmentText).toContain('"url": "https://statusjson.ntfy.example.com/REDACTED"');

    expect(attachmentText).not.toContain('k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.0
   */
  it('keeps every path open for a context without a secret path', async () => {
    const request: Tests_Worker_Index_HandleRequest_KeepsEveryPathOpenForAContextWithoutASecretPath_Request = new Request('https://abc123.ntfy.example.com/any/path', {
      method: 'POST',
      body: 'Hello world',
    });
    const response: Tests_Worker_Index_HandleRequest_KeepsEveryPathOpenForAContextWithoutASecretPath_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(200);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.3
   */
  it('redirects plain http requests to https', async () => {
    const request: Tests_Worker_Index_HandleRequest_RedirectsPlainHttpRequestsToHttps_Request = new Request('http://abc123.ntfy.example.com/alerts?source=nas', {
      method: 'POST',
      body: 'Hello world',
    });
    const response: Tests_Worker_Index_HandleRequest_RedirectsPlainHttpRequestsToHttps_Response = await handleRequest(request, mockConfig, undefined, outbox);

    expect(response['status']).toBe(301);

    expect(response.headers.get('location')).toBe('https://abc123.ntfy.example.com/alerts?source=nas');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.3
   */
  it('rejects an empty request body as an unknown content type', async () => {
    const request: Tests_Worker_Index_HandleRequest_RejectsAnEmptyRequestBodyAsAnUnknownContentType_Request = new Request('https://abc123.ntfy.example.com/', {
      method: 'POST',
    });
    const response: Tests_Worker_Index_HandleRequest_RejectsAnEmptyRequestBodyAsAnUnknownContentType_Response = await handleRequest(request, mockConfig, undefined, outbox);
    const body: Tests_Worker_Index_HandleRequest_RejectsAnEmptyRequestBodyAsAnUnknownContentType_Body = await response.json();

    expect(response['status']).toBe(400);

    expect(body).toEqual({
      status: 'error',
      message: 'Unknown content type',
    });

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.3
   */
  it('answers ignored when the interpreter skips the payload', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));
    const config: Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_Config = {
      ...mockConfig,
      contexts: [{
        id: 'status',
        name: 'status-context',
        type: 'http' as const,
        interpreter: 'statuspage' as const,
        topic: 'status-topic',
        error_topic: undefined,
        mode: 'send-once' as const,
        show_visitor_info: false,
        primary_server: 'alpha',
        servers: ['alpha'],
      }],
    };

    vi.stubGlobal('fetch', mockFetch);

    const request: Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_Request = new Request('https://status.ntfy.example.com/', {
      method: 'POST',
      body: JSON.stringify({
        component_update: {
          new_status: 'operational',
        },
      }),
      headers: { 'Content-Type': 'application/json' },
    });
    const response: Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_Response = await handleRequest(request, config, undefined, outbox);
    const body: Tests_Worker_Index_HandleRequest_AnswersIgnoredWhenTheInterpreterSkipsThePayload_Body = await response.json();

    expect(response['status']).toBe(200);

    expect(body).toEqual({ status: 'ignored' });

    expect(mockFetch).not.toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.3
   */
  it('masks the authorization header in interpretation error reports', async () => {
    const mockFetch: Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));
    const config: Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_Config = {
      ...mockConfig,
      contexts: [{
        id: 'status',
        name: 'status-context',
        type: 'http' as const,
        interpreter: 'statuspage' as const,
        topic: 'status-topic',
        error_topic: 'error-notifications',
        mode: 'send-once' as const,
        show_visitor_info: false,
        primary_server: 'alpha',
        servers: ['alpha'],
      }],
    };

    vi.stubGlobal('fetch', mockFetch);

    const request: Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_Request = new Request('https://status.ntfy.example.com/', {
      method: 'POST',
      body: JSON.stringify({ unexpected: true }),
      headers: {
        'Authorization': 'Bearer private-token-value',
        'Content-Type': 'application/json',
      },
    });
    const response: Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_Response = await handleRequest(request, config, undefined, outbox);
    const attachmentInit: Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_AttachmentInit = mockFetch.mock.calls[0]![1];
    const attachmentText: Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_AttachmentText = new TextDecoder().decode(attachmentInit['body'] as Tests_Worker_Index_HandleRequest_MasksTheAuthorizationHeaderInInterpretationErrorReports_AttachmentBody);

    expect(response['status']).toBe(422);

    expect(mockFetch).toHaveBeenCalledWith('https://ntfy.alpha.example.com/error-notifications', expect.objectContaining({ method: 'PUT' }));

    expect(attachmentText).toContain('"authorization": "REDACTED"');

    expect(attachmentText).not.toContain('private-token-value');

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.3
   */
  it('hides the internal error message unless response output is turned on', async () => {
    const failingOutbox: Tests_Worker_Index_HandleRequest_HidesTheInternalErrorMessageUnlessResponseOutputIsTurnedOn_FailingOutbox = {
      getByName: () => ({
        enqueue: () => Promise.reject(new Error('Durable Object unavailable')),
      }),
    };
    const verboseConfig: Tests_Worker_Index_HandleRequest_HidesTheInternalErrorMessageUnlessResponseOutputIsTurnedOn_VerboseConfig = {
      ...mockConfig,
      settings: {
        ...mockConfig['settings'],
        show_response_output: true,
      },
    };
    const quietResponse: Tests_Worker_Index_HandleRequest_HidesTheInternalErrorMessageUnlessResponseOutputIsTurnedOn_QuietResponse = await handleRequest(new Request('https://abc123.ntfy.example.com/', {
      method: 'POST',
      body: 'Hello world',
    }), mockConfig, undefined, failingOutbox);
    const verboseResponse: Tests_Worker_Index_HandleRequest_HidesTheInternalErrorMessageUnlessResponseOutputIsTurnedOn_VerboseResponse = await handleRequest(new Request('https://abc123.ntfy.example.com/', {
      method: 'POST',
      body: 'Hello world',
    }), verboseConfig, undefined, failingOutbox);

    expect(quietResponse['status']).toBe(500);

    expect(await quietResponse.json()).toEqual({
      status: 'error',
      message: 'Internal server error',
    });

    expect(verboseResponse['status']).toBe(500);

    expect(await verboseResponse.json()).toEqual({
      status: 'error',
      message: 'Durable Object unavailable',
    });

    return;
  });

  return;
});

/**
 * Tests - Worker - Handle Email.
 *
 * @since 2.0.0
 */
describe('handleEmail', () => {
  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('processes a valid email through the pipeline', async () => {
    const mockFetch: Tests_Worker_Index_HandleEmail_ProcessesAValidEmailThroughThePipeline_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const rawEmail: Tests_Worker_Index_HandleEmail_ProcessesAValidEmailThroughThePipeline_RawEmail = [
      'From: sender@example.com',
      'To: pfsense@ntfy.example.com',
      'Subject: Test Alert',
      'Content-Type: text/plain',
      '',
      'This is a test email body.',
    ].join('\r\n');

    await handleEmail(rawEmail, 'sender@example.com', 'pfsense@ntfy.example.com', mockEmailConfig, undefined, outbox);

    expect(mockFetch).toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('silently ignores emails with no matching context', async () => {
    const mockFetch: Tests_Worker_Index_HandleEmail_SilentlyIgnoresEmailsWithNoMatchingContext_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const rawEmail: Tests_Worker_Index_HandleEmail_SilentlyIgnoresEmailsWithNoMatchingContext_RawEmail = [
      'From: sender@example.com',
      'To: unknown@ntfy.example.com',
      'Subject: Test',
      'Content-Type: text/plain',
      '',
      'Body.',
    ].join('\r\n');

    await handleEmail(rawEmail, 'sender@example.com', 'unknown@ntfy.example.com', mockEmailConfig, undefined, outbox);

    expect(mockFetch).not.toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('allows email when no allowed_from is configured', async () => {
    const mockFetch: Tests_Worker_Index_HandleEmail_AllowsEmailWhenNoAllowedFromIsConfigured_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const rawEmail: Tests_Worker_Index_HandleEmail_AllowsEmailWhenNoAllowedFromIsConfigured_RawEmail = [
      'From: anyone@anywhere.com',
      'To: pfsense@ntfy.example.com',
      'Subject: Open Relay',
      'Content-Type: text/plain',
      '',
      'Email from anyone.',
    ].join('\r\n');

    await handleEmail(rawEmail, 'anyone@anywhere.com', 'pfsense@ntfy.example.com', mockEmailConfig, undefined, outbox);

    expect(mockFetch).toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('rejects email from unauthorized sender', async () => {
    const mockFetch: Tests_Worker_Index_HandleEmail_RejectsEmailFromUnauthorizedSender_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const rawEmail: Tests_Worker_Index_HandleEmail_RejectsEmailFromUnauthorizedSender_RawEmail = [
      'From: untrusted@example.com',
      'To: restricted@ntfy.example.com',
      'Subject: Unauthorized',
      'Content-Type: text/plain',
      '',
      'Should be rejected.',
    ].join('\r\n');

    await handleEmail(rawEmail, 'untrusted@example.com', 'restricted@ntfy.example.com', mockEmailConfigWithAllowedFrom, undefined, outbox);

    expect(mockFetch).not.toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.0.0
   */
  it('accepts email from authorized sender', async () => {
    const mockFetch: Tests_Worker_Index_HandleEmail_AcceptsEmailFromAuthorizedSender_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const rawEmail: Tests_Worker_Index_HandleEmail_AcceptsEmailFromAuthorizedSender_RawEmail = [
      'From: trusted@example.com',
      'To: restricted@ntfy.example.com',
      'Subject: Authorized',
      'Content-Type: text/plain',
      '',
      'Should be accepted.',
    ].join('\r\n');

    await handleEmail(rawEmail, 'trusted@example.com', 'restricted@ntfy.example.com', mockEmailConfigWithAllowedFrom, undefined, outbox);

    expect(mockFetch).toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.1.0
   */
  it('suppresses auth error notification when email error_events excludes authentication', async () => {
    const mockFetch: Tests_Worker_Index_HandleEmail_SuppressesAuthErrorNotificationWhenEmailErrorEventsExcludesAuthentication_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const rawEmail: Tests_Worker_Index_HandleEmail_SuppressesAuthErrorNotificationWhenEmailErrorEventsExcludesAuthentication_RawEmail = [
      'From: sender@example.com',
      'To: email-filtered@ntfy.example.com',
      'Subject: Test Alert',
      'Content-Type: text/plain',
      '',
      'This is a test email body.',
    ].join('\r\n');

    await handleEmail(rawEmail, 'sender@example.com', 'email-filtered@ntfy.example.com', mockEmailConfigWithErrorTopicAndErrorEvents, undefined, outbox);

    expect(mockFetch).not.toHaveBeenCalled();

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.3
   */
  it('reports a rejected sender to the error topic', async () => {
    const mockFetch: Tests_Worker_Index_HandleEmail_ReportsARejectedSenderToTheErrorTopic_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));
    const config: Tests_Worker_Index_HandleEmail_ReportsARejectedSenderToTheErrorTopic_Config = {
      ...mockEmailConfigWithAllowedFrom,
      contexts: [{
        id: 'restricted',
        name: 'restricted-email',
        type: 'email' as const,
        interpreter: 'pfsense' as const,
        topic: 'restricted-topic',
        error_topic: 'error-notifications',
        mode: 'send-once' as const,
        show_visitor_info: false,
        primary_server: 'alpha',
        servers: ['alpha'],
        allowed_from: 'trusted@example.com',
      }],
    };

    vi.stubGlobal('fetch', mockFetch);

    const rawEmail: Tests_Worker_Index_HandleEmail_ReportsARejectedSenderToTheErrorTopic_RawEmail = [
      'From: untrusted@example.com',
      'To: restricted@ntfy.example.com',
      'Subject: Unauthorized',
      'Content-Type: text/plain',
      '',
      'Should be reported.',
    ].join('\r\n');

    await handleEmail(rawEmail, 'untrusted@example.com', 'restricted@ntfy.example.com', config, undefined, outbox);

    const calledUrls: Tests_Worker_Index_HandleEmail_ReportsARejectedSenderToTheErrorTopic_CalledUrls = mockFetch.mock.calls.map((call) => String(call[0]));

    expect(calledUrls).toEqual(['https://ntfy.alpha.example.com/error-notifications']);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.3
   */
  it('reports an interpreter failure to the error topic without sending the email', async () => {
    const mockFetch: Tests_Worker_Index_HandleEmail_ReportsAnInterpreterFailureToTheErrorTopicWithoutSendingTheEmail_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));
    const config: Tests_Worker_Index_HandleEmail_ReportsAnInterpreterFailureToTheErrorTopicWithoutSendingTheEmail_Config = {
      ...mockEmailConfig,
      contexts: [{
        id: 'status',
        name: 'status-email',
        type: 'email' as const,
        interpreter: 'statuspage' as const,
        topic: 'status-topic',
        error_topic: 'error-notifications',
        mode: 'send-once' as const,
        show_visitor_info: false,
        primary_server: 'alpha',
        servers: ['alpha'],
        allowed_from: undefined,
      }],
    };

    vi.stubGlobal('fetch', mockFetch);

    const rawEmail: Tests_Worker_Index_HandleEmail_ReportsAnInterpreterFailureToTheErrorTopicWithoutSendingTheEmail_RawEmail = [
      'From: sender@example.com',
      'To: status@ntfy.example.com',
      'Subject: Not a Statuspage payload',
      'Content-Type: text/plain',
      '',
      'Plain text the Statuspage interpreter cannot read.',
    ].join('\r\n');

    await handleEmail(rawEmail, 'sender@example.com', 'status@ntfy.example.com', config, undefined, outbox);

    const calledUrls: Tests_Worker_Index_HandleEmail_ReportsAnInterpreterFailureToTheErrorTopicWithoutSendingTheEmail_CalledUrls = mockFetch.mock.calls.map((call) => String(call[0]));

    expect(calledUrls).toEqual(['https://ntfy.alpha.example.com/error-notifications']);

    return;
  });

  /**
   * Tests - Worker.
   *
   * @since 2.6.3
   */
  it('accepts the email without throwing when delivery fails', async () => {
    const failingOutbox: Tests_Worker_Index_HandleEmail_AcceptsTheEmailWithoutThrowingWhenDeliveryFails_FailingOutbox = {
      getByName: () => ({
        enqueue: () => Promise.reject(new Error('Durable Object unavailable')),
      }),
    };
    const infoSpy: Tests_Worker_Index_HandleEmail_AcceptsTheEmailWithoutThrowingWhenDeliveryFails_InfoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined);
    const rawEmail: Tests_Worker_Index_HandleEmail_AcceptsTheEmailWithoutThrowingWhenDeliveryFails_RawEmail = [
      'From: sender@example.com',
      'To: pfsense@ntfy.example.com',
      'Subject: fw.local - Notification',
      'Content-Type: text/plain',
      '',
      'Gateway WAN is down',
    ].join('\r\n');

    await expect(handleEmail(rawEmail, 'sender@example.com', 'pfsense@ntfy.example.com', mockEmailConfig, undefined, failingOutbox)).resolves.toBeUndefined();

    expect(infoSpy).toHaveBeenCalledWith(JSON.stringify({
      debug: 'fatal_email_error',
      error: 'Durable Object unavailable',
    }));

    return;
  });

  return;
});

/**
 * Tests - Worker - Mock Workers Dev Config.
 *
 * @since 2.7.0
 */
const mockWorkersDevConfig: Tests_Worker_Index_MockWorkersDevConfig = {
  ...mockConfig,
  settings: {
    worker_name: 'test-worker',
    show_response_output: false,
  },
};

/**
 * Tests - Worker - Mock Workers Dev Config With Secret Path.
 *
 * @since 2.7.0
 */
const mockWorkersDevConfigWithSecretPath: Tests_Worker_Index_MockWorkersDevConfigWithSecretPath = {
  ...mockConfigWithSecretPath,
  settings: mockWorkersDevConfig['settings'],
};

/**
 * Tests - Worker - Mock Workers Dev Config With Session.
 *
 * @since 2.7.0
 */
const mockWorkersDevConfigWithSession: Tests_Worker_Index_MockWorkersDevConfigWithSession = {
  ...mockConfigWithSession,
  settings: mockWorkersDevConfig['settings'],
};

/**
 * Tests - Worker - Workers Dev Routing.
 *
 * @since 2.7.0
 */
describe('workersDevRouting', () => {
  it('routes a request by the first path segment', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('ok', { status: 200 })));

    const responses: Tests_Worker_Index_WorkersDevRouting_RoutesARequestByTheFirstPathSegment_Responses = await Promise.all([
      'https://test-worker.team.workers.dev/abc123',
      'https://test-worker.team.workers.dev/abc123/',
      'https://test-worker.team.workers.dev/abc123/any/path',
    ].map((url) => handleRequest(new Request(url, {
      method: 'POST',
      body: 'Hello world',
    }), mockWorkersDevConfig, undefined, outbox)));

    expect(responses.map((response) => response['status'])).toEqual([
      200,
      200,
      200,
    ]);

    return;
  });

  it('answers an unknown or missing path segment with 404', async () => {
    const responses: Tests_Worker_Index_WorkersDevRouting_AnswersAnUnknownOrMissingPathSegmentWith404_Responses = await Promise.all([
      'https://test-worker.team.workers.dev/',
      'https://test-worker.team.workers.dev/unknown',
      'https://abc123.team.workers.dev/',
    ].map((url) => handleRequest(new Request(url, {
      method: 'POST',
      body: 'Hello world',
    }), mockWorkersDevConfig, undefined, outbox)));

    expect(responses.map((response) => response['status'])).toEqual([
      404,
      404,
      404,
    ]);

    return;
  });

  it('checks the secret path after the context segment', async () => {
    const mockFetch: Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const accepted: Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_Accepted = await Promise.all([
      '/statushook/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
      '/statushook/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4/',
    ].map((path) => handleRequest(new Request(`https://test-worker.team.workers.dev${path}`, {
      method: 'POST',
      body: 'Status update',
    }), mockWorkersDevConfigWithSecretPath, undefined, outbox)));
    const rejected: Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_Rejected = await Promise.all([
      '/statushook',
      '/statushook/',
      '/statushook/inbound/wrong',
      '/statushook//inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
      '/statushook/statushook/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
    ].map((path) => handleRequest(new Request(`https://test-worker.team.workers.dev${path}`, {
      method: 'POST',
      body: 'Probe',
    }), mockWorkersDevConfigWithSecretPath, undefined, outbox)));
    const unknown: Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_Unknown = await handleRequest(new Request('https://test-worker.team.workers.dev/statushook', {
      method: 'POST',
      body: 'Probe',
    }), mockWorkersDevConfig, undefined, outbox);
    const unknownBody: Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_UnknownBody = await unknown.text();
    const rejectedBodies: Tests_Worker_Index_WorkersDevRouting_ChecksTheSecretPathAfterTheContextSegment_RejectedBodies = await Promise.all(rejected.map((response) => response.text()));

    expect(accepted.map((response) => response['status'])).toEqual([
      200,
      200,
    ]);

    // A wrong secret path answers exactly like a context that doesn't exist.
    for (const response of rejected) {
      expect(response['status']).toBe(404);

      expect([...response['headers'].entries()]).toEqual([...unknown['headers'].entries()]);
    }

    expect(rejectedBodies).toEqual(rejected.map(() => unknownBody));

    expect(mockFetch).toHaveBeenCalledTimes(2);

    return;
  });

  it('hands out session tokens on the context session path', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('ok', { status: 200 })));

    const response: Tests_Worker_Index_WorkersDevRouting_HandsOutSessionTokensOnTheContextSessionPath_Response = await handleRequest(new Request('https://test-worker.team.workers.dev/sessioned/session', {
      method: 'POST',
      headers: { 'CF-Connecting-IP': '203.0.113.10' },
    }), mockWorkersDevConfigWithSession, createMockKv(), outbox);
    const body: Tests_Worker_Index_WorkersDevRouting_HandsOutSessionTokensOnTheContextSessionPath_Body = await response.json();

    expect(response['status']).toBe(200);

    expect(body['expires_in']).toBe(300);

    return;
  });

  it('keeps the context segment and redacts the secret in error attachments', async () => {
    const mockFetch: Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_MockFetch = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }));

    vi.stubGlobal('fetch', mockFetch);

    const response: Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_Response = await handleRequest(new Request('https://test-worker.team.workers.dev/statusauth/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4?source=test', {
      method: 'POST',
      body: 'Bad auth',
      headers: { Authorization: 'Bearer wrong' },
    }), mockWorkersDevConfigWithSecretPath, undefined, outbox);
    const attachmentInit: Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_AttachmentInit = mockFetch.mock.calls[0]![1];
    const attachmentText: Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_AttachmentText = new TextDecoder().decode(attachmentInit['body'] as Tests_Worker_Index_WorkersDevRouting_KeepsTheContextSegmentAndRedactsTheSecretInErrorAttachments_AttachmentBody);

    expect(response['status']).toBe(403);

    expect(attachmentText).toContain('"url": "https://test-worker.team.workers.dev/statusauth/REDACTED?source=test"');

    expect(attachmentText).not.toContain('k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4');

    return;
  });

  it('lets a localhost context header name the context without a base domain', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('ok', { status: 200 })));

    const responses: Tests_Worker_Index_WorkersDevRouting_LetsALocalhostContextHeaderNameTheContextWithoutABaseDomain_Responses = await Promise.all([
      new Request('http://localhost/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4', {
        method: 'POST',
        headers: { 'X-NRP-Context': 'statushook' },
        body: 'Status update',
      }),
      new Request('http://localhost/statushook/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4', {
        method: 'POST',
        body: 'Status update',
      }),
      new Request('http://localhost/statushook/inbound/k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4', {
        method: 'POST',
        headers: { 'X-NRP-Context': 'statushook' },
        body: 'Status update',
      }),
    ].map((request) => handleRequest(request, mockWorkersDevConfigWithSecretPath, undefined, outbox)));

    expect(responses.map((response) => response['status'])).toEqual([
      200,
      200,
      404,
    ]);

    return;
  });

  it('redirects plain http on workers.dev to https', async () => {
    const response: Tests_Worker_Index_WorkersDevRouting_RedirectsPlainHttpOnWorkersDevToHttps_Response = await handleRequest(new Request('http://test-worker.team.workers.dev/abc123', {
      method: 'POST',
      body: 'Hello world',
    }), mockWorkersDevConfig, undefined, outbox);

    expect(response['status']).toBe(301);

    expect(response.headers.get('location')).toBe('https://test-worker.team.workers.dev/abc123');

    return;
  });

  it('keeps host routing on the custom domain', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('ok', { status: 200 })));

    const responses: Tests_Worker_Index_WorkersDevRouting_KeepsHostRoutingOnTheCustomDomain_Responses = await Promise.all([
      'https://abc123.ntfy.example.com/unknown',
      'https://unknown.ntfy.example.com/abc123',
    ].map((url) => handleRequest(new Request(url, {
      method: 'POST',
      body: 'Hello world',
    }), mockConfig, undefined, outbox)));

    expect(responses.map((response) => response['status'])).toEqual([
      200,
      404,
    ]);

    return;
  });

  return;
});
