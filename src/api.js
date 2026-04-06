// src/api.js  —  SonicSync API client
//
// All network calls live here. Components never call fetch() directly.
// Spotify data arrives via the backend — the frontend never holds Spotify
// credentials or calls api.spotify.com directly.


const BASE = "http://localhost:4000/api";

async function request(method, path, body) {
  const opts = { method, headers: { "Content-Type": "application/json" } };
  if (body !== undefined) opts.body = JSON.stringify(body);
  const res  = await fetch(`${BASE}${path}`, opts);
let data;
try { data = await res.json(); } catch { data = {}; }
  if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
  return data;
}

const get   = (path)       => request("GET",    path);
const post  = (path, body) => request("POST",   path, body);
const put   = (path, body) => request("PUT",    path, body);
const patch = (path, body) => request("PATCH",  path, body);
const del   = (path)       => request("DELETE", path);

// ── Auth (Spotify OAuth) ──────────────────────────────────────────────────

/** Redirect the browser to the Spotify consent page. */
export const loginWithSpotify = () => {
  window.location.href = `${BASE}/auth/spotify`;
};

/** Fetch the current Spotify profile for a connected user. */
export const getMySpotifyProfile = (userId = "me") =>
  get(`/auth/me?userId=${userId}`);

// ── Feed ──────────────────────────────────────────────────────────────────

export const getFeed         = ()             => get("/feed");
export const createFeedPost  = (payload)      => post("/feed", payload);
export const likePost        = (postId)       => post(`/feed/${postId}/like`);
export const addPostSong     = (postId)       => post(`/feed/${postId}/add`);
export const getComments     = (postId)       => get(`/feed/${postId}/comments`);
export const addComment      = (postId, text) => post(`/feed/${postId}/comments`, { text });


// ── Friends ───────────────────────────────────────────────────────────────

/** Fetch friends list. Pass live=true to trigger Spotify currently-playing refresh. */
export const getFriends = (live = false) =>
  get(`/friends${live ? "?live=true" : ""}`);

export const nudgeFriend = (userId, message) =>
  post(`/friends/${userId}/nudge`, { message });

export const getPlaylistRequests = (scope) => {
  const qs = scope ? `?scope=${scope}` : "";
  return get(`/friends/playlist-requests${qs}`);
};

export const createPlaylistRequest = (payload) =>
  post("/friends/playlist-requests", payload);

export const getFriendsTopSongs = (period = "week") =>
  get(`/friends/top-songs?period=${period}`);

export const getVibeSyncSessions = () => get("/friends/vibe-sync");

export const startVibeSync = (payload) => post("/friends/vibe-sync", payload);

export const inviteToVibeSync = (sessionId, userId) =>
  post(`/friends/vibe-sync/${sessionId}/invite`, { userId });

export const endVibeSync = (sessionId) => del(`/friends/vibe-sync/${sessionId}`);

// ── Moments ───────────────────────────────────────────────────────────────

export const getMoments        = ()             => get("/moments");
export const createMoment      = (payload)      => post("/moments", payload);
export const likeMoment        = (momentId)     => post(`/moments/${momentId}/like`);
export const updateMomentTags  = (momentId, tags) => patch(`/moments/${momentId}/tags`, { tags });
export const getPinnedMoment   = ()             => get("/moments/pinned");
export const setPinnedMoment   = (momentId)     => put("/moments/pinned", { momentId });

// ── Shows ─────────────────────────────────────────────────────────────────

export const getUpcomingShows = () => get("/shows/upcoming");
export const addUpcomingShow  = (payload) => post("/shows/upcoming", payload);

export const rsvpShow = (showId, status) =>
  post(`/shows/upcoming/${showId}/rsvp`, { status });

export const getShowHistory  = ()       => get("/shows/history");
export const getShowDetail   = (showId) => get(`/shows/history/${showId}`);
export const logShow         = (payload) => post("/shows/history", payload);

export const getArtists = () => get("/shows/artists");

export const getArtistMoments = (artist) =>
  get(`/shows/artists/${encodeURIComponent(artist)}/moments`);

/** Fetch live Spotify data for an artist (image, top tracks, genres). */
export const getArtistSpotifyData = (artist, userId = "me") =>
  get(`/shows/artists/${encodeURIComponent(artist)}/spotify?userId=${userId}`);

/** Search the Spotify catalog — used for the "Post a Song" modal. */
export const searchSongs = (q, userId = "me", limit = 10) => {
  const qs = new URLSearchParams({ q, userId, limit }).toString();
  return get(`/shows/songs/search?${qs}`);
};

/** Fetch a single Spotify track's metadata. */
export const getTrack = (trackId, userId = "me") =>
  get(`/shows/songs/${trackId}?userId=${userId}`);

/** Fetch Spotify recommendations for discovery tags. */
export const getRecommendations = ({ seedArtists = [], seedTracks = [], userId = "me", limit = 5 }) => {
  const qs = new URLSearchParams({
    userId,
    seedArtists: seedArtists.join(","),
    seedTracks:  seedTracks.join(","),
    limit,
  }).toString();
  return get(`/shows/recommendations?${qs}`);
};

/** Per-song playlist save counts. */
export const getSongStats = () => get("/shows/songs/stats");

