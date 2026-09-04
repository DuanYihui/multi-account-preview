'use strict';

function canonicalPageOrigin(rawUrl) {
  const parsed = new URL(String(rawUrl || '').trim());
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error(`Unsupported page protocol: ${parsed.protocol}`);
  }
  return parsed.origin;
}

function sessionScopeKey(profileKey, rawUrl) {
  return `${String(profileKey || '')}\t${canonicalPageOrigin(rawUrl)}`;
}

function sameSessionScope(sourceUrl, targetUrl) {
  try {
    return canonicalPageOrigin(sourceUrl) === canonicalPageOrigin(targetUrl);
  } catch (_error) {
    return false;
  }
}

module.exports = {
  canonicalPageOrigin,
  sameSessionScope,
  sessionScopeKey
};
