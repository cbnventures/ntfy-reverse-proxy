import {
  beforeEach, describe, expect, it, vi,
} from 'vitest';

import { send } from '../../../worker/pipeline/send.js';

import type {
  Tests_Worker_Pipeline_Send_Messages,
  Tests_Worker_Pipeline_Send_Send_AddsAPartWhenTheFallbackNotePushesAMessageOverTheSizeLimit_FallbackTitles,
  Tests_Worker_Pipeline_Send_Send_AddsAPartWhenTheFallbackNotePushesAMessageOverTheSizeLimit_Result,
  Tests_Worker_Pipeline_Send_Send_FallsBackToNextServerWhenPrimaryFailsInSendOnce_Result,
  Tests_Worker_Pipeline_Send_Send_ForwardsAttachmentMetadataHeadersOnAttachmentOnlyUpload_Attachment,
  Tests_Worker_Pipeline_Send_Send_ForwardsAttachmentMetadataHeadersOnAttachmentOnlyUpload_Result,
  Tests_Worker_Pipeline_Send_Send_HandlesStage2BinaryAttachment_Attachment,
  Tests_Worker_Pipeline_Send_Send_HandlesStage2BinaryAttachment_Result,
  Tests_Worker_Pipeline_Send_Send_NumbersEachPartOfASplitMessageAndStopsAtTheFirstHttpFailure_Result,
  Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_Attachment,
  Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_ErrorResult,
  Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_StatusResult,
  Tests_Worker_Pipeline_Send_Send_ReportsNoFallbackWhenEveryServerFails_Result,
  Tests_Worker_Pipeline_Send_Send_ResumesAtTheFirstUnfinishedStage_Attachment,
  Tests_Worker_Pipeline_Send_Send_ResumesAtTheFirstUnfinishedStage_Result,
  Tests_Worker_Pipeline_Send_Send_SendsNothingWhenTheMessageAndAttachmentWereAlreadyDelivered_Attachment,
  Tests_Worker_Pipeline_Send_Send_SendsNothingWhenTheMessageAndAttachmentWereAlreadyDelivered_Result,
  Tests_Worker_Pipeline_Send_Send_SendsToAllServersInSendAllMode_EveryResult,
  Tests_Worker_Pipeline_Send_Send_SendsToAllServersInSendAllMode_Result,
  Tests_Worker_Pipeline_Send_Send_SendsToPrimaryServerInSendOnceMode_Result,
  Tests_Worker_Pipeline_Send_Send_SkipsStage2IfStage1FailsOnAServer_Attachment,
  Tests_Worker_Pipeline_Send_Send_SkipsStage2IfStage1FailsOnAServer_Result,
  Tests_Worker_Pipeline_Send_Send_UsesStableSequenceIDsAndCheckpointsSuccessfulStages_OnStageSuccess,
  Tests_Worker_Pipeline_Send_Send_UsesStableSequenceIDsAndCheckpointsSuccessfulStages_Result,
  Tests_Worker_Pipeline_Send_Servers,
} from '../../../types/tests/worker/pipeline/send.test.d.ts';

/**
 * Tests - Worker - Pipeline - Send - Mock Fetch.
 *
 * @since 2.0.0
 */
const mockFetch = vi.fn();

vi.stubGlobal('fetch', mockFetch);

/**
 * Tests - Worker - Pipeline - Send - Servers.
 *
 * @since 2.0.0
 */
const servers: Tests_Worker_Pipeline_Send_Servers = [
  {
    name: 'alpha',
    server: 'https://ntfy.alpha.example.com',
    token: 'tk_abc',
  },
  {
    name: 'beta',
    server: 'https://ntfy.beta.example.com',
    token: 'tk_def',
  },
];

/**
 * Tests - Worker - Pipeline - Send - Messages.
 *
 * @since 2.0.0
 */
const messages: Tests_Worker_Pipeline_Send_Messages = [{
  body: 'Test message',
  title: 'Test',
}];

/**
 * Tests - Worker - Pipeline - Send - Send.
 *
 * @since 2.0.0
 */
describe('send', () => {
  beforeEach(() => {
    mockFetch.mockReset();

    return;
  });

  it('sends to primary server in send-once mode', async () => {
    mockFetch.mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const result: Tests_Worker_Pipeline_Send_Send_SendsToPrimaryServerInSendOnceMode_Result = await send({
      messages,
      servers,
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
      visitorIp: '1.2.3.4',
    });

    expect(result['results']).toHaveLength(1);

    expect(result['results'][0]!['success']).toBe(true);

    expect(result['results'][0]!['name']).toBe('alpha');

    return;
  });

  it('falls back to next server when primary fails in send-once', async () => {
    mockFetch
      .mockRejectedValueOnce(new Error('Connection refused'))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const result: Tests_Worker_Pipeline_Send_Send_FallsBackToNextServerWhenPrimaryFailsInSendOnce_Result = await send({
      messages,
      servers,
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
      visitorIp: '1.2.3.4',
    });

    expect(result['results']).toHaveLength(2);

    expect(result['results'][0]!['success']).toBe(false);

    expect(result['results'][1]!['success']).toBe(true);

    expect(result['results'][1]!['name']).toBe('beta');

    expect(result['fallbackUsed']).toBe(true);

    return;
  });

  it('sends to all servers in send-all mode', async () => {
    mockFetch
      .mockResolvedValueOnce(new Response('ok', { status: 200 }))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const result: Tests_Worker_Pipeline_Send_Send_SendsToAllServersInSendAllMode_Result = await send({
      messages,
      servers,
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-all',
      visitorIp: '1.2.3.4',
    });

    expect(result['results']).toHaveLength(2);

    const everyResult: Tests_Worker_Pipeline_Send_Send_SendsToAllServersInSendAllMode_EveryResult = result['results'].every((r) => r['success'] === true);

    expect(everyResult).toBe(true);

    return;
  });

  it('handles Stage 2 binary attachment', async () => {
    mockFetch
      .mockResolvedValueOnce(new Response('ok', { status: 200 }))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const attachment: Tests_Worker_Pipeline_Send_Send_HandlesStage2BinaryAttachment_Attachment = new TextEncoder().encode('binary data').buffer as ArrayBuffer;

    const result: Tests_Worker_Pipeline_Send_Send_HandlesStage2BinaryAttachment_Result = await send({
      messages,
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
      visitorIp: '1.2.3.4',
      attachment,
      filename: 'file.bin',
    });

    expect(mockFetch).toHaveBeenCalledTimes(2);

    expect(result['results'][0]!['stages']).toContain('stage-1: ok');

    expect(result['results'][0]!['stages']).toContain('stage-2: ok');

    return;
  });

  it('forwards attachment metadata headers on attachment only upload', async () => {
    mockFetch.mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const attachment: Tests_Worker_Pipeline_Send_Send_ForwardsAttachmentMetadataHeadersOnAttachmentOnlyUpload_Attachment = new TextEncoder().encode('{"ok":true}').buffer as ArrayBuffer;
    const result: Tests_Worker_Pipeline_Send_Send_ForwardsAttachmentMetadataHeadersOnAttachmentOnlyUpload_Result = await send({
      messages: [],
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
      visitorIp: '1.2.3.4',
      attachment,
      filename: 'report.json',
      attachmentTitle: 'Diagnostic Report',
      attachmentPriority: 4,
      attachmentTags: [
        'warning',
        'report',
      ],
      attachmentMessage: 'See attached report.',
      deliveryId: 'delivery-attach-1',
    });

    expect(mockFetch).toHaveBeenCalledTimes(1);

    expect(mockFetch).toHaveBeenCalledWith('https://ntfy.alpha.example.com/test-topic', {
      method: 'PUT',
      headers: {
        'Authorization': 'Bearer tk_abc',
        'X-Title': 'Diagnostic Report',
        'X-Priority': '4',
        'X-Tags': 'warning,report',
        'X-Message': 'See attached report.',
        'X-Filename': 'report.json',
        'X-Sequence-ID': 'delivery-attach-1-attachment',
        'X-Forwarded-For': '1.2.3.4',
      },
      body: attachment,
    });

    expect(result['results'][0]!['stages']).toEqual(['stage-2: ok']);

    return;
  });

  it('skips Stage 2 if Stage 1 fails on a server', async () => {
    mockFetch.mockRejectedValueOnce(new Error('fail'));

    const attachment: Tests_Worker_Pipeline_Send_Send_SkipsStage2IfStage1FailsOnAServer_Attachment = new TextEncoder().encode('binary data').buffer as ArrayBuffer;

    const result: Tests_Worker_Pipeline_Send_Send_SkipsStage2IfStage1FailsOnAServer_Result = await send({
      messages,
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
      visitorIp: '1.2.3.4',
      attachment,
    });

    expect(result['results'][0]!['success']).toBe(false);

    expect(result['results'][0]!['stages']).not.toContain('stage-2: ok');

    return;
  });

  it('uses stable sequence IDs and checkpoints successful stages', async () => {
    mockFetch.mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const onStageSuccess: Tests_Worker_Pipeline_Send_Send_UsesStableSequenceIDsAndCheckpointsSuccessfulStages_OnStageSuccess = vi.fn();
    const result: Tests_Worker_Pipeline_Send_Send_UsesStableSequenceIDsAndCheckpointsSuccessfulStages_Result = await send({
      messages,
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
      deliveryId: 'delivery-123',
      onStageSuccess,
    });

    expect(result['results'][0]!['success']).toBe(true);

    expect(mockFetch).toHaveBeenCalledWith('https://ntfy.alpha.example.com/test-topic', expect.objectContaining({
      headers: expect.objectContaining({ 'X-Sequence-ID': 'delivery-123-message-1' }),
    }));

    expect(onStageSuccess).toHaveBeenCalledWith('alpha', 'message:0');

    return;
  });

  it('resumes at the first unfinished stage', async () => {
    mockFetch.mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const attachment: Tests_Worker_Pipeline_Send_Send_ResumesAtTheFirstUnfinishedStage_Attachment = new TextEncoder().encode('binary data').buffer as ArrayBuffer;
    const result: Tests_Worker_Pipeline_Send_Send_ResumesAtTheFirstUnfinishedStage_Result = await send({
      messages,
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
      attachment,
      deliveryId: 'delivery-456',
      completedStages: { alpha: ['message:0'] },
    });

    expect(mockFetch).toHaveBeenCalledTimes(1);

    expect(mockFetch).toHaveBeenCalledWith('https://ntfy.alpha.example.com/test-topic', expect.objectContaining({
      method: 'PUT',
      headers: expect.objectContaining({ 'X-Sequence-ID': 'delivery-456-attachment' }),
    }));

    expect(result['results'][0]!['stages']).toContain('stage-1: already delivered');

    expect(result['results'][0]!['stages']).toContain('stage-2: ok');

    return;
  });

  it('numbers each part of a split message and stops at the first http failure', async () => {
    mockFetch
      .mockResolvedValueOnce(new Response('ok', { status: 200 }))
      .mockResolvedValueOnce(new Response('busy', { status: 500 }));

    const result: Tests_Worker_Pipeline_Send_Send_NumbersEachPartOfASplitMessageAndStopsAtTheFirstHttpFailure_Result = await send({
      messages: [
        {
          body: 'First half',
          title: 'Report (1/2)',
        },
        {
          body: 'Second half',
          title: 'Report (2/2)',
        },
      ],
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
    });

    expect(result['results']).toEqual([{
      name: 'alpha',
      success: false,
      status: 500,
      stages: [
        'stage-1 (1/2): ok',
        'stage-1 (2/2): failed (HTTP 500)',
      ],
      error: 'HTTP 500',
    }]);

    expect(result['fallbackUsed']).toBe(false);

    return;
  });

  it('reports a failed attachment upload by its status or its error', async () => {
    const attachment: Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_Attachment = new TextEncoder().encode('binary data').buffer as ArrayBuffer;

    mockFetch
      .mockResolvedValueOnce(new Response('ok', { status: 200 }))
      .mockResolvedValueOnce(new Response('too large', { status: 413 }))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }))
      .mockRejectedValueOnce(new Error('socket hang up'));

    const statusResult: Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_StatusResult = await send({
      messages,
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-all',
      attachment,
      attachmentTitle: 'Error details',
      deliveryId: 'delivery-789',
    });
    const errorResult: Tests_Worker_Pipeline_Send_Send_ReportsAFailedAttachmentUploadByItsStatusOrItsError_ErrorResult = await send({
      messages,
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-all',
      attachment,
    });

    expect(statusResult['results'][0]).toEqual({
      name: 'alpha',
      success: false,
      status: 413,
      stages: [
        'stage-1: ok',
        'stage-2: failed (HTTP 413)',
      ],
      error: 'HTTP 413',
    });

    expect(errorResult['results'][0]).toEqual({
      name: 'alpha',
      success: false,
      status: 0,
      stages: [
        'stage-1: ok',
        'stage-2: failed (socket hang up)',
      ],
      error: 'socket hang up',
    });

    return;
  });

  it('sends nothing when the message and attachment were already delivered', async () => {
    const attachment: Tests_Worker_Pipeline_Send_Send_SendsNothingWhenTheMessageAndAttachmentWereAlreadyDelivered_Attachment = new TextEncoder().encode('binary data').buffer as ArrayBuffer;
    const result: Tests_Worker_Pipeline_Send_Send_SendsNothingWhenTheMessageAndAttachmentWereAlreadyDelivered_Result = await send({
      messages,
      servers: [servers[0]!],
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
      attachment,
      completedStages: {
        alpha: [
          'message:0',
          'attachment',
        ],
      },
    });

    expect(mockFetch).not.toHaveBeenCalled();

    expect(result['results']).toEqual([{
      name: 'alpha',
      success: true,
      status: 200,
      stages: [
        'stage-1: already delivered',
        'stage-2: already delivered',
      ],
    }]);

    return;
  });

  it('adds a part when the fallback note pushes a message over the size limit', async () => {
    mockFetch
      .mockRejectedValueOnce(new Error('connection refused'))
      .mockImplementation(() => Promise.resolve(new Response('ok', { status: 200 })));

    const result: Tests_Worker_Pipeline_Send_Send_AddsAPartWhenTheFallbackNotePushesAMessageOverTheSizeLimit_Result = await send({
      messages: [
        {
          body: 'x'.repeat(3950),
          title: 'Report (1/2)',
        },
        {
          body: 'tail',
          title: 'Report (2/2)',
        },
      ],
      servers,
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
    });
    const fallbackTitles: Tests_Worker_Pipeline_Send_Send_AddsAPartWhenTheFallbackNotePushesAMessageOverTheSizeLimit_FallbackTitles = mockFetch.mock.calls.slice(1).map((call) => call[1]['headers']['X-Title']);

    expect(result['fallbackUsed']).toBe(true);

    expect(result['fallbackNote']).toBe('Delivered via fallback server "beta"');

    expect(fallbackTitles).toEqual([
      'Report (1/3)',
      'Report (2/3)',
      'Report (3/3)',
    ]);

    return;
  });

  it('reports no fallback when every server fails', async () => {
    mockFetch.mockRejectedValue(new Error('network down'));

    const result: Tests_Worker_Pipeline_Send_Send_ReportsNoFallbackWhenEveryServerFails_Result = await send({
      messages,
      servers,
      primaryServer: servers[0]!,
      topic: 'test-topic',
      mode: 'send-once',
    });

    expect(result['fallbackUsed']).toBe(false);

    expect(result['results'].map((serverResult) => serverResult['success'])).toEqual([
      false,
      false,
    ]);

    return;
  });

  return;
});
