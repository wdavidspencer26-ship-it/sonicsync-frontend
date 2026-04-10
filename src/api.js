// SonicSync API — wired to real backend at localhost:4000
const BASE = "https://sonicsync-backend-production.up.railway.app/api";

// --- Helper function to call backend ---
// Token management
export function getToken() { return localStorage.getItem("spotify_token"); }
export function setToken(t) { localStorage.setItem("spotify_token", t); }

export function loginWithSpotify() {
  const popup = window.open(
    "http://localhost:4000/api/auth/spotify",
    "spotify-login",
    "width=500,height=700"
  );
  window.addEventListener("message", (e) => {
    if (e.data?.access_token) {
      setToken(e.data.access_token);
      window.location.reload();
    }
  }, { once: true });
}

async function req(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
    ...options,
  });
  if (!res.ok) throw new Error(`API error ${res.status}: ${path}`);
  return res.json();
}




// Feed
export async function getFeed() { return req("/feed"); }
export async function likePost(id) { return req(`/feed/${id}/like`, { method: "POST" }); }
export async function addPostSong(id) { return req(`/feed/${id}/add`, { method: "POST" }); }
export async function getPostComments(id) { return req(`/feed/${id}/comments`); }
export async function postComment(id, text) { return req(`/feed/${id}/comments`, { method: "POST", body: JSON.stringify({ text }) }); }
export async function createPost(data) { return req("/feed", { method: "POST", body: JSON.stringify(data) }); }

// Song Search (Spotify)
export async function searchSongs(query) {
  const q = (!query || query === "popular") ? "top hits" : query;
  return req(`/shows/songs/search?q=${encodeURIComponent(q)}&limit=10`);
}

// Friends
export async function getFriends() { return req("/friends"); }
export async function nudgeFriend(userId, message) { return req(`/friends/${userId}/nudge`, { method: "POST", body: JSON.stringify({ message }) }); }
export async function getPlaylistRequests(scope) {
  const query = scope && scope !== "all" ? `?scope=${scope}` : "";
  return req(`/friends/playlist-requests${query}`);
}
export async function createPlaylistRequest(prompt, scope) { return req("/friends/playlist-requests", { method: "POST", body: JSON.stringify({ prompt, scope }) }); }
export async function getFriendsTopSongs(period = "week") { return req(`/friends/top-songs?period=${period}`); }
export async function startVibeSync({ playlistName, currentSong }) { return req("/friends/vibe-sync", { method: "POST", body: JSON.stringify({ playlistName, currentSong }) }); }
export async function endVibeSync(sessionId) { return req(`/friends/vibe-sync/${sessionId}`, { method: "DELETE" }); }

// Moments
export async function getMoments() { return req("/moments"); }
export async function getPinnedMoment() { return req("/moments/pinned"); }
export async function setPinnedMoment(momentId) { return req("/moments/pinned", { method: "PUT", body: JSON.stringify({ momentId }) }); }
export async function likeMoment(id) { return req(`/moments/${id}/like`, { method: "POST" }); }
export async function createMoment(data) { return req("/moments", { method: "POST", body: JSON.stringify(data) }); }

// Shows
export async function getUpcomingShows() { return req("/shows/upcoming"); }
export async function rsvpShow(showId, status) { return req(`/shows/upcoming/${showId}/rsvp`, { method: "POST", body: JSON.stringify({ status }) }); }
export async function getShowHistory() { return req("/shows/history"); }
export async function getArtists() { return req("/shows/artists"); }
export async function getArtistSpotifyData(artistName) { return req(`/shows/artists/${encodeURIComponent(artistName)}/spotify`); }
export async function getArtistMoments(artistName) { return req(`/shows/artists/${encodeURIComponent(artistName)}/moments`); }
