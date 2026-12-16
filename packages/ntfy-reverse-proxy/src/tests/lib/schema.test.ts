import { describe, expect, it } from 'vitest';

import { configSchema } from '../../lib/schema.js';

import type {
  Tests_Lib_Schema_ConfigSchema_AllowsAListOfAllowedFromSendersOnEmailContext_Result,
  Tests_Lib_Schema_ConfigSchema_AllowsAListOfAllowedFromSendersOnEmailContext_Valid,
  Tests_Lib_Schema_ConfigSchema_AllowsASecretPathAlongsideATokenOnHTTPContext_Result,
  Tests_Lib_Schema_ConfigSchema_AllowsASecretPathAlongsideATokenOnHTTPContext_Valid,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalAllowedFromOnEmailContext_Result,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalAllowedFromOnEmailContext_Valid,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEvents_Result,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEvents_Valid,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEventsOnEmailContext_Result,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEventsOnEmailContext_Valid,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorTopic_Result,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorTopic_Valid,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalSessionOnHTTPContext_Result,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalSessionOnHTTPContext_Valid,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalTokenOnHTTPContext_Result,
  Tests_Lib_Schema_ConfigSchema_AllowsOptionalTokenOnHTTPContext_Valid,
  Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothTokenAndSession_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothTokenAndSession_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsAllowedFromFieldOnHTTPContext_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsAllowedFromFieldOnHTTPContext_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom,
  Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_InvalidAllowedFroms,
  Tests_Lib_Schema_ConfigSchema_RejectsASessionSecretShorterThan32Characters_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsASessionSecretShorterThan32Characters_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsContextWithoutTypeDiscriminator_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsContextWithoutTypeDiscriminator_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId,
  Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_InvalidIds,
  Tests_Lib_Schema_ConfigSchema_RejectsInvalidErrorEventsValues_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsInvalidErrorEventsValues_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsInvalidInterpreterNames_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsInvalidInterpreterNames_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsInvalidModeValues_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsInvalidModeValues_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsInvalidTypeDiscriminatorValue_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsInvalidTypeDiscriminatorValue_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath,
  Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_InvalidSecretPaths,
  Tests_Lib_Schema_ConfigSchema_RejectsServerURLsNotStartingWithHttps_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsServerURLsNotStartingWithHttps_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsTokenFieldOnEmailContext_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsTokenFieldOnEmailContext_Result,
  Tests_Lib_Schema_ConfigSchema_RejectsTokensNotStartingWithTk_Invalid,
  Tests_Lib_Schema_ConfigSchema_RejectsTokensNotStartingWithTk_Result,
  Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidEmailContextConfig_Result,
  Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidEmailContextConfig_Valid,
  Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidHTTPContextConfig_Result,
  Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidHTTPContextConfig_Valid,
  Tests_Lib_Schema_ConfigSchema_ValidatesConfigWithMixedHTTPAndEmailContexts_Result,
  Tests_Lib_Schema_ConfigSchema_ValidatesConfigWithMixedHTTPAndEmailContexts_Valid,
  Tests_Lib_Schema_ConfigSchema_ValidatesEmailInterpreter_Result,
  Tests_Lib_Schema_ConfigSchema_ValidatesEmailInterpreter_Valid,
  Tests_Lib_Schema_ConfigSchema_ValidatesPfsenseInterpreter_Result,
  Tests_Lib_Schema_ConfigSchema_ValidatesPfsenseInterpreter_Valid,
  Tests_Lib_Schema_ConfigSchema_ValidatesUnifiInterpreter_Result,
  Tests_Lib_Schema_ConfigSchema_ValidatesUnifiInterpreter_Valid,
  Tests_Lib_Schema_WorkersDevMode_AcceptsHttpContextsWithoutABaseDomain_Results,
  Tests_Lib_Schema_WorkersDevMode_RejectsEmailContextsWithoutABaseDomain_Error,
  Tests_Lib_Schema_WorkersDevMode_StillRejectsAMalformedBaseDomain_Error,
} from '../../types/tests/lib/schema.test.d.ts';

/**
 * Tests - Lib - Schema - Config Schema.
 *
 * @since 2.0.0
 */
describe('configSchema', () => {
  it('validates a complete valid HTTP context config', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidHTTPContextConfig_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc123',
      }],
      contexts: [{
        name: 'test-context',
        type: 'http',
        id: 'abc123',
        interpreter: 'plain-text',
        topic: 'test-topic',
        mode: 'send-once',
        show_visitor_info: true,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidHTTPContextConfig_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('rejects HTTP context IDs that cannot be host labels', () => {
    const invalidIds: Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_InvalidIds = [
      'Uppercase',
      'has.dot',
      'has_underscore',
      '-leading',
      'trailing-',
      'a'.repeat(64),
    ];

    const assertInvalidId: Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId = (invalidId) => {
      const invalid: Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId_Invalid = {
        settings: {
          worker_name: 'test-worker',
          base_domain: 'ntfy.example.com',
          show_response_output: false,
        },
        servers: [{
          name: 'primary',
          server: 'https://ntfy.example.com',
          token: 'tk_abc123',
        }],
        contexts: [{
          name: 'test-context',
          type: 'http',
          id: invalidId,
          interpreter: 'plain-text',
          topic: 'test-topic',
          mode: 'send-once',
          show_visitor_info: true,
          primary_server: 'primary',
          servers: ['primary'],
        }],
      };
      const result: Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId_Result = configSchema.safeParse(invalid);

      expect(result['success']).toBe(false);

      return;
    };

    invalidIds.forEach(assertInvalidId);

    return;
  });

  it('validates a complete valid email context config', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidEmailContextConfig_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc123',
      }],
      contexts: [{
        name: 'pfsense',
        type: 'email',
        id: 'pfsense',
        interpreter: 'pfsense',
        topic: 'pfsense',
        error_topic: 'errors',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidEmailContextConfig_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('rejects tokens not starting with tk_', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsTokensNotStartingWithTk_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'bad_token',
      }],
      contexts: [],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsTokensNotStartingWithTk_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('rejects invalid interpreter names', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsInvalidInterpreterNames_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'http',
        id: 'abc',
        interpreter: 'unknown-interpreter',
        topic: 'test',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsInvalidInterpreterNames_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('rejects invalid mode values', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsInvalidModeValues_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'http',
        id: 'abc',
        interpreter: 'plain-text',
        topic: 'test',
        mode: 'invalid-mode',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsInvalidModeValues_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('allows optional error_topic', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorTopic_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'http',
        id: 'abc',
        interpreter: 'plain-text',
        topic: 'test',
        error_topic: 'errors',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorTopic_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('allows optional error_events', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEvents_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'http',
        id: 'abc',
        interpreter: 'plain-text',
        topic: 'test',
        error_topic: 'errors',
        error_events: ['interpretation'],
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEvents_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('allows optional error_events on email context', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEventsOnEmailContext_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'email',
        id: 'abc',
        interpreter: 'pfsense',
        topic: 'test',
        error_topic: 'errors',
        error_events: ['authentication'],
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEventsOnEmailContext_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('rejects invalid error_events values', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsInvalidErrorEventsValues_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'http',
        id: 'abc',
        interpreter: 'plain-text',
        topic: 'test',
        error_topic: 'errors',
        error_events: ['not-a-category'],
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsInvalidErrorEventsValues_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('rejects server URLs not starting with https://', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsServerURLsNotStartingWithHttps_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'http://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsServerURLsNotStartingWithHttps_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('rejects context without type discriminator', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsContextWithoutTypeDiscriminator_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        id: 'abc',
        interpreter: 'plain-text',
        topic: 'test',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsContextWithoutTypeDiscriminator_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('rejects invalid type discriminator value', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsInvalidTypeDiscriminatorValue_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'websocket',
        id: 'abc',
        interpreter: 'plain-text',
        topic: 'test',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsInvalidTypeDiscriminatorValue_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('allows optional token on HTTP context', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_AllowsOptionalTokenOnHTTPContext_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'homebridge',
        type: 'http',
        id: 'abcdefghijklmnopqrst',
        interpreter: 'plain-text',
        topic: 'homebridge',
        mode: 'send-once',
        show_visitor_info: true,
        primary_server: 'primary',
        servers: ['primary'],
        token: 'my_webhook_secret',
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_AllowsOptionalTokenOnHTTPContext_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('allows optional session on HTTP context', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_AllowsOptionalSessionOnHTTPContext_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'homebridge',
        type: 'http',
        id: 'abcdefghijklmnopqrst',
        interpreter: 'plain-text',
        topic: 'homebridge',
        mode: 'send-once',
        show_visitor_info: true,
        primary_server: 'primary',
        servers: ['primary'],
        session: {
          secret: 'a-session-secret-that-is-at-least-32-characters',
          ttl_seconds: 300,
          max_per_hour: 10,
        },
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_AllowsOptionalSessionOnHTTPContext_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('rejects a context with both token and session', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothTokenAndSession_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'homebridge',
        type: 'http',
        id: 'abcdefghijklmnopqrst',
        interpreter: 'plain-text',
        topic: 'homebridge',
        mode: 'send-once',
        show_visitor_info: true,
        primary_server: 'primary',
        servers: ['primary'],
        token: 'my_webhook_secret',
        session: {
          secret: 'a-session-secret-that-is-at-least-32-characters',
        },
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothTokenAndSession_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('rejects a session secret shorter than 32 characters', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsASessionSecretShorterThan32Characters_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'homebridge',
        type: 'http',
        id: 'abcdefghijklmnopqrst',
        interpreter: 'plain-text',
        topic: 'homebridge',
        mode: 'send-once',
        show_visitor_info: true,
        primary_server: 'primary',
        servers: ['primary'],
        session: {
          secret: 'too-short',
        },
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsASessionSecretShorterThan32Characters_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('allows a secret_path alongside a token on HTTP context', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_AllowsASecretPathAlongsideATokenOnHTTPContext_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'statuspage',
        type: 'http',
        id: 'abcdefghijklmnopqrst',
        interpreter: 'statuspage',
        topic: 'statuspage',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
        token: 'my_webhook_secret',
        secret_path: 'k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_AllowsASecretPathAlongsideATokenOnHTTPContext_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('rejects secret paths that are not 32 to 128 lowercase letters and digits', () => {
    const invalidSecretPaths: Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_InvalidSecretPaths = [
      'K3J9X0Q2M7V4B8N1C6Z5L0P9W2E7R4T1Y8U3I6O0A5S2D9F4',
      'short1234',
      'k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1-y8u3i6o0a5s2d9f4',
      'k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1/y8u3i6o0a5s2d9f4',
      'a'.repeat(129),
    ];

    const assertInvalidSecretPath: Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath = (invalidSecretPath) => {
      const invalid: Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath_Invalid = {
        settings: {
          worker_name: 'test-worker',
          base_domain: 'ntfy.example.com',
          show_response_output: false,
        },
        servers: [{
          name: 'primary',
          server: 'https://ntfy.example.com',
          token: 'tk_abc',
        }],
        contexts: [{
          name: 'statuspage',
          type: 'http',
          id: 'abcdefghijklmnopqrst',
          interpreter: 'statuspage',
          topic: 'statuspage',
          mode: 'send-once',
          show_visitor_info: false,
          primary_server: 'primary',
          servers: ['primary'],
          secret_path: invalidSecretPath,
        }],
      };
      const result: Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath_Result = configSchema.safeParse(invalid);

      expect(result['success']).toBe(false);

      return;
    };

    invalidSecretPaths.forEach(assertInvalidSecretPath);

    return;
  });

  it('rejects a context with both secret_path and session', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'homebridge',
        type: 'http',
        id: 'abcdefghijklmnopqrst',
        interpreter: 'plain-text',
        topic: 'homebridge',
        mode: 'send-once',
        show_visitor_info: true,
        primary_server: 'primary',
        servers: ['primary'],
        secret_path: 'k3j9x0q2m7v4b8n1c6z5l0p9w2e7r4t1y8u3i6o0a5s2d9f4',
        session: {
          secret: 'a-session-secret-that-is-at-least-32-characters',
        },
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    expect(JSON.stringify(result['error'])).toContain('HTTP context cannot set both secret_path and session');

    return;
  });

  it('allows optional allowed_from on email context', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_AllowsOptionalAllowedFromOnEmailContext_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'pfsense',
        type: 'email',
        id: 'pfsense',
        interpreter: 'pfsense',
        topic: 'pfsense',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
        allowed_from: '*@pfsense.local',
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_AllowsOptionalAllowedFromOnEmailContext_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('allows a list of allowed_from senders on email context', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_AllowsAListOfAllowedFromSendersOnEmailContext_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'status',
        type: 'email',
        id: 'status',
        interpreter: 'statuspage',
        topic: 'status',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
        allowed_from: [
          '*@githubstatus.com',
          'noreply@example.com',
        ],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_AllowsAListOfAllowedFromSendersOnEmailContext_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('rejects an empty allowed_from list or empty entries', () => {
    const invalidAllowedFroms: Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_InvalidAllowedFroms = [
      [],
      [''],
      [
        '*@githubstatus.com',
        '',
      ],
      '',
    ];

    const assertInvalidAllowedFrom: Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom = (invalidAllowedFrom) => {
      const invalid: Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom_Invalid = {
        settings: {
          worker_name: 'test-worker',
          base_domain: 'ntfy.example.com',
          show_response_output: false,
        },
        servers: [{
          name: 'primary',
          server: 'https://ntfy.example.com',
          token: 'tk_abc',
        }],
        contexts: [{
          name: 'status',
          type: 'email',
          id: 'status',
          interpreter: 'statuspage',
          topic: 'status',
          mode: 'send-once',
          show_visitor_info: false,
          primary_server: 'primary',
          servers: ['primary'],
          allowed_from: invalidAllowedFrom,
        }],
      };
      const result: Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom_Result = configSchema.safeParse(invalid);

      expect(result['success']).toBe(false);

      return;
    };

    invalidAllowedFroms.forEach(assertInvalidAllowedFrom);

    return;
  });

  it('rejects token field on email context', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsTokenFieldOnEmailContext_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'email',
        id: 'abc',
        interpreter: 'plain-text',
        topic: 'test',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
        token: 'some_token',
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsTokenFieldOnEmailContext_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('rejects allowed_from field on HTTP context', () => {
    const invalid: Tests_Lib_Schema_ConfigSchema_RejectsAllowedFromFieldOnHTTPContext_Invalid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'http',
        id: 'abc',
        interpreter: 'plain-text',
        topic: 'test',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
        allowed_from: '*@example.com',
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_RejectsAllowedFromFieldOnHTTPContext_Result = configSchema.safeParse(invalid);

    expect(result['success']).toBe(false);

    return;
  });

  it('validates pfsense interpreter', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_ValidatesPfsenseInterpreter_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'email',
        id: 'abc',
        interpreter: 'pfsense',
        topic: 'test',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_ValidatesPfsenseInterpreter_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('validates unifi interpreter', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_ValidatesUnifiInterpreter_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'http',
        id: 'abc',
        interpreter: 'unifi',
        topic: 'test',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_ValidatesUnifiInterpreter_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('validates email interpreter', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_ValidatesEmailInterpreter_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [{
        name: 'primary',
        server: 'https://ntfy.example.com',
        token: 'tk_abc',
      }],
      contexts: [{
        name: 'test',
        type: 'email',
        id: 'abc',
        interpreter: 'pfsense',
        topic: 'test',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'primary',
        servers: ['primary'],
      }],
    };

    const result: Tests_Lib_Schema_ConfigSchema_ValidatesEmailInterpreter_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  it('validates config with mixed HTTP and email contexts', () => {
    const valid: Tests_Lib_Schema_ConfigSchema_ValidatesConfigWithMixedHTTPAndEmailContexts_Valid = {
      settings: {
        worker_name: 'test-worker',
        base_domain: 'ntfy.example.com',
        show_response_output: false,
      },
      servers: [
        {
          name: 'alpha',
          server: 'https://alpha.example.com',
          token: 'tk_alpha',
        },
        {
          name: 'beta',
          server: 'https://beta.example.com',
          token: 'tk_beta',
        },
      ],
      contexts: [
        {
          name: 'homebridge',
          type: 'http',
          id: 'abcdefghijklmnopqrst',
          interpreter: 'plain-text',
          topic: 'homebridge',
          error_topic: 'errors',
          mode: 'send-once',
          show_visitor_info: true,
          primary_server: 'alpha',
          servers: [
            'alpha',
            'beta',
          ],
          token: 'my_webhook_secret',
        },
        {
          name: 'pfsense',
          type: 'email',
          id: 'pfsense',
          interpreter: 'pfsense',
          topic: 'pfsense',
          error_topic: 'errors',
          mode: 'send-once',
          show_visitor_info: false,
          primary_server: 'alpha',
          servers: [
            'alpha',
            'beta',
          ],
          allowed_from: '*@pfsense.local',
        },
      ],
    };

    const result: Tests_Lib_Schema_ConfigSchema_ValidatesConfigWithMixedHTTPAndEmailContexts_Result = configSchema.safeParse(valid);

    expect(result['success']).toBe(true);

    return;
  });

  return;
});

/**
 * Tests - Lib - Schema - Workers Dev Mode.
 *
 * @since 2.7.0
 */
describe('workersDevMode', () => {
  it('accepts http contexts without a base domain', () => {
    const results: Tests_Lib_Schema_WorkersDevMode_AcceptsHttpContextsWithoutABaseDomain_Results = [
      configSchema.safeParse({
        settings: {
          worker_name: 'test-worker',
          show_response_output: false,
        },
        servers: [],
        contexts: [{
          name: 'test-context',
          type: 'http',
          id: 'abc123',
          interpreter: 'plain-text',
          topic: 'test-topic',
          mode: 'send-once',
          show_visitor_info: true,
          primary_server: 'primary',
          servers: ['primary'],
        }],
      })['success'],
      configSchema.safeParse({
        settings: {
          worker_name: 'test-worker',
          base_domain: '',
          show_response_output: false,
        },
        servers: [],
        contexts: [],
      })['success'],
    ];

    expect(results).toEqual([
      true,
      true,
    ]);

    return;
  });

  it('still rejects a malformed base domain', () => {
    const error: Tests_Lib_Schema_WorkersDevMode_StillRejectsAMalformedBaseDomain_Error = configSchema.safeParse({
      settings: {
        worker_name: 'test-worker',
        base_domain: 'Not A Domain',
        show_response_output: false,
      },
      servers: [],
      contexts: [],
    })['error'];

    expect(error!['issues'].map((issue) => issue['message'])).toEqual(['Base domain must be a valid domain name (lowercase alphanumeric characters, hyphens, and dots)']);

    return;
  });

  it('rejects email contexts without a base domain', () => {
    const error: Tests_Lib_Schema_WorkersDevMode_RejectsEmailContextsWithoutABaseDomain_Error = configSchema.safeParse({
      settings: {
        worker_name: 'test-worker',
        show_response_output: false,
      },
      servers: [],
      contexts: [{
        name: 'mail',
        type: 'email',
        id: 'pfsense',
        interpreter: 'pfsense',
        topic: 'pfsense',
        mode: 'send-once',
        show_visitor_info: false,
        primary_server: 'alpha',
        servers: ['alpha'],
      }],
    })['error'];

    expect(error!['issues'].map((issue) => [
      issue['path'].join('.'),
      issue['message'],
    ])).toEqual([[
      'contexts.0',
      'Email context "pfsense" needs a base domain, because workers.dev addresses can\'t receive email. Set settings.base_domain to a domain on your Cloudflare account.',
    ]]);

    return;
  });

  return;
});
