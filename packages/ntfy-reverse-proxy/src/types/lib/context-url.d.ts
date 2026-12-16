import type { Shared_ContextRequestMatch } from '../shared.d.ts';
import type { Lib_Schema_SettingsConfig } from './schema.d.ts';

/**
 * Lib - Context URL - Build Context Url.
 *
 * @since 2.7.0
 */
export type Lib_ContextUrl_BuildContextUrl_Settings = Lib_Schema_SettingsConfig;

export type Lib_ContextUrl_BuildContextUrl_ContextId = string;

export type Lib_ContextUrl_BuildContextUrl_SecretPath = string | undefined;

export type Lib_ContextUrl_BuildContextUrl_WorkersDevUrl = string | undefined;

export type Lib_ContextUrl_BuildContextUrl_Returns = string;

export type Lib_ContextUrl_BuildContextUrl_SecretPathSuffix = string;

export type Lib_ContextUrl_BuildContextUrl_BaseUrl = string;

export type Lib_ContextUrl_BuildContextUrl_TrimmedBaseUrl = string;

/**
 * Lib - Context URL - Has Custom Domain.
 *
 * @since 2.7.0
 */
export type Lib_ContextUrl_HasCustomDomain_BaseDomain = string | undefined;

export type Lib_ContextUrl_HasCustomDomain_TypeGuard = string;

/**
 * Lib - Context URL - Is Workers Dev Host.
 *
 * @since 2.7.0
 */
export type Lib_ContextUrl_IsWorkersDevHost_Hostname = string;

export type Lib_ContextUrl_IsWorkersDevHost_Returns = boolean;

/**
 * Lib - Context URL - Match Context Request.
 *
 * @since 2.7.0
 */
export type Lib_ContextUrl_MatchContextRequest_Hostname = string;

export type Lib_ContextUrl_MatchContextRequest_Pathname = string;

export type Lib_ContextUrl_MatchContextRequest_BaseDomain = string | undefined;

export type Lib_ContextUrl_MatchContextRequest_Returns = Shared_ContextRequestMatch;

export type Lib_ContextUrl_MatchContextRequest_TrimmedPath = string;

export type Lib_ContextUrl_MatchContextRequest_SlashIndex = number;

export type Lib_ContextUrl_MatchContextRequest_PathSegment = string;

export type Lib_ContextUrl_MatchContextRequest_Identifier = string;

export type Lib_ContextUrl_MatchContextRequest_RemainingPath = string;
