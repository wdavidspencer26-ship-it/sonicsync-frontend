// Mock API — replace individual functions with real fetch() calls as your backend is ready

const delay = (ms = 400) => new Promise(r => setTimeout(r, ms));

const AVATARS = [
  "https://i.pravatar.cc/150?img=1",
  "https://i.pravatar.cc/150?img=2",
  "https://i.pravatar.cc/150?img=3",
  "https://i.pravatar.cc/150?img=4",
  "https://i.pravatar.cc/150?img=5",
  "https://i.pravatar.cc/150?img=6",
];

const COVERS = [
  "https://picsum.photos/seed/album1/200",
  "https://picsum.photos/seed/album2/200",
  "https://picsum.photos/seed/album3/200",
  "https://picsum.photos/seed/album4/200",
  "https://picsum.photos/seed/album5/200",
];

const SHOW_IMGS = [
  "https://picsum.photos/seed/show1/600/300",
  "https://picsum.photos/seed/show2/600/300",
  "https://picsum.photos/seed/show3/600/300",
  "https://picsum.photos/seed/show4/600/300",
];

export async function getFeed() {
  await delay();
  return {
    posts: [
      {
        id: "p1",
        type: "song",
        user: { id: "u1", name: "Maya Chen", avatar: AVATARS[0], online: true },
        song: "From Eden",
        artist: "Hozier",
        cover: COVERS[0],
        caption: "This song never gets old \u2728",
        timeLabel: "2m ago",
        likes: 24,
        comments: 5,
        adds: 8,
        userLiked: false,
        tags: [],
        discover: { artist: "Dermot Kennedy", reason: "Similar indie folk vibes" },
      },
      {
        id: "p2",
        type: "concert-live",
        user: { id: "u2", name: "Jordan Lee", avatar: AVATARS[1], online: true },
        artist: "Tame Impala",
        song: "The Less I Know The Better",
        cover: COVERS[1],
        venue: "Red Rocks Amphitheatre",
        city: "Denver, CO",
        timeLabel: "12m ago",
        likes: 61,
        comments: 14,
        adds: 3,
        userLiked: false,
        setlistKnown: true,
        tags: [],
      },
      {
        id: "p3",
        type: "collection",
        collectionType: "vinyl",
        user: { id: "u3", name: "Alex Rivera", avatar: AVATARS[2], online: false },
        song: "Rumours",
        artist: "Fleetwood Mac",
        cover: COVERS[2],
        collectionImg: "https://picsum.photos/seed/vinyl1/400/300",
        caption: "Just picked this up at Grimey's \u2014 pristine condition!",
        timeLabel: "1h ago",
        likes: 38,
        comments: 9,
        adds: 12,
        userLiked: true,
        tags: [],
      },
      {
        id: "p4",
        type: "song",
        user: { id: "u4", name: "Sam Torres", avatar: AVATARS[3], online: false },
        song: "Pink + White",
        artist: "Frank Ocean",
        cover: COVERS[3],
        caption: "Sunday morning energy",
        timeLabel: "3h ago",
        likes: 17,
        comments: 2,
        adds: 6,
        userLiked: false,
        tags: [{ id: "u1", handle: "mayachen" }],
        discover: null,
      },
    ],
  };
}

export async function likePost(id) {
  await delay(150);
  return { likes: Math.floor(Math.random() * 50) + 10, userLiked: true };
}

export async function addPostSong(id) {
  await delay(150);
  return { success: true };
}

export async function searchSongs(query) {
  await delay(300);
  const tracks = [
    { id: "t1", song: "From Eden",               artist: "Hozier",         cover: COVERS[0] },
    { id: "t2", song: "Pink + White",             artist: "Frank Ocean",    cover: COVERS[1] },
    { id: "t3", song: "The Less I Know",          artist: "Tame Impala",    cover: COVERS[2] },
    { id: "t4", song: "Motion Sickness",          artist: "Phoebe Bridgers",cover: COVERS[3] },
    { id: "t5", song: "Superstar",                artist: "Sheryl Crow",    cover: COVERS[4] },
    { id: "t6", song: "Apocalypse",               artist: "Cigarettes After Sex", cover: COVERS[0] },
  ];
  if (!query || query === "popular") return { tracks };
  const q = query.toLowerCase();
  return { tracks: tracks.filter(t => t.song.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)) };
}

export async function getFriends() {
  await delay();
  return {
    friends: [
      { id: "u1", name: "Maya Chen",    handle: "mayachen",   avatar: AVATARS[0], online: true,  song: "Creep",              listening: "Radiohead" },
      { id: "u2", name: "Jordan Lee",   handle: "jordanlee",  avatar: AVATARS[1], online: true,  song: "Redbone",            listening: "Childish Gambino" },
      { id: "u3", name: "Alex Rivera",  handle: "alexrivera", avatar: AVATARS[2], online: false, song: "Rumours",            listening: "Fleetwood Mac" },
      { id: "u4", name: "Sam Torres",   handle: "samtor",     avatar: AVATARS[3], online: false, song: "Good Days",          listening: "SZA" },
      { id: "u5", name: "Riley Park",   handle: "rileypark",  avatar: AVATARS[4], online: true,  song: "Kyoto",              listening: "Phoebe Bridgers" },
      { id: "u6", name: "Casey Morgan", handle: "caseyM",     avatar: AVATARS[5], online: false, song: "Blinding Lights",    listening: "The Weeknd" },
    ],
  };
}

export async function getPlaylistRequests(scope) {
  await delay();
  const all = [
    { id: "r1", user: { name: "Maya Chen",  avatar: AVATARS[0] }, prompt: "songs for a late night drive through the city", scope: "friends",   responses: 7  },
    { id: "r2", user: { name: "Jordan Lee", avatar: AVATARS[1] }, prompt: "indie folk for a Sunday morning hike",           scope: "community", responses: 23 },
    { id: "r3", user: { name: "Riley Park", avatar: AVATARS[4] }, prompt: "90s R&B classics only",                          scope: "friends",   responses: 4  },
  ];
  if (!scope || scope === "all") return { requests: all };
  return { requests: all.filter(r => r.scope === scope) };
}

export async function getFriendsTopSongs(period) {
  await delay();
  const data = {
    week: [
      { rank:1, song:"From Eden",         artist:"Hozier",           cover:COVERS[0], plays:47, listeners:[{avatar:AVATARS[0]},{avatar:AVATARS[1]}] },
      { rank:2, song:"Redbone",           artist:"Childish Gambino", cover:COVERS[1], plays:38, listeners:[{avatar:AVATARS[2]}] },
      { rank:3, song:"Motion Sickness",   artist:"Phoebe Bridgers",  cover:COVERS[2], plays:29, listeners:[{avatar:AVATARS[3]},{avatar:AVATARS[4]}] },
    ],
    month: [
      { rank:1, song:"Good Days",         artist:"SZA",              cover:COVERS[3], plays:142, listeners:[{avatar:AVATARS[0]},{avatar:AVATARS[3]}] },
      { rank:2, song:"Kyoto",             artist:"Phoebe Bridgers",  cover:COVERS[4], plays:118, listeners:[{avatar:AVATARS[4]}] },
      { rank:3, song:"Blinding Lights",   artist:"The Weeknd",       cover:COVERS[0], plays:97,  listeners:[{avatar:AVATARS[5]}] },
    ],
    year: [
      { rank:1, song:"Apocalypse",        artist:"Cigarettes After Sex", cover:COVERS[1], plays:503, listeners:[{avatar:AVATARS[0]},{avatar:AVATARS[1]},{avatar:AVATARS[2]}] },
      { rank:2, song:"Pink + White",      artist:"Frank Ocean",          cover:COVERS[2], plays:441, listeners:[{avatar:AVATARS[3]}] },
      { rank:3, song:"Superstar",         artist:"Sheryl Crow",          cover:COVERS[3], plays:389, listeners:[{avatar:AVATARS[4]},{avatar:AVATARS[5]}] },
    ],
  };
  return { songs: data[period] || data.week };
}

export async function startVibeSync({ playlistName, currentSong }) {
  await delay(200);
  return { success: true, sessionId: "vs_" + Date.now() };
}

export async function getMoments() {
  await delay();
  return {
    posts: [
      {
        id: "m1",
        user: { name: "Jordan Lee", avatar: AVATARS[1] },
        event: "Tame Impala @ Red Rocks",
        time: "2 days ago",
        img: "https://picsum.photos/seed/moment1/400/300",
        song: "The Less I Know The Better",
        likes: 84,
        comments: 12,
        tags: [{ id: "u1", handle: "mayachen" }],
      },
      {
        id: "m2",
        user: { name: "Maya Chen", avatar: AVATARS[0] },
        event: "Hozier @ Ryman Auditorium",
        time: "1 week ago",
        img: "https://picsum.photos/seed/moment2/400/300",
        song: "Work Song",
        likes: 121,
        comments: 18,
        tags: [],
      },
    ],
  };
}

export async function getPinnedMoment() {
  await delay();
  return {
    id: "pin1",
    event: "Phoebe Bridgers @ Ascend Amphitheater",
    img: "https://picsum.photos/seed/pinned1/400/300",
    song: "Savior Complex",
    likes: 203,
    comments: 31,
    tags: [{ id: "u2", handle: "jordanlee" }, { id: "u5", handle: "rileypark" }],
  };
}

export async function likeMoment(id) {
  await delay(150);
  return { success: true };
}

export async function getUpcomingShows() {
  await delay();
  return {
    shows: [
      {
        id: "s1",
        artist: "Hozier",
        venue: "Bridgestone Arena",
        city: "Nashville, TN",
        date: "Aug 14",
        price: "$85\u2013$220",
        img: SHOW_IMGS[0],
        noCamera: false,
        going: [{ id:"u1", name:"Maya Chen",  avatar:AVATARS[0] }, { id:"u5", name:"Riley Park", avatar:AVATARS[4] }],
      },
      {
        id: "s2",
        artist: "Billie Eilish",
        venue: "Nissan Stadium",
        city: "Nashville, TN",
        date: "Sep 3",
        price: "$120\u2013$350",
        img: SHOW_IMGS[1],
        noCamera: true,
        going: [{ id:"u2", name:"Jordan Lee", avatar:AVATARS[1] }],
      },
    ],
  };
}

export async function getShowHistory() {
  await delay();
  return {
    history: [
      {
        id: "h1",
        artist: "Hozier",
        venue: "Ryman Auditorium",
        city: "Nashville, TN",
        date: "Mar 12, 2024",
        img: SHOW_IMGS[2],
        timesSeen: 3,
        noCamera: false,
        artistImg: "https://picsum.photos/seed/hozier/200",
        website: "hozier.com",
        seat: { section: "Orchestra Center", row: "R", seat: "14" },
        setlist: [
          { num:1, song:"De Selby (Part 1)", note:"opener" },
          { num:2, song:"Nina Cried Power" },
          { num:3, song:"Work Song" },
          { num:4, song:"From Eden" },
          { num:5, song:"Like Real People Do" },
          { num:6, song:"Movement" },
          { num:7, song:"Almost (Sweet Music)", note:"encore" },
        ],
        merch: [
          { name:"Logo Tee", price:"$35", img:"https://picsum.photos/seed/merch1/200" },
          { name:"Tour Hoodie", price:"$65", img:"https://picsum.photos/seed/merch2/200" },
        ],
      },
      {
        id: "h2",
        artist: "Phoebe Bridgers",
        venue: "Ascend Amphitheater",
        city: "Nashville, TN",
        date: "Jun 8, 2023",
        img: SHOW_IMGS[3],
        timesSeen: 2,
        noCamera: false,
        artistImg: "https://picsum.photos/seed/phoebe/200",
        website: "phoebebridgers.com",
        seat: { section: "General Admission", row: "General Admission", seat: "\u2014" },
        setlist: [
          { num:1, song:"Savior Complex" },
          { num:2, song:"Garden Song" },
          { num:3, song:"Kyoto" },
          { num:4, song:"Moon Song" },
          { num:5, song:"Funeral" },
        ],
        merch: [
          { name:"Skeleton Tee", price:"$40", img:"https://picsum.photos/seed/merch3/200" },
        ],
      },
      {
        id: "h3",
        artist: "Tame Impala",
        venue: "Red Rocks Amphitheatre",
        city: "Denver, CO",
        date: "Jul 22, 2023",
        img: SHOW_IMGS[0],
        timesSeen: 1,
        noCamera: true,
        artistImg: "https://picsum.photos/seed/tame/200",
        website: "tameimpala.com",
        seat: { section: "Row 12, Seat 7", row: "12", seat: "7" },
        setlist: [
          { num:1, song:"One More Year" },
          { num:2, song:"Breathe Deeper" },
          { num:3, song:"The Less I Know The Better" },
          { num:4, song:"Eventually" },
          { num:5, song:"New Person, Same Old Mistakes", note:"closer" },
        ],
        merch: [],
      },
    ],
  };
}

export async function rsvpShow(showId, status) {
  await delay(150);
  return { success: true, showId, status };
}

export async function getArtists() {
  await delay();
  return {
    artists: [
      { artist:"Hozier",          timesSeen:3, lastDate:"Mar 12, 2024", artistImg:"https://picsum.photos/seed/hozier/200",   setlistCount:21, noCamera:false, website:"hozier.com",          merch:[{ name:"Logo Tee", price:"$35", img:"https://picsum.photos/seed/merch1/200"},{ name:"Tour Hoodie", price:"$65", img:"https://picsum.photos/seed/merch2/200"}] },
      { artist:"Phoebe Bridgers", timesSeen:2, lastDate:"Jun 8, 2023",  artistImg:"https://picsum.photos/seed/phoebe/200",   setlistCount:10, noCamera:false, website:"phoebebridgers.com",  merch:[{ name:"Skeleton Tee", price:"$40", img:"https://picsum.photos/seed/merch3/200"}] },
      { artist:"Tame Impala",     timesSeen:1, lastDate:"Jul 22, 2023", artistImg:"https://picsum.photos/seed/tame/200",     setlistCount:5,  noCamera:true,  website:"tameimpala.com",      merch:[] },
    ],
  };
}

export async function getArtistSpotifyData(artistName) {
  await delay(300);
  // Mock Spotify-style data
  return {
    artist: {
      name: artistName,
      images: [{ url: `https://picsum.photos/seed/${artistName.replace(/ /g,"")}/400` }],
      followers: { total: Math.floor(Math.random() * 5000000) + 500000 },
      genres: ["indie folk", "alternative rock", "indie pop"],
      external_urls: { spotify: "https://open.spotify.com" },
    },
    topTracks: [
      { name:"Track One",   album:{ name:"Album A", images:[{ url:`https://picsum.photos/seed/tr1/100` }] } },
      { name:"Track Two",   album:{ name:"Album A", images:[{ url:`https://picsum.photos/seed/tr2/100` }] } },
      { name:"Track Three", album:{ name:"Album B", images:[{ url:`https://picsum.photos/seed/tr3/100` }] } },
      { name:"Track Four",  album:{ name:"Album B", images:[{ url:`https://picsum.photos/seed/tr4/100` }] } },
      { name:"Track Five",  album:{ name:"Album C", images:[{ url:`https://picsum.photos/seed/tr5/100` }] } },
    ],
  };
}

export async function getArtistMoments(artistName) {
  await delay();
  return {
    moments: [
      { id:"am1", img:`https://picsum.photos/seed/${artistName}m1/200/150`, song:"Song One", user:{ avatar:AVATARS[0], handle:"mayachen" } },
      { id:"am2", img:`https://picsum.photos/seed/${artistName}m2/200/150`, song:"Song Two", user:{ avatar:AVATARS[1], handle:"jordanlee" } },
      { id:"am3", img:`https://picsum.photos/seed/${artistName}m3/200/150`, song:"Song Three",user:{ avatar:AVATARS[2], handle:"alexrivera" } },
    ],
  };
}
