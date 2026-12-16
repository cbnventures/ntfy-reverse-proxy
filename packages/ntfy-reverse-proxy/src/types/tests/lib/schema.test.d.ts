import type { ZodError } from 'zod';

/**
 * Tests - Lib - Schema.
 *
 * @since 2.0.0
 */

/**
 * Tests - Lib - Schema - Config Schema - Allows A List Of Allowed From Senders On Email Context.
 *
 * @since 2.6.0
 */
export type Tests_Lib_Schema_ConfigSchema_AllowsAListOfAllowedFromSendersOnEmailContext_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_AllowsAListOfAllowedFromSendersOnEmailContext_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_AllowsAListOfAllowedFromSendersOnEmailContext_Result = {
  success: Tests_Lib_Schema_ConfigSchema_AllowsAListOfAllowedFromSendersOnEmailContext_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Allows A Secret Path Alongside A Token On HTTP Context.
 *
 * @since 2.6.0
 */
export type Tests_Lib_Schema_ConfigSchema_AllowsASecretPathAlongsideATokenOnHTTPContext_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_AllowsASecretPathAlongsideATokenOnHTTPContext_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_AllowsASecretPathAlongsideATokenOnHTTPContext_Result = {
  success: Tests_Lib_Schema_ConfigSchema_AllowsASecretPathAlongsideATokenOnHTTPContext_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Allows Optional Allowed From On Email Context.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalAllowedFromOnEmailContext_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalAllowedFromOnEmailContext_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalAllowedFromOnEmailContext_Result = {
  success: Tests_Lib_Schema_ConfigSchema_AllowsOptionalAllowedFromOnEmailContext_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Allows Optional Error Events.
 *
 * @since 2.1.0
 */
export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEvents_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEvents_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEvents_Result = {
  success: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEvents_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Allows Optional Error Events On Email Context.
 *
 * @since 2.1.0
 */
export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEventsOnEmailContext_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEventsOnEmailContext_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEventsOnEmailContext_Result = {
  success: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorEventsOnEmailContext_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Allows Optional Error Topic.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorTopic_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorTopic_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorTopic_Result = {
  success: Tests_Lib_Schema_ConfigSchema_AllowsOptionalErrorTopic_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Allows Optional Session On HTTP Context.
 *
 * @since 2.4.0
 */
export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalSessionOnHTTPContext_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalSessionOnHTTPContext_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalSessionOnHTTPContext_Result = {
  success: Tests_Lib_Schema_ConfigSchema_AllowsOptionalSessionOnHTTPContext_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Allows Optional Token On HTTP Context.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalTokenOnHTTPContext_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalTokenOnHTTPContext_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_AllowsOptionalTokenOnHTTPContext_Result = {
  success: Tests_Lib_Schema_ConfigSchema_AllowsOptionalTokenOnHTTPContext_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects A Context With Both Secret Path And Session.
 *
 * @since 2.6.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_ResultError = unknown;

export type Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_ResultSuccess;
  error?: Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothSecretPathAndSession_ResultError;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects A Context With Both Token And Session.
 *
 * @since 2.4.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothTokenAndSession_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothTokenAndSession_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothTokenAndSession_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsAContextWithBothTokenAndSession_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Allowed From Field On HTTP Context.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsAllowedFromFieldOnHTTPContext_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsAllowedFromFieldOnHTTPContext_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsAllowedFromFieldOnHTTPContext_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsAllowedFromFieldOnHTTPContext_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects An Empty Allowed From List Or Empty Entries.
 *
 * @since 2.6.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_InvalidAllowedFrom = string | string[];

export type Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_InvalidAllowedFroms = Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_InvalidAllowedFrom[];

export type Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom = (invalidAllowedFrom: Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_InvalidAllowedFrom) => void;

export type Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsAnEmptyAllowedFromListOrEmptyEntries_AssertInvalidAllowedFrom_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects A Session Secret Shorter Than 32 Characters.
 *
 * @since 2.4.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsASessionSecretShorterThan32Characters_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsASessionSecretShorterThan32Characters_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsASessionSecretShorterThan32Characters_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsASessionSecretShorterThan32Characters_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Context Without Type Discriminator.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsContextWithoutTypeDiscriminator_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsContextWithoutTypeDiscriminator_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsContextWithoutTypeDiscriminator_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsContextWithoutTypeDiscriminator_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects HTTP Context IDs That Cannot Be Host Labels.
 *
 * @since 2.3.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_InvalidIds = string[];

export type Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_InvalidId = string;

export type Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId = (invalidId: Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_InvalidId) => void;

export type Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsHTTPContextIDsThatCannotBeHostLabels_AssertInvalidId_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Invalid Error Events Values.
 *
 * @since 2.1.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidErrorEventsValues_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidErrorEventsValues_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidErrorEventsValues_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsInvalidErrorEventsValues_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Invalid Interpreter Names.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidInterpreterNames_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidInterpreterNames_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidInterpreterNames_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsInvalidInterpreterNames_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Invalid Mode Values.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidModeValues_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidModeValues_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidModeValues_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsInvalidModeValues_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Invalid Type Discriminator Value.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidTypeDiscriminatorValue_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidTypeDiscriminatorValue_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsInvalidTypeDiscriminatorValue_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsInvalidTypeDiscriminatorValue_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Secret Paths That Are Not 32 To 128 Lowercase Letters And Digits.
 *
 * @since 2.6.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_InvalidSecretPaths = string[];

export type Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_InvalidSecretPath = string;

export type Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath = (invalidSecretPath: Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_InvalidSecretPath) => void;

export type Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsSecretPathsThatAreNot32To128LowercaseLettersAndDigits_AssertInvalidSecretPath_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Server URLs Not Starting With Https.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsServerURLsNotStartingWithHttps_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsServerURLsNotStartingWithHttps_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsServerURLsNotStartingWithHttps_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsServerURLsNotStartingWithHttps_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Token Field On Email Context.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsTokenFieldOnEmailContext_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsTokenFieldOnEmailContext_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsTokenFieldOnEmailContext_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsTokenFieldOnEmailContext_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Rejects Tokens Not Starting With Tk.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_RejectsTokensNotStartingWithTk_Invalid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_RejectsTokensNotStartingWithTk_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_RejectsTokensNotStartingWithTk_Result = {
  success: Tests_Lib_Schema_ConfigSchema_RejectsTokensNotStartingWithTk_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Validates A Complete Valid Email Context Config.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidEmailContextConfig_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidEmailContextConfig_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidEmailContextConfig_Result = {
  success: Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidEmailContextConfig_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Validates A Complete Valid HTTP Context Config.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidHTTPContextConfig_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidHTTPContextConfig_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidHTTPContextConfig_Result = {
  success: Tests_Lib_Schema_ConfigSchema_ValidatesACompleteValidHTTPContextConfig_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Validates Config With Mixed HTTP And Email Contexts.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_ValidatesConfigWithMixedHTTPAndEmailContexts_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_ValidatesConfigWithMixedHTTPAndEmailContexts_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_ValidatesConfigWithMixedHTTPAndEmailContexts_Result = {
  success: Tests_Lib_Schema_ConfigSchema_ValidatesConfigWithMixedHTTPAndEmailContexts_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Validates Email Interpreter.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_ValidatesEmailInterpreter_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_ValidatesEmailInterpreter_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_ValidatesEmailInterpreter_Result = {
  success: Tests_Lib_Schema_ConfigSchema_ValidatesEmailInterpreter_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Validates Pfsense Interpreter.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_ValidatesPfsenseInterpreter_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_ValidatesPfsenseInterpreter_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_ValidatesPfsenseInterpreter_Result = {
  success: Tests_Lib_Schema_ConfigSchema_ValidatesPfsenseInterpreter_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Config Schema - Validates Unifi Interpreter.
 *
 * @since 2.0.0
 */
export type Tests_Lib_Schema_ConfigSchema_ValidatesUnifiInterpreter_Valid = Record<string, unknown>;

export type Tests_Lib_Schema_ConfigSchema_ValidatesUnifiInterpreter_ResultSuccess = boolean;

export type Tests_Lib_Schema_ConfigSchema_ValidatesUnifiInterpreter_Result = {
  success: Tests_Lib_Schema_ConfigSchema_ValidatesUnifiInterpreter_ResultSuccess;
};

/**
 * Tests - Lib - Schema - Workers Dev Mode - Accepts Http Contexts Without A Base Domain.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Schema_WorkersDevMode_AcceptsHttpContextsWithoutABaseDomain_Results = boolean[];

/**
 * Tests - Lib - Schema - Workers Dev Mode - Rejects Email Contexts Without A Base Domain.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Schema_WorkersDevMode_RejectsEmailContextsWithoutABaseDomain_Error = ZodError | undefined;

/**
 * Tests - Lib - Schema - Workers Dev Mode - Still Rejects A Malformed Base Domain.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Schema_WorkersDevMode_StillRejectsAMalformedBaseDomain_Error = ZodError | undefined;
