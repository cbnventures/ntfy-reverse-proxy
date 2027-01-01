import { describe, expect, it } from 'vitest';

import { deliver } from '../../../worker/pipeline/deliver.js';

import type {
  Tests_Worker_Pipeline_Deliver_Deliver_ForwardsAttachmentMetadataToTheOutbox_Attachment,
  Tests_Worker_Pipeline_Deliver_Deliver_ForwardsAttachmentMetadataToTheOutbox_EnqueueInput,
  Tests_Worker_Pipeline_Deliver_Deliver_ForwardsAttachmentMetadataToTheOutbox_Options,
  Tests_Worker_Pipeline_Deliver_Deliver_ForwardsAttachmentMetadataToTheOutbox_Outbox,
  Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_EnqueueInput,
  Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_Options,
  Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_Outbox,
  Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_RequestedName,
  Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_Result,
} from '../../../types/tests/worker/pipeline/deliver.test.d.ts';

/**
 * Tests - Worker - Pipeline - Deliver - Deliver.
 *
 * @since 2.2.1
 */
describe('deliver', () => {
  it('uses the explicit context ID as the isolated lane name', async () => {
    let requestedName: Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_RequestedName = undefined;
    let enqueueInput: Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_EnqueueInput = undefined;
    const outbox: Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_Outbox = {
      getByName: (name) => {
        requestedName = name;

        return {
          enqueue: (input) => {
            enqueueInput = input;

            return Promise.resolve({
              deliveryId: 'delivery-id',
              state: 'delivered',
              pending: 0,
              sendResult: {
                results: [],
                fallbackUsed: false,
              },
            });
          },
        };
      },
    };
    const options: Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_Options = {
      messages: [{
        body: 'notification',
        title: 'Notification',
      }],
      servers: [
        {
          name: 'alpha',
          server: 'https://ntfy.alpha.example.com',
          token: 'tk_alpha',
        },
        {
          name: 'beta',
          server: 'https://ntfy.beta.example.com',
          token: 'tk_beta',
        },
      ],
      primaryServer: {
        name: 'beta',
        server: 'https://ntfy.beta.example.com',
        token: 'tk_beta',
      },
      topic: 'test-topic',
      mode: 'send-once',
      contextName: 'Synology Context',
      interpreterName: 'synology',
    };
    const result: Tests_Worker_Pipeline_Deliver_Deliver_UsesTheExplicitContextIDAsTheIsolatedLaneName_Result = await deliver('synology-context', outbox, options);

    expect(requestedName).toBe('synology-context');

    expect(enqueueInput).toBeDefined();

    if (enqueueInput === undefined) {
      throw new Error('Expected the delivery input to be captured');
    }

    expect(enqueueInput['serverNames']).toEqual([
      'alpha',
      'beta',
    ]);

    expect(enqueueInput['primaryServerName']).toBe('beta');

    expect(enqueueInput['contextName']).toBe('Synology Context');

    expect(enqueueInput['interpreterName']).toBe('synology');

    expect(result['state']).toBe('delivered');

    return;
  });

  it('forwards attachment metadata to the outbox', async () => {
    let enqueueInput: Tests_Worker_Pipeline_Deliver_Deliver_ForwardsAttachmentMetadataToTheOutbox_EnqueueInput = undefined;
    const outbox: Tests_Worker_Pipeline_Deliver_Deliver_ForwardsAttachmentMetadataToTheOutbox_Outbox = {
      getByName: () => ({
        enqueue: (input) => {
          enqueueInput = input;

          return Promise.resolve({
            deliveryId: 'delivery-attach',
            state: 'delivered',
            pending: 0,
            sendResult: {
              results: [],
              fallbackUsed: false,
            },
          });
        },
      }),
    };
    const attachment: Tests_Worker_Pipeline_Deliver_Deliver_ForwardsAttachmentMetadataToTheOutbox_Attachment = new TextEncoder().encode('{"ok":true}').buffer as ArrayBuffer;
    const options: Tests_Worker_Pipeline_Deliver_Deliver_ForwardsAttachmentMetadataToTheOutbox_Options = {
      messages: [],
      servers: [{
        name: 'alpha',
        server: 'https://ntfy.alpha.example.com',
        token: 'tk_alpha',
      }],
      primaryServer: {
        name: 'alpha',
        server: 'https://ntfy.alpha.example.com',
        token: 'tk_alpha',
      },
      topic: 'test-topic',
      mode: 'send-once',
      contextName: 'Report Context',
      interpreterName: 'ntfy-json',
      attachment,
      filename: 'report.json',
      attachmentTitle: 'Diagnostic Report',
      attachmentPriority: 4,
      attachmentTags: [
        'warning',
        'report',
      ],
      attachmentMessage: 'See attached report.',
    };

    await deliver('report-context', outbox, options);

    expect(enqueueInput).toBeDefined();

    if (enqueueInput === undefined) {
      throw new Error('Expected the delivery input to be captured');
    }

    expect(enqueueInput['attachmentTitle']).toBe('Diagnostic Report');

    expect(enqueueInput['attachmentPriority']).toBe(4);

    expect(enqueueInput['attachmentTags']).toEqual([
      'warning',
      'report',
    ]);

    expect(enqueueInput['attachmentMessage']).toBe('See attached report.');

    return;
  });

  return;
});
