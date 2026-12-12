// Reference: "?next=/billing" after sign-in. Redirecting to whatever the URL says is an open redirect:
// "?next=//evil.com" or "?next=https://evil.com" sends users to a phishing page that looks like it came from
// us. Only same-origin paths are allowed; anything else falls back to a safe default.
export function safeRedirectPath(next: string | null | undefined, fallback = '/'): string {
  if (!next || next.length > 2000) return fallback;
  let decoded: string;
  try {
    decoded = decodeURIComponent(next);
  } catch {
    return fallback;
  }
  // Must be a path: one leading slash, not "//" (protocol-relative) and not "/\" (browsers treat \ as /).
  if (!decoded.startsWith('/') || decoded.startsWith('//') || decoded.startsWith('/\\')) return fallback;
  if (/[\u0000-\u001f]/.test(decoded)) return fallback;          // control characters (e.g. "/\tevil.com")

  // Checks ran on the decoded form; resolve the original (still encoded) value, so "%3F" stays part of the
  // path instead of becoming a query, and make sure it stayed on the dummy origin.
  const url = new URL(next, 'https://app.invalid');
  if (url.origin !== 'https://app.invalid') return fallback;
  // Never bounce back into the auth pages themselves.
  if (/^\/(sign-in|sign-up|sign-out)(\/|$)/.test(url.pathname)) return fallback;
  return url.pathname + url.search + url.hash;
}
