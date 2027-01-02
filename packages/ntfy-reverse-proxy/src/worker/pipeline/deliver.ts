import { Runner as NtfyClient } from '../ntfy-client.js';

import type {
  Worker_Pipeline_Deliver_ContextId,
  Worker_Pipeline_Deliver_Deliver_InvalidHeaderReason,
  Worker_Pipeline_Deliver_Deliver_ServerNames,
  Worker_Pipeline_Deliver_EnqueueInput,
  Worker_Pipeline_Deliver_InvalidDeliveryHeaderError_Constructor_Message,
  Worker_Pipeline_Deliver_Options,
  Worker_Pipeline_Deliver_Outbox,
  Worker_Pipeline_Deliver_Returns,
  Worker_Pipeline_Deliver_Stub,
} from '../../types/worker/pipeline/deliver.d.ts';

/**
 * Worker - Pipeline - Deliver.
 *
 * Identifies a client notification that cannot be represented as ntfy headers
 * so the handler can reject it before enqueueing into the delivery outbox.
 *
 * @since 2.8.1
 */
class InvalidDeliveryHeaderError extends Error {
  /**
   * Worker - Pipeline - Deliver - Constructor.
   *
   * Creates an error describing why the notification headers cannot be sent
   * so callers can return a client error before enqueueing delivery.
   *
   * @param {Worker_Pipeline_Deliver_InvalidDeliveryHeaderError_Constructor_Message} message - Message.
   *
   * @since 2.8.1
   */
  public constructor(message: Worker_Pipeline_Deliver_InvalidDeliveryHeaderError_Constructor_Message) {
    super(message);

    return;
  }
}

/**
 * Worker - Pipeline - Deliver - Deliver.
 *
 * Saves a notification in the Durable Object assigned to its context
 * before allowing that object to drain the context's FIFO outbox.
 *
 * @param {Worker_Pipeline_Deliver_ContextId} contextId - Context id.
 * @param {Worker_Pipeline_Deliver_Outbox}    outbox    - Outbox.
 * @param {Worker_Pipeline_Deliver_Options}   options   - Options.
 *
 * @returns {Worker_Pipeline_Deliver_Returns}
 *
 * @since 2.2.1
 */
async function deliver(contextId: Worker_Pipeline_Deliver_ContextId, outbox: Worker_Pipeline_Deliver_Outbox, options: Worker_Pipeline_Deliver_Options): Worker_Pipeline_Deliver_Returns {
  const invalidHeaderReason: Worker_Pipeline_Deliver_Deliver_InvalidHeaderReason = NtfyClient.validateDeliveryHeaders({
    ...options,
    hasAttachment: options['attachment'] !== undefined,
  });

  if (invalidHeaderReason !== undefined) {
    throw new InvalidDeliveryHeaderError(invalidHeaderReason);
  }

  const stub: Worker_Pipeline_Deliver_Stub = outbox.getByName(contextId);
  const serverNames: Worker_Pipeline_Deliver_Deliver_ServerNames = options['servers'].map((server) => server['name']);
  const enqueueInput: Worker_Pipeline_Deliver_EnqueueInput = {
    messages: options['messages'],
    serverNames,
    primaryServerName: options['primaryServer']['name'],
    topic: options['topic'],
    mode: options['mode'],
    contextName: options['contextName'],
    interpreterName: options['interpreterName'],
    ...((options['errorTopic'] !== undefined) ? { errorTopic: options['errorTopic'] } : {}),
    ...((options['visitorIp'] !== undefined) ? { visitorIp: options['visitorIp'] } : {}),
    ...((options['attachment'] !== undefined) ? { attachment: options['attachment'] } : {}),
    ...((options['filename'] !== undefined) ? { filename: options['filename'] } : {}),
    ...((options['attachmentTitle'] !== undefined) ? { attachmentTitle: options['attachmentTitle'] } : {}),
    ...((options['attachmentPriority'] !== undefined) ? { attachmentPriority: options['attachmentPriority'] } : {}),
    ...((options['attachmentTags'] !== undefined) ? { attachmentTags: options['attachmentTags'] } : {}),
    ...((options['attachmentMessage'] !== undefined) ? { attachmentMessage: options['attachmentMessage'] } : {}),
  };

  return stub.enqueue(enqueueInput);
}

export {
  deliver,
  InvalidDeliveryHeaderError,
};
