import { SECRET_PATH_PREFIX } from './item.js';

import type {
  Lib_ContextUrl_BuildContextUrl_BaseUrl,
  Lib_ContextUrl_BuildContextUrl_ContextId,
  Lib_ContextUrl_BuildContextUrl_Returns,
  Lib_ContextUrl_BuildContextUrl_SecretPath,
  Lib_ContextUrl_BuildContextUrl_SecretPathSuffix,
  Lib_ContextUrl_BuildContextUrl_Settings,
  Lib_ContextUrl_BuildContextUrl_TrimmedBaseUrl,
  Lib_ContextUrl_BuildContextUrl_WorkersDevUrl,
  Lib_ContextUrl_HasCustomDomain_BaseDomain,
  Lib_ContextUrl_HasCustomDomain_TypeGuard,
  Lib_ContextUrl_IsWorkersDevHost_Hostname,
  Lib_ContextUrl_IsWorkersDevHost_Returns,
  Lib_ContextUrl_MatchContextRequest_BaseDomain,
  Lib_ContextUrl_MatchContextRequest_Hostname,
  Lib_ContextUrl_MatchContextRequest_Identifier,
  Lib_ContextUrl_MatchContextRequest_Pathname,
  Lib_ContextUrl_MatchContextRequest_PathSegment,
  Lib_ContextUrl_MatchContextRequest_RemainingPath,
  Lib_ContextUrl_MatchContextRequest_Returns,
  Lib_ContextUrl_MatchContextRequest_SlashIndex,
  Lib_ContextUrl_MatchContextRequest_TrimmedPath,
} from '../types/lib/context-url.d.ts';

/**
 * Lib - Context URL - Workers Dev Suffix.
 *
 * Every free Cloudflare Workers address ends with this name, as
 * "https://<worker>.<account subdomain>.workers.dev".
 *
 * @since 2.7.0
 */
const WORKERS_DEV_SUFFIX = '.workers.dev';

/**
 * Lib - Context URL - Workers Dev Subdomain Placeholder.
 *
 * Stands in for the account's workers.dev subdomain in printed URLs until deploy
 * reads the real one from Cloudflare.
 *
 * @since 2.7.0
 */
const WORKERS_DEV_SUBDOMAIN_PLACEHOLDER = '<your-subdomain>';

/**
 * Lib - Context URL - Has Custom Domain.
 *
 * Reports whether the settings name a custom domain. A missing or empty base
 * domain means the Worker is served on its free workers.dev address.
 *
 * @param {Lib_ContextUrl_HasCustomDomain_BaseDomain} baseDomain - Base domain.
 *
 * @returns {Lib_ContextUrl_HasCustomDomain_TypeGuard}
 *
 * @since 2.7.0
 */
function hasCustomDomain(baseDomain: Lib_ContextUrl_HasCustomDomain_BaseDomain): baseDomain is Lib_ContextUrl_HasCustomDomain_TypeGuard {
  return baseDomain !== undefined && baseDomain !== '';
}

/**
 * Lib - Context URL - Is Workers Dev Host.
 *
 * Reports whether a request hostname is a workers.dev address, which has one
 * host for every context, so contexts are told apart by path instead.
 *
 * @param {Lib_ContextUrl_IsWorkersDevHost_Hostname} hostname - Hostname.
 *
 * @returns {Lib_ContextUrl_IsWorkersDevHost_Returns}
 *
 * @since 2.7.0
 */
function isWorkersDevHost(hostname: Lib_ContextUrl_IsWorkersDevHost_Hostname): Lib_ContextUrl_IsWorkersDevHost_Returns {
  return hostname.endsWith(WORKERS_DEV_SUFFIX);
}

/**
 * Lib - Context URL - Build Context URL.
 *
 * Builds the address a sender posts to for an HTTP context: a subdomain of the
 * custom domain, or a path on the Worker's workers.dev address. Before deploy
 * knows the account subdomain, a placeholder shows where it goes.
 *
 * @param {Lib_ContextUrl_BuildContextUrl_Settings}      settings      - Settings.
 * @param {Lib_ContextUrl_BuildContextUrl_ContextId}     contextId     - Context id.
 * @param {Lib_ContextUrl_BuildContextUrl_SecretPath}    secretPath    - Secret path.
 * @param {Lib_ContextUrl_BuildContextUrl_WorkersDevUrl} workersDevUrl - Workers dev url.
 *
 * @returns {Lib_ContextUrl_BuildContextUrl_Returns}
 *
 * @since 2.7.0
 */
function buildContextUrl(settings: Lib_ContextUrl_BuildContextUrl_Settings, contextId: Lib_ContextUrl_BuildContextUrl_ContextId, secretPath: Lib_ContextUrl_BuildContextUrl_SecretPath, workersDevUrl: Lib_ContextUrl_BuildContextUrl_WorkersDevUrl): Lib_ContextUrl_BuildContextUrl_Returns {
  const secretPathSuffix: Lib_ContextUrl_BuildContextUrl_SecretPathSuffix = (secretPath !== undefined) ? `${SECRET_PATH_PREFIX}${secretPath}` : '';

  if (hasCustomDomain(settings['base_domain']) === true) {
    return `https://${contextId}.${settings['base_domain']}${secretPathSuffix}`;
  }

  const baseUrl: Lib_ContextUrl_BuildContextUrl_BaseUrl = workersDevUrl ?? `https://${settings['worker_name']}.${WORKERS_DEV_SUBDOMAIN_PLACEHOLDER}${WORKERS_DEV_SUFFIX}`;

  const trimmedBaseUrl: Lib_ContextUrl_BuildContextUrl_TrimmedBaseUrl = (baseUrl.endsWith('/') === true) ? baseUrl.slice(0, -1) : baseUrl;

  return `${trimmedBaseUrl}/${contextId}${secretPathSuffix}`;
}

/**
 * Lib - Context URL - Match Context Request.
 *
 * Finds which context a request is for. On a custom domain the first host label
 * names it and the path stays. On workers.dev, or with no custom domain, the first
 * path segment names it and the context sees the rest.
 *
 * @param {Lib_ContextUrl_MatchContextRequest_Hostname}   hostname   - Hostname.
 * @param {Lib_ContextUrl_MatchContextRequest_Pathname}   pathname   - Pathname.
 * @param {Lib_ContextUrl_MatchContextRequest_BaseDomain} baseDomain - Base domain.
 *
 * @returns {Lib_ContextUrl_MatchContextRequest_Returns}
 *
 * @since 2.7.0
 */
function matchContextRequest(hostname: Lib_ContextUrl_MatchContextRequest_Hostname, pathname: Lib_ContextUrl_MatchContextRequest_Pathname, baseDomain: Lib_ContextUrl_MatchContextRequest_BaseDomain): Lib_ContextUrl_MatchContextRequest_Returns {
  if (hasCustomDomain(baseDomain) === true && isWorkersDevHost(hostname) === false) {
    return {
      identifier: hostname.split('.')[0] ?? '',
      pathname,
      pathPrefix: '',
    };
  }

  const trimmedPath: Lib_ContextUrl_MatchContextRequest_TrimmedPath = pathname.slice(1);
  const slashIndex: Lib_ContextUrl_MatchContextRequest_SlashIndex = trimmedPath.indexOf('/');
  const pathSegment: Lib_ContextUrl_MatchContextRequest_PathSegment = (slashIndex === -1) ? trimmedPath : trimmedPath.slice(0, slashIndex);

  // Hostnames arrive lowercased and context IDs are lowercase, so the path segment matches the same way.
  const identifier: Lib_ContextUrl_MatchContextRequest_Identifier = pathSegment.toLowerCase();
  const remainingPath: Lib_ContextUrl_MatchContextRequest_RemainingPath = (slashIndex === -1) ? '/' : trimmedPath.slice(slashIndex);

  return {
    identifier,
    pathname: remainingPath,
    pathPrefix: (pathSegment !== '') ? `/${pathSegment}` : '',
  };
}

export {
  buildContextUrl,
  hasCustomDomain,
  isWorkersDevHost,
  matchContextRequest,
};
