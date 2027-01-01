import { REGEX_TITLE_PART_SUFFIX } from '../../lib/regex.js';
import { Runner as NtfyClient } from '../ntfy-client.js';

import type {
  Worker_Pipeline_Send_Attachment,
  Worker_Pipeline_Send_AttachmentMessage,
  Worker_Pipeline_Send_AttachmentPriority,
  Worker_Pipeline_Send_AttachmentTags,
  Worker_Pipeline_Send_AttachmentTitle,
  Worker_Pipeline_Send_CompletedStages,
  Worker_Pipeline_Send_DeliveryId,
  Worker_Pipeline_Send_FallbackDeliveryNote,
  Worker_Pipeline_Send_FallbackResults,
  Worker_Pipeline_Send_Filename,
  Worker_Pipeline_Send_IsFallback,
  Worker_Pipeline_Send_Messages,
  Worker_Pipeline_Send_MessagesToSend,
  Worker_Pipeline_Send_Mode,
  Worker_Pipeline_Send_OnStageSuccess,
  Worker_Pipeline_Send_Options,
  Worker_Pipeline_Send_OrderedServers,
  Worker_Pipeline_Send_PrimaryServer,
  Worker_Pipeline_Send_Results,
  Worker_Pipeline_Send_Returns,
  Worker_Pipeline_Send_Send_BaseTitle,
  Worker_Pipeline_Send_Send_CharBytes,
  Worker_Pipeline_Send_Send_CombinedBody,
  Worker_Pipeline_Send_Send_CombinedByteLength,
  Worker_Pipeline_Send_Send_CurrentBytes,
  Worker_Pipeline_Send_Send_CurrentChunk,
  Worker_Pipeline_Send_Send_Encoder,
  Worker_Pipeline_Send_Send_FallbackNote,
  Worker_Pipeline_Send_Send_NewTotal,
  Worker_Pipeline_Send_Send_OverflowChunk,
  Worker_Pipeline_Send_Send_RenumberedMessages,
  Worker_Pipeline_Send_SendToServer_Attachment,
  Worker_Pipeline_Send_SendToServer_AttachmentErrorMessage,
  Worker_Pipeline_Send_SendToServer_AttachmentMessage,
  Worker_Pipeline_Send_SendToServer_AttachmentPriority,
  Worker_Pipeline_Send_SendToServer_AttachmentResponse,
  Worker_Pipeline_Send_SendToServer_AttachmentStageCompleted,
  Worker_Pipeline_Send_SendToServer_AttachmentStageKey,
  Worker_Pipeline_Send_SendToServer_AttachmentTags,
  Worker_Pipeline_Send_SendToServer_AttachmentTitle,
  Worker_Pipeline_Send_SendToServer_CompletedStages,
  Worker_Pipeline_Send_SendToServer_DeliveryId,
  Worker_Pipeline_Send_SendToServer_ErrorMessage,
  Worker_Pipeline_Send_SendToServer_Filename,
  Worker_Pipeline_Send_SendToServer_LastStatus,
  Worker_Pipeline_Send_SendToServer_Messages,
  Worker_Pipeline_Send_SendToServer_OnStageSuccess,
  Worker_Pipeline_Send_SendToServer_PartIndex,
  Worker_Pipeline_Send_SendToServer_PartLabel,
  Worker_Pipeline_Send_SendToServer_Response,
  Worker_Pipeline_Send_SendToServer_Server,
  Worker_Pipeline_Send_SendToServer_StageCompleted,
  Worker_Pipeline_Send_SendToServer_StageKey,
  Worker_Pipeline_Send_SendToServer_Stages,
  Worker_Pipeline_Send_SendToServer_Topic,
  Worker_Pipeline_Send_SendToServer_TotalParts,
  Worker_Pipeline_Send_SendToServer_VisitorIp,
  Worker_Pipeline_Send_ServerResult,
  Worker_Pipeline_Send_Servers,
  Worker_Pipeline_Send_Topic,
  Worker_Pipeline_Send_ToServerReturns,
  Worker_Pipeline_Send_VisitorIp,
} from '../../types/worker/pipeline/send.d.ts';

/**
 * Worker - Pipeline - Send - Max Bytes.
 *
 * Maximum UTF-8 byte length allowed per notification part,
 * matching the split pipeline's chunk size budget.
 *
 * @since 2.1.0
 */
const MAX_BYTES = 4000;

/**
 * Worker - Pipeline - Send - To Server.
 *
 * Delivers one or more message parts and an optional attachment
 * to a single ntfy server, recording each stage outcome.
 *
 * @returns {Worker_Pipeline_Send_ToServerReturns}
 *
 * @since 2.0.0
 */
async function sendToServer(
  server: Worker_Pipeline_Send_SendToServer_Server,
  messages: Worker_Pipeline_Send_SendToServer_Messages,
  topic: Worker_Pipeline_Send_SendToServer_Topic,
  visitorIp?: Worker_Pipeline_Send_SendToServer_VisitorIp,
  attachment?: Worker_Pipeline_Send_SendToServer_Attachment,
  filename?: Worker_Pipeline_Send_SendToServer_Filename,
  attachmentTitle?: Worker_Pipeline_Send_SendToServer_AttachmentTitle,
  attachmentPriority?: Worker_Pipeline_Send_SendToServer_AttachmentPriority,
  attachmentTags?: Worker_Pipeline_Send_SendToServer_AttachmentTags,
  attachmentMessage?: Worker_Pipeline_Send_SendToServer_AttachmentMessage,
  deliveryId?: Worker_Pipeline_Send_SendToServer_DeliveryId,
  completedStages?: Worker_Pipeline_Send_SendToServer_CompletedStages,
  onStageSuccess?: Worker_Pipeline_Send_SendToServer_OnStageSuccess,
): Worker_Pipeline_Send_ToServerReturns {
  const stages: Worker_Pipeline_Send_SendToServer_Stages = [];
  let lastStatus: Worker_Pipeline_Send_SendToServer_LastStatus = 0;

  const totalParts: Worker_Pipeline_Send_SendToServer_TotalParts = messages.length;

  let partIndex: Worker_Pipeline_Send_SendToServer_PartIndex = 0;

  for (const message of messages) {
    const partLabel: Worker_Pipeline_Send_SendToServer_PartLabel = (totalParts > 1) ? `stage-1 (${String(partIndex + 1)}/${String(totalParts)})` : 'stage-1';
    const stageKey: Worker_Pipeline_Send_SendToServer_StageKey = `message:${String(partIndex)}`;
    const stageCompleted: Worker_Pipeline_Send_SendToServer_StageCompleted = completedStages !== undefined && (completedStages[server['name']] ?? []).includes(stageKey);

    if (stageCompleted === true) {
      stages.push(`${partLabel}: already delivered`);
      lastStatus = 200;
      partIndex += 1;

      continue;
    }

    try {
      const response: Worker_Pipeline_Send_SendToServer_Response = await NtfyClient.publish(server, topic, message, {
        ...((deliveryId !== undefined) ? { sequenceId: `${deliveryId}-message-${String(partIndex + 1)}` } : {}),
        ...((visitorIp !== undefined) ? { forwardedFor: visitorIp } : {}),
      });

      lastStatus = response['status'];

      if (response['ok'] === false) {
        stages.push(`${partLabel}: failed (HTTP ${String(response['status'])})`);

        return {
          name: server['name'],
          success: false,
          status: response['status'],
          stages,
          error: `HTTP ${String(response['status'])}`,
        };
      }

      if (onStageSuccess !== undefined) {
        await onStageSuccess(server['name'], stageKey);
      }

      stages.push(`${partLabel}: ok`);
    } catch (err) {
      const errorMessage: Worker_Pipeline_Send_SendToServer_ErrorMessage = (err instanceof Error) ? err.message : 'Unknown error';

      stages.push(`${partLabel}: failed (${errorMessage})`);

      return {
        name: server['name'],
        success: false,
        status: 0,
        stages,
        error: errorMessage,
      };
    }

    partIndex += 1;
  }

  if (attachment !== undefined) {
    const attachmentStageKey: Worker_Pipeline_Send_SendToServer_AttachmentStageKey = 'attachment';
    const attachmentStageCompleted: Worker_Pipeline_Send_SendToServer_AttachmentStageCompleted = completedStages !== undefined && (completedStages[server['name']] ?? []).includes(attachmentStageKey);

    if (attachmentStageCompleted === true) {
      stages.push('stage-2: already delivered');

      return {
        name: server['name'],
        success: true,
        status: (lastStatus === 0) ? 200 : lastStatus,
        stages,
      };
    }

    try {
      const attachmentResponse: Worker_Pipeline_Send_SendToServer_AttachmentResponse = await NtfyClient.upload(server, topic, attachment, {
        ...((attachmentTitle !== undefined) ? { title: attachmentTitle } : {}),
        ...((attachmentPriority !== undefined) ? { priority: attachmentPriority } : {}),
        ...((attachmentTags !== undefined) ? { tags: attachmentTags } : {}),
        ...((attachmentMessage !== undefined) ? { message: attachmentMessage } : {}),
        ...((deliveryId !== undefined) ? { sequenceId: `${deliveryId}-attachment` } : {}),
        ...((visitorIp !== undefined) ? { forwardedFor: visitorIp } : {}),
        ...((filename !== undefined) ? { filename } : {}),
      });

      lastStatus = attachmentResponse['status'];

      if (attachmentResponse['ok'] === false) {
        stages.push(`stage-2: failed (HTTP ${String(attachmentResponse['status'])})`);

        return {
          name: server['name'],
          success: false,
          status: attachmentResponse['status'],
          stages,
          error: `HTTP ${String(attachmentResponse['status'])}`,
        };
      }

      if (onStageSuccess !== undefined) {
        await onStageSuccess(server['name'], attachmentStageKey);
      }

      stages.push('stage-2: ok');
    } catch (err) {
      const attachmentErrorMessage: Worker_Pipeline_Send_SendToServer_AttachmentErrorMessage = (err instanceof Error) ? err.message : 'Unknown error';

      stages.push(`stage-2: failed (${attachmentErrorMessage})`);

      return {
        name: server['name'],
        success: false,
        status: 0,
        stages,
        error: attachmentErrorMessage,
      };
    }
  }

  return {
    name: server['name'],
    success: true,
    status: lastStatus,
    stages,
  };
}

/**
 * Worker - Pipeline - Send - Send.
 *
 * Orchestrates delivery across all configured servers using
 * either send-all or send-once-with-fallback strategy.
 *
 * @returns {Worker_Pipeline_Send_Returns}
 *
 * @since 2.0.0
 */
async function send(options: Worker_Pipeline_Send_Options): Worker_Pipeline_Send_Returns {
  const messages: Worker_Pipeline_Send_Messages = options['messages'];
  const servers: Worker_Pipeline_Send_Servers = options['servers'];
  const primaryServer: Worker_Pipeline_Send_PrimaryServer = options['primaryServer'];
  const topic: Worker_Pipeline_Send_Topic = options['topic'];
  const mode: Worker_Pipeline_Send_Mode = options['mode'];
  const visitorIp: Worker_Pipeline_Send_VisitorIp = options['visitorIp'];
  const attachment: Worker_Pipeline_Send_Attachment = options['attachment'];
  const filename: Worker_Pipeline_Send_Filename = options['filename'];
  const attachmentTitle: Worker_Pipeline_Send_AttachmentTitle = options['attachmentTitle'];
  const attachmentPriority: Worker_Pipeline_Send_AttachmentPriority = options['attachmentPriority'];
  const attachmentTags: Worker_Pipeline_Send_AttachmentTags = options['attachmentTags'];
  const attachmentMessage: Worker_Pipeline_Send_AttachmentMessage = options['attachmentMessage'];
  const deliveryId: Worker_Pipeline_Send_DeliveryId = options['deliveryId'];
  const completedStages: Worker_Pipeline_Send_CompletedStages = options['completedStages'];
  const onStageSuccess: Worker_Pipeline_Send_OnStageSuccess = options['onStageSuccess'];

  if (mode === 'send-all') {
    const results: Worker_Pipeline_Send_Results = await Promise.all(servers.map((server) => sendToServer(server, messages, topic, visitorIp, attachment, filename, attachmentTitle, attachmentPriority, attachmentTags, attachmentMessage, deliveryId, completedStages, onStageSuccess)));

    return {
      results,
      fallbackUsed: false,
    };
  }

  const orderedServers: Worker_Pipeline_Send_OrderedServers = [
    primaryServer,
    ...servers.filter((server) => server['name'] !== primaryServer['name']),
  ];

  const fallbackResults: Worker_Pipeline_Send_FallbackResults = [];

  for (const server of orderedServers) {
    const isFallback: Worker_Pipeline_Send_IsFallback = server['name'] !== primaryServer['name'];
    let messagesToSend: Worker_Pipeline_Send_MessagesToSend = messages;

    if (isFallback === true && messages.length > 0) {
      const fallbackNote: Worker_Pipeline_Send_Send_FallbackNote = `\u26A0\uFE0F Primary server "${primaryServer['name']}" was unreachable. This notification was delivered via "${server['name']}".\n\n`;
      const combinedBody: Worker_Pipeline_Send_Send_CombinedBody = `${fallbackNote}${messages[0]!['body']}`;
      const encoder: Worker_Pipeline_Send_Send_Encoder = new TextEncoder();
      const combinedByteLength: Worker_Pipeline_Send_Send_CombinedByteLength = encoder.encode(combinedBody).length;

      if (combinedByteLength > MAX_BYTES) {
        let currentChunk: Worker_Pipeline_Send_Send_CurrentChunk = '';
        let currentBytes: Worker_Pipeline_Send_Send_CurrentBytes = 0;

        for (const char of combinedBody) {
          const charBytes: Worker_Pipeline_Send_Send_CharBytes = encoder.encode(char).length;

          if (currentBytes + charBytes > MAX_BYTES) {
            break;
          }

          currentChunk += char;
          currentBytes += charBytes;
        }

        const overflowChunk: Worker_Pipeline_Send_Send_OverflowChunk = combinedBody.slice(currentChunk.length);
        const baseTitle: Worker_Pipeline_Send_Send_BaseTitle = (messages[0]!['title'] ?? 'Message').replace(new RegExp(REGEX_TITLE_PART_SUFFIX), '');
        const newTotal: Worker_Pipeline_Send_Send_NewTotal = messages.length + 1;

        const renumberedMessages: Worker_Pipeline_Send_Send_RenumberedMessages = [
          {
            ...messages[0]!,
            body: currentChunk,
            title: `${baseTitle} (1/${newTotal})`,
          },
          {
            ...messages[0]!,
            body: overflowChunk,
            title: `${baseTitle} (2/${newTotal})`,
          },
          ...messages.slice(1).map((msg, index) => ({
            ...msg,
            title: `${baseTitle} (${index + 3}/${newTotal})`,
          })),
        ];

        messagesToSend = renumberedMessages;
      } else {
        messagesToSend = [
          {
            ...messages[0]!,
            body: combinedBody,
          },
          ...messages.slice(1),
        ];
      }
    }

    const serverResult: Worker_Pipeline_Send_ServerResult = await sendToServer(server, messagesToSend, topic, visitorIp, attachment, filename, attachmentTitle, attachmentPriority, attachmentTags, attachmentMessage, deliveryId, completedStages, onStageSuccess);

    fallbackResults.push(serverResult);

    if (serverResult['success'] === true) {
      const fallbackDeliveryNote: Worker_Pipeline_Send_FallbackDeliveryNote = `Delivered via fallback server "${server['name']}"`;

      return {
        results: fallbackResults,
        fallbackUsed: isFallback,
        fallbackNote: (isFallback === true) ? fallbackDeliveryNote : undefined,
      };
    }
  }

  return {
    results: fallbackResults,
    fallbackUsed: false,
  };
}

export {
  send,
};
