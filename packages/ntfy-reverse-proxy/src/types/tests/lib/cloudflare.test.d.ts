import type { MockInstance } from 'vitest';

import type {
  Shared_CloudflareAccount,
  Shared_CloudflareEmailRoutingRule,
  Shared_CloudflareKvNamespace,
  Shared_CloudflareZone,
} from '../../shared.d.ts';

/**
 * Tests - Lib - Cloudflare - Client - Creates And Deletes Email Routing Rules.
 *
 * @since 2.5.0
 */
export type Tests_Lib_Cloudflare_Client_CreatesAndDeletesEmailRoutingRules_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Cloudflare - Client - Finds No Zone When Cloudflare Refuses The Lookup Or Matches Nothing.
 *
 * @since 2.6.3
 */
export type Tests_Lib_Cloudflare_Client_FindsNoZoneWhenCloudflareRefusesTheLookupOrMatchesNothing_RefusedZone = Shared_CloudflareZone | undefined;

export type Tests_Lib_Cloudflare_Client_FindsNoZoneWhenCloudflareRefusesTheLookupOrMatchesNothing_UnmatchedZone = Shared_CloudflareZone | undefined;

/**
 * Tests - Lib - Cloudflare - Client - Finds The Zone With A Bearer Token.
 *
 * @since 2.5.0
 */
export type Tests_Lib_Cloudflare_Client_FindsTheZoneWithABearerToken_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Client_FindsTheZoneWithABearerToken_Zone = Shared_CloudflareZone | undefined;

/**
 * Tests - Lib - Cloudflare - Client - Follows The Cursor Across Full Pages Of Kv Namespaces.
 *
 * @since 2.6.3
 */
export type Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_FirstPage = Shared_CloudflareKvNamespace[];

export type Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Client_FollowsTheCursorAcrossFullPagesOfKvNamespaces_Namespaces = Shared_CloudflareKvNamespace[];

/**
 * Tests - Lib - Cloudflare - Client - Lists Every Kv Namespace And Creates One.
 *
 * @since 2.5.0
 */
export type Tests_Lib_Cloudflare_Client_ListsEveryKvNamespaceAndCreatesOne_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Client_ListsEveryKvNamespaceAndCreatesOne_Namespaces = Shared_CloudflareKvNamespace[];

/**
 * Tests - Lib - Cloudflare - Client - Names Each Missing Permission.
 *
 * @since 2.5.0
 */
export type Tests_Lib_Cloudflare_Client_NamesEachMissingPermission_Missing = string[];

/**
 * Tests - Lib - Cloudflare - Client - Names Every Missing Permission When The Token Can Do Nothing.
 *
 * @since 2.6.3
 */
export type Tests_Lib_Cloudflare_Client_NamesEveryMissingPermissionWhenTheTokenCanDoNothing_Missing = string[];

/**
 * Tests - Lib - Cloudflare - Client - Reads Email Routing Rules As Addresses And Workers.
 *
 * @since 2.5.0
 */
export type Tests_Lib_Cloudflare_Client_ReadsEmailRoutingRulesAsAddressesAndWorkers_Rules = Shared_CloudflareEmailRoutingRule[];

/**
 * Tests - Lib - Cloudflare - Client - Reads Every Page Of Email Routing Rules.
 *
 * @since 2.6.3
 */
export type Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_FirstPage = Record<string, unknown>[];

export type Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Client_ReadsEveryPageOfEmailRoutingRules_Rules = Shared_CloudflareEmailRoutingRule[];

/**
 * Tests - Lib - Cloudflare - Client - Recognises Email Routing Mx Hosts.
 *
 * @since 2.5.0
 */
export type Tests_Lib_Cloudflare_Client_RecognisesEmailRoutingMxHosts_Matches = boolean;

/**
 * Tests - Lib - Cloudflare - Client - Skips The Email Routing Check When No Context Receives Email.
 *
 * @since 2.6.3
 */
export type Tests_Lib_Cloudflare_Client_SkipsTheEmailRoutingCheckWhenNoContextReceivesEmail_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Client_SkipsTheEmailRoutingCheckWhenNoContextReceivesEmail_Missing = string[];

/**
 * Tests - Lib - Cloudflare - Cloudflare Response.
 *
 * @since 2.5.0
 */
export type Tests_Lib_Cloudflare_CloudflareResponse_Result = unknown;

export type Tests_Lib_Cloudflare_CloudflareResponse_Success = boolean;

export type Tests_Lib_Cloudflare_CloudflareResponse_Returns = Response;

/**
 * Tests - Lib - Cloudflare - Token Verify - Accepts An Account Token When The User Endpoint Rejects It.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_CalledUrls = string[];

export type Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_Url = string;

export type Tests_Lib_Cloudflare_TokenVerify_AcceptsAnAccountTokenWhenTheUserEndpointRejectsIt_Verified = boolean;

/**
 * Tests - Lib - Cloudflare - Token Verify - Accepts An Active User Token Without Checking Accounts.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_CalledUrls = string[];

export type Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_Verified = boolean;

export type Tests_Lib_Cloudflare_TokenVerify_AcceptsAnActiveUserTokenWithoutCheckingAccounts_Inactive = boolean;

/**
 * Tests - Lib - Cloudflare - Token Verify - Rejects A Token That No Verify Endpoint Accepts.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_CalledUrls = string[];

export type Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_Url = string;

export type Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_Verified = boolean;

export type Tests_Lib_Cloudflare_TokenVerify_RejectsATokenThatNoVerifyEndpointAccepts_ListFailed = boolean;

/**
 * Tests - Lib - Cloudflare - Workers Dev - Checks Only Account Permissions Without A Zone.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_WorkersDev_ChecksOnlyAccountPermissionsWithoutAZone_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_WorkersDev_ChecksOnlyAccountPermissionsWithoutAZone_Missing = string[];

/**
 * Tests - Lib - Cloudflare - Workers Dev - Finds No Workers Dev Subdomain When None Is Registered.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_Unregistered = string | undefined;

export type Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_NotFound = string | undefined;

export type Tests_Lib_Cloudflare_WorkersDev_FindsNoWorkersDevSubdomainWhenNoneIsRegistered_Empty = string | undefined;

/**
 * Tests - Lib - Cloudflare - Workers Dev - Lists The Accounts The Token Can Reach.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_WorkersDev_ListsTheAccountsTheTokenCanReach_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_WorkersDev_ListsTheAccountsTheTokenCanReach_Accounts = Shared_CloudflareAccount[];

/**
 * Tests - Lib - Cloudflare - Workers Dev - Reads The Account Workers Dev Subdomain.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_WorkersDev_ReadsTheAccountWorkersDevSubdomain_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_WorkersDev_ReadsTheAccountWorkersDevSubdomain_Subdomain = string | undefined;

/**
 * Tests - Lib - Cloudflare - Workers Dev - Rejects A Workers Dev Subdomain That Is Not A Dns Label.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_WorkersDev_RejectsAWorkersDevSubdomainThatIsNotADnsLabel_BadError = Promise<string | undefined>;

/**
 * Tests - Lib - Cloudflare - Workers Dev - Stops Listing Accounts After 100 Pages.
 *
 * @since 2.7.0
 */
export type Tests_Lib_Cloudflare_WorkersDev_StopsListingAccountsAfter100Pages_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_WorkersDev_StopsListingAccountsAfter100Pages_PagedError = Promise<Shared_CloudflareAccount[]>;
