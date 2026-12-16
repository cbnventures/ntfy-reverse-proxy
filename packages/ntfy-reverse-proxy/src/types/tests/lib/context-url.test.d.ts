import type { Shared_ContextRequestMatch } from '../../shared.d.ts';

/**
 * Tests - Lib - Context URL - Build Context Url - Builds A Path Url On The Workers Dev Address.
 *
 * @since 2.7.0
 */
export type Tests_Lib_ContextUrl_BuildContextUrl_BuildsAPathUrlOnTheWorkersDevAddress_Urls = string[];

/**
 * Tests - Lib - Context URL - Build Context Url - Builds A Subdomain Url On The Custom Domain.
 *
 * @since 2.7.0
 */
export type Tests_Lib_ContextUrl_BuildContextUrl_BuildsASubdomainUrlOnTheCustomDomain_Urls = string[];

/**
 * Tests - Lib - Context URL - Build Context Url - Shows Where The Account Subdomain Goes Before It Is Known.
 *
 * @since 2.7.0
 */
export type Tests_Lib_ContextUrl_BuildContextUrl_ShowsWhereTheAccountSubdomainGoesBeforeItIsKnown_Url = string;

/**
 * Tests - Lib - Context URL - Has Custom Domain - Treats A Missing Or Empty Base Domain As Workers Dev Mode.
 *
 * @since 2.7.0
 */
export type Tests_Lib_ContextUrl_HasCustomDomain_TreatsAMissingOrEmptyBaseDomainAsWorkersDevMode_Results = boolean[];

/**
 * Tests - Lib - Context URL - Match Context Request - Matches By Path On A Workers Dev Host Even When A Custom Domain Is Set.
 *
 * @since 2.7.0
 */
export type Tests_Lib_ContextUrl_MatchContextRequest_MatchesByPathOnAWorkersDevHostEvenWhenACustomDomainIsSet_Match = Shared_ContextRequestMatch;

/**
 * Tests - Lib - Context URL - Match Context Request - Matches The First Host Label On A Custom Domain.
 *
 * @since 2.7.0
 */
export type Tests_Lib_ContextUrl_MatchContextRequest_MatchesTheFirstHostLabelOnACustomDomain_Match = Shared_ContextRequestMatch;

/**
 * Tests - Lib - Context URL - Match Context Request - Matches The First Path Segment On Workers Dev.
 *
 * @since 2.7.0
 */
export type Tests_Lib_ContextUrl_MatchContextRequest_MatchesTheFirstPathSegmentOnWorkersDev_Matches = Shared_ContextRequestMatch[];
