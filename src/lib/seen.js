/**
 * The latest films, shows or games logged in Seen, my media tracker. Its public API is open
 * to any site; the scrapbook reads it.
 */
// A Seen media-tracker feed of your own, if you run one (none by default)
const API_URL = import.meta.env.PUBLIC_SEEN_URL ?? '';

/** The latest `limit` of one kind: 'movie', 'tv' or 'game' */
export async function fetchRecent(type, limit) {
  const res = await fetch(`${API_URL}?type=${type}&limit=${limit}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const items = Array.isArray(json.items) ? json.items : [];
  // The API filters by type; keep a client-side guard so a mixed payload never leaks across sections.
  return items.filter((i) => i.mediaType === type).slice(0, limit);
}
