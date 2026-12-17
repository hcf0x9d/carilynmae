// A browser preference only. Never use this cookie to grant access.
export const exclusionCookie = "__Host-cari-skip-analytics=1";

export function excludesVisits(cookies: string) {
  return cookies.split(";").some(cookie => cookie.trim() === exclusionCookie);
}
