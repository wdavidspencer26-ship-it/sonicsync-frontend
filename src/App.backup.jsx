import React from "react";

function App() {
  return (
    <div>
      {/*// src/App.jsx  —  SonicSync · React UI
// All data is fetched via api.js. No mock constants live in this file.
// Spotify is the only third-party integration referenced in the UI.

import { useState, useCallback, useEffect } from "react";
import { useApi } from "./hooks/useApi.js";
import * as API  from "./api.js";

// ─── Design tokens 
──────────────────────────────────────────────────────────
const C = {
  bg:"#0a0a0f", card:"#13131a", cardHover:"#1a1a24", border:"#1e1e2e",
  accent:"#1DB954", accentDim:"#1db95422",
  purple:"#9b5de5", purpleDim:"#9b5de522",
  pink:"#f72585",   pinkDim:"#f7258522",
  yellow:"#ffd60a", blue:"#4cc9f0", blueDim:"#4cc9f022",
  orange:"#ff6b35", teal:"#00f5d4", tealDim:"#00f5d422",
  text:"#f0f0f8", muted:"#6b6b8a", soft:"#c0c0d8",
};

const FONTS = `@import 
url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');`;

const CSS = `
  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; 
-webkit-tap-highlight-color:transparent; }
  body { background:${C.bg}; font-family:'DM Sans',sans-serif; 
color:${C.text}; overflow:hidden; }
  ::-webkit-scrollbar { width:0; }
  .app  { width:100%; max-width:390px; height:100dvh; margin:0 auto; 
display:flex; flex-direction:column; overflow:hidden; background:${C.bg}; 
}
  .screen { flex:1; overflow-y:auto; overflow-x:hidden; 
padding-bottom:88px; }

  .nav       { position:fixed; bottom:0; left:50%; 
transform:translateX(-50%); width:100%; max-width:390px; 
background:rgba(10,10,15,0.97); backdrop-filter:blur(24px); border-top:1px 
solid ${C.border}; z-index:100; }
  .nav-tabs  { display:flex; justify-content:space-around; 
align-items:center; padding:10px 0 22px; }
  .nav-item  { display:flex; flex-direction:column; align-items:center; 
gap:3px; cursor:pointer; padding:4px 14px; transition:all .2s; }
  .nav-icon  { font-size:20px; transition:all .2s; }
  .nav-label { font-size:10px; font-weight:500; letter-spacing:.5px; 
color:${C.muted}; transition:all .2s; }
  .nav-item.active .nav-label { color:${C.accent}; }
  .nav-item.active .nav-icon  { transform:scale(1.15); 
filter:drop-shadow(0 0 8px ${C.accent}); }

  .pill        { display:inline-flex; align-items:center; gap:5px; 
padding:3px 9px; border-radius:100px; font-size:11px; font-weight:500; }
  .pill-green  { background:${C.accentDim}; color:${C.accent};  border:1px 
solid ${C.accent}44; }
  .pill-purple { background:${C.purpleDim}; color:${C.purple}; border:1px 
solid ${C.purple}44; }
  .pill-pink   { background:${C.pinkDim};   color:${C.pink};   border:1px 
solid ${C.pink}44; }
  .pill-yellow { background:#ffd60a22;      color:${C.yellow}; border:1px 
solid ${C.yellow}44; }
  .pill-blue   { background:${C.blueDim};   color:${C.blue};   border:1px 
solid ${C.blue}44; }
  .pill-orange { background:#ff6b3522;      color:${C.orange}; border:1px 
solid ${C.orange}44; }
  .pill-teal   { background:${C.tealDim};   color:${C.teal};   border:1px 
solid ${C.teal}44; }

  .card        { background:${C.card}; border:1px solid ${C.border}; 
border-radius:16px; overflow:hidden; }
  .card-press  { transition:transform .15s,background .15s; 
cursor:pointer; }
  .card-press:active { transform:scale(.97); background:${C.cardHover}; }

  .avatar    { border-radius:50%; object-fit:cover; flex-shrink:0; }
  .avatar-sm { width:36px; height:36px; }
  .avatar-md { width:44px; height:44px; }
  .avatar-lg { width:56px; height:56px; }
  .album-art { border-radius:12px; flex-shrink:0; }

  .btn         { border:none; cursor:pointer; font-family:'DM 
Sans',sans-serif; font-weight:500; transition:all .2s; }
  .btn-primary { background:${C.accent}; color:#000; border-radius:100px; 
padding:10px 20px; font-size:13px; font-weight:600; }
  .btn-primary:active { transform:scale(.95); }
  .btn-ghost   { background:transparent; color:${C.muted}; font-size:13px; 
padding:8px 12px; border-radius:8px; }
  .btn-outline { background:transparent; color:${C.text}; border:1px solid 
${C.border}; border-radius:100px; padding:8px 16px; font-size:13px; }
  .btn-spotify { background:#1DB954; color:#000; border-radius:100px; 
padding:10px 18px; font-size:12px; font-weight:700; border:none; 
cursor:pointer; transition:all .2s; display:inline-flex; 
align-items:center; gap:6px; }
  .btn-spotify:active { transform:scale(.95); }

  .section-title { font-family:'Syne',sans-serif; font-weight:700; 
font-size:18px; color:${C.text}; }
  .label    { font-size:11px; font-weight:500; color:${C.muted}; 
text-transform:uppercase; letter-spacing:1px; }
  .time-ago { font-size:11px; color:${C.muted}; }

  .progress-bar  { height:3px; background:${C.border}; 
border-radius:100px; overflow:hidden; }
  .progress-fill { height:100%; background:${C.accent}; 
border-radius:100px; }

  .waveform  { display:flex; align-items:center; gap:2px; height:20px; }
  .wave-bar  { background:${C.accent}; border-radius:2px; animation:wave 
1.2s ease-in-out infinite; }
  @keyframes wave { 0%,100%{transform:scaleY(.3)} 50%{transform:scaleY(1)} 
}

  .slide-in { animation:slideIn .3s ease-out; }
  @keyframes slideIn { from{transform:translateY(20px);opacity:0} 
to{transform:translateY(0);opacity:1} }

  .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.8); 
backdrop-filter:blur(12px); z-index:200; display:flex; 
align-items:flex-end; }
  .modal { background:#13131a; border-radius:24px 24px 0 0; width:100%; 
max-width:390px; margin:0 auto; padding:24px; border-top:1px solid 
${C.border}; max-height:88vh; overflow-y:auto; animation:modalUp .3s 
ease-out; }
  @keyframes modalUp { from{transform:translateY(100%)} 
to{transform:translateY(0)} }

  .like-btn { background:none; border:none; font-size:18px; 
cursor:pointer; transition:transform .2s; }
  .like-btn:active { transform:scale(1.4); }

  input, textarea { background:#1e1e2e; border:1px solid ${C.border}; 
border-radius:12px; color:${C.text}; font-family:'DM Sans',sans-serif; 
font-size:14px; padding:12px 14px; width:100%; outline:none; }
  input:focus, textarea:focus { border-color:${C.accent}44; }
  textarea { resize:none; }

  .setlist-row { padding:10px 14px; border-bottom:1px solid ${C.border}; 
display:flex; align-items:center; gap:12px; }
  .setlist-row:last-child { border-bottom:none; }

  .seat-map { width:100%; height:164px; 
background:linear-gradient(180deg,#1a0f2e,#0f0f1a); border-radius:16px; 
position:relative; overflow:hidden; border:1px solid ${C.purple}33; }

  .stat-box   { background:#0d0d14; border:1px solid ${C.border}; 
border-radius:14px; padding:14px; text-align:center; flex:1; }
  .shows-tab  { padding:7px 16px; border-radius:100px; font-size:12px; 
font-weight:600; cursor:pointer; transition:all .2s; border:1px solid 
transparent; white-space:nowrap; }
  .shows-tab.active   { background:${C.accentDim}; color:${C.accent}; 
border-color:${C.accent}44; }
  .shows-tab.inactive { color:${C.muted}; }
  .merch-card { background:#0d0d14; border:1px solid ${C.border}; 
border-radius:14px; overflow:hidden; flex:1; cursor:pointer; 
transition:transform .15s; }
  .merch-card:active  { transform:scale(.97); }

  .tag        { display:inline-flex; align-items:center; gap:4px; 
padding:3px 8px; background:${C.border}; border-radius:6px; 
font-size:11px; color:${C.muted}; cursor:pointer; transition:all .15s; }
  .tag-friend { background:${C.accentDim}; color:${C.accent}; border:1px 
solid ${C.accent}33; }

  .concert-live-bar { background:linear-gradient(135deg,#1f0a2e,#2e0a1f); 
border:1px solid ${C.pink}44; border-radius:14px; padding:10px 14px; 
display:flex; align-items:center; gap:10px; }
  .live-dot { width:8px; height:8px; background:${C.pink}; 
border-radius:50%; animation:pulseDot 1s ease-in-out infinite; 
flex-shrink:0; }
  @keyframes pulseDot { 0%,100%{transform:scale(1);opacity:1} 
50%{transform:scale(1.5);opacity:.6} }

  .discover-tag { background:#0f1f1f; border:1px solid ${C.teal}33; 
border-radius:10px; padding:5px 10px; display:inline-flex; 
align-items:center; gap:5px; font-size:11px; color:${C.teal}; }
  .vinyl-post { background:linear-gradient(135deg,#1a1000,#0f0f00); 
border:1px solid ${C.yellow}22 !important; }
  .cd-post    { background:linear-gradient(135deg,#001a1a,#000f0f); 
border:1px solid ${C.teal}22 !important; }
  .adds-badge { background:#0d0d14; border:1px solid ${C.accent}33; 
border-radius:8px; padding:3px 8px; display:inline-flex; 
align-items:center; gap:4px; font-size:11px; color:${C.accent}; }

  .nudge-banner { background:linear-gradient(135deg,#1a1a2e,#16213e); 
border:1px solid ${C.purple}44; border-radius:16px; padding:14px; 
display:flex; align-items:center; gap:12px; position:relative; 
overflow:hidden; }
  .nudge-banner::before { content:''; position:absolute; top:-20px; 
right:-20px; width:80px; height:80px; background:${C.purple}22; 
border-radius:50%; }

  .no-camera-banner { background:linear-gradient(135deg,#1f0505,#2e0808); 
border:1px solid #ff4444; border-radius:14px; padding:12px 14px; 
display:flex; align-items:center; gap:10px; }

  .filter-tab { padding:5px 14px; border-radius:100px; font-size:12px; 
font-weight:600; cursor:pointer; transition:all .2s; border:1px solid 
transparent; white-space:nowrap; }
  .filter-tab.active   { background:${C.purpleDim}; color:${C.purple}; 
border-color:${C.purple}44; }
  .filter-tab.inactive { color:${C.muted}; background:#1a1a24; }

  .tag-picker-row  { display:flex; align-items:center; gap:10px; 
padding:9px 0; border-bottom:1px solid ${C.border}; cursor:pointer; }
  .tag-picker-row:last-child { border-bottom:none; }
  .tag-check    { width:20px; height:20px; border-radius:6px; border:2px 
solid ${C.border}; display:flex; align-items:center; 
justify-content:center; flex-shrink:0; transition:all .15s; }
  .tag-check.on { background:${C.accent}; border-color:${C.accent}; }

  .pinned-moment { background:linear-gradient(135deg,#12001a,#1a0010); 
border:1px solid ${C.pink}44; border-radius:20px; overflow:hidden; 
position:relative; }
  .pin-crown { position:absolute; top:10px; left:10px; 
background:rgba(0,0,0,.7); backdrop-filter:blur(8px); border-radius:100px; 
padding:4px 10px; display:flex; align-items:center; gap:5px; 
font-size:11px; font-weight:600; color:${C.yellow}; z-index:2; }

  .chart-tab { padding:5px 12px; border-radius:100px; font-size:11px; 
font-weight:600; cursor:pointer; transition:all .2s; border:1px solid 
transparent; white-space:nowrap; }
  .chart-tab.active   { background:${C.accentDim}; color:${C.accent}; 
border-color:${C.accent}44; }
  .chart-tab.inactive { color:${C.muted}; }
  .chart-bar-bg   { background:${C.border}; border-radius:4px; 
overflow:hidden; flex:1; height:6px; }
  .chart-bar-fill { height:100%; border-radius:4px; transition:width .6s 
ease-out; }

  .moments-thumb { width:96px; height:72px; border-radius:10px; 
object-fit:cover; flex-shrink:0; cursor:pointer; transition:transform 
.15s; }
  .moments-thumb:active { transform:scale(.95); }

  .loading-pulse { background:${C.border}; border-radius:8px; 
animation:loadPulse 1.4s ease-in-out infinite; }
  @keyframes loadPulse { 0%,100%{opacity:.4} 50%{opacity:.8} }
`;

// ─── Shared atoms 
────────────────────────────────────────────────────────────
const Waveform = ({ bars = 5, color = C.accent }) => (
  <div className="waveform">
    {Array.from({ length: bars }).map((_, i) => (
      <div key={i} className="wave-bar"
        style={{ width: 3, height: [10,16,12,18,8,14,10][i%7], 
animationDelay: `${i*.15}s`, background: color }}
      />
    ))}
  </div>
);

const Skeleton = ({ h = 16, w = "100%", mb = 0, radius = 8 }) => (
  <div className="loading-pulse" style={{ height: h, width: w, 
marginBottom: mb, borderRadius: radius }} />
);

// ─── Seat map visual 
─────────────────────────────────────────────────────────
const SeatMap = ({ seat = {}, venue = "" }) => (
  <div className="seat-map">
    <div style={{ position:"absolute", top:14, left:"50%", 
transform:"translateX(-50%)", background:C.purple+"44", border:`1px solid 
${C.purple}66`, borderRadius:8, padding:"4px 22px", fontSize:10, 
color:C.purple, letterSpacing:1 }}>STAGE</div>
    {[90,118,146].map((r,i) => (
      <div key={i} style={{ position:"absolute", width:r*2, height:r, 
border:`1px solid ${C.border}`, borderRadius:`${r}px ${r}px 0 0`, 
bottom:8, left:"50%", transform:"translateX(-50%)" }}/>
    ))}
    <div style={{ position:"absolute", bottom: seat.row === "General 
Admission" ? 28 : 46, left:"52%", transform:"translateX(-50%)" }}>
      <div style={{ width:11, height:11, background:C.accent, 
borderRadius:"50%", boxShadow:`0 0 14px ${C.accent}` }}/>
    </div>
    <div style={{ position:"absolute", bottom:10, right:12, 
textAlign:"right" }}>
      <div style={{ fontSize:10, color:C.muted }}>Your spot</div>
      <div style={{ fontSize:12, fontWeight:600, color:C.accent 
}}>{seat.section}</div>
      {seat.seat !== "—" && <div style={{ fontSize:10, color:C.soft 
}}>{seat.row} · {seat.seat}</div>}
    </div>
    <div style={{ position:"absolute", top:12, left:12, fontSize:10, 
color:C.muted }}>{venue?.length > 22 ? venue.slice(0,22)+"…" : 
venue}</div>
  </div>
);

// ─── Tag picker 
──────────────────────────────────────────────────────────────
const TagPicker = ({ tagged, setTagged, friends = [] }) => (
  <div>
    <div className="label" style={{ marginBottom:10 }}>Tag Friends</div>
    <div className="card" style={{ borderRadius:14, padding:"0 14px" }}>
      {friends.map(f => {
        const on = tagged.includes(f.id);
        return (
          <div key={f.id} className="tag-picker-row" onClick={() => 
setTagged(t => on ? t.filter(x=>x!==f.id) : [...t, f.id])}>
            <img src={f.avatar} className="avatar avatar-sm" 
alt={f.name}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600 }}>{f.name}</div>
              <div style={{ fontSize:11, color:C.muted 
}}>@{f.handle}</div>
            </div>
            <div className={`tag-check ${on?"on":""}`}>{on && <span 
style={{ fontSize:11, color:"#000", fontWeight:700 }}>✓</span>}</div>
          </div>
        );
      })}
    </div>
    {tagged.length > 0 && (
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:10 
}}>
        {tagged.map(id => {
          const f = friends.find(x=>x.id===id);
          return f ? (
            <span key={id} className="pill pill-green" style={{ 
fontSize:11 }}>
              @{f.handle}
              <span style={{ cursor:"pointer", marginLeft:2, opacity:.7 }} 
onClick={() => setTagged(t=>t.filter(x=>x!==id))}>✕</span>
            </span>
          ) : null;
        })}
      </div>
    )}
  </div>
);

// ─── Vibe Sync Card 
──────────────────────────────────────────────────────────
const VibeSyncCard = ({ vibeActive, setVibeActive, friends, showModal }) 
=> {
  const ConnectIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="5.5"  cy="12" r="3.5" 
stroke={vibeActive?C.accent:C.muted} strokeWidth="1.6"/>
      <circle cx="18.5" cy="12" r="3.5" 
stroke={vibeActive?C.accent:C.muted} strokeWidth="1.6"/>
      <path d="M9 12h6" stroke={vibeActive?C.accent:C.border} 
strokeWidth="1.6" strokeLinecap="round" strokeDasharray={vibeActive?"":"3 
2"}/>
      {vibeActive && <>
        <circle cx="5.5"  cy="12" r="6" stroke={C.accent} strokeWidth="1" 
strokeOpacity=".25"/>
        <circle cx="18.5" cy="12" r="6" stroke={C.accent} strokeWidth="1" 
strokeOpacity=".25"/>
      </>}
    </svg>
  );
  const handleStart = useCallback(async () => {
    try { await API.startVibeSync({ playlistName:"Road Trip Mix", 
currentSong:"From Eden" }); setVibeActive(true); }
    catch(e) { console.error(e); }
  }, [setVibeActive]);

  return (
    <div style={{ margin:"20px 16px 0", 
background:vibeActive?"linear-gradient(135deg,#0e1f14,#091408)":"linear-gradient(135deg,#111118,#0e0e16)", 
border:`1px solid ${vibeActive?C.accent+"44":C.border}`, borderRadius:20, 
padding:16, transition:"all .35s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, 
marginBottom:12 }}>
        <ConnectIcon/>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:15 }}>Vibe Sync</div>
          <div style={{ fontSize:12, color:C.muted }}>Listen together in 
real-time while apart</div>
        </div>
        {vibeActive && <span className="pill pill-green" style={{ 
marginLeft:"auto", fontSize:10 }}>● Live</span>}
      </div>
      {vibeActive ? (
        <>
          <div style={{ display:"flex", gap:8, marginBottom:10 }}>
            {(friends||[]).slice(0,2).map(f => (
              <div key={f.id} style={{ display:"flex", 
alignItems:"center", gap:8, flex:1, background:"#0d0d14", borderRadius:12, 
padding:"8px 10px" }}>
                <img src={f.avatar} className="avatar avatar-sm" 
alt={f.name}/>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:12, fontWeight:600, 
whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" 
}}>{f.name?.split(" ")[0]}</div>
                  <div style={{ fontSize:10, color:C.accent 
}}>synced</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background:"#0d0d14", borderRadius:12, 
padding:"9px 12px", marginBottom:10, display:"flex", alignItems:"center", 
gap:8 }}>
            <Waveform bars={3}/>
            <div style={{ flex:1, fontSize:12, fontWeight:600 }}>Road Trip 
Mix · From Eden</div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button className="btn btn-outline" style={{ flex:1, 
padding:"9px 0", fontSize:12 }} onClick={() => showModal("inviteSync")}>+ 
Invite</button>
            <button className="btn" style={{ flex:1, padding:"9px 0", 
fontSize:12, background:"#2e0808", color:"#ff6666", border:"1px solid 
#ff444433", borderRadius:100 }} onClick={() => setVibeActive(false)}>End 
Session</button>
          </div>
        </>
      ) : (
        <div style={{ display:"flex", gap:8 }}>
          <button className="btn btn-primary" style={{ flex:1, 
padding:"10px 0" }} onClick={handleStart}>Start Session</button>
          <button className="btn btn-outline" style={{ flex:1, 
padding:"10px 0", fontSize:12 }} onClick={() => 
showModal("inviteSync")}>Invite Friends</button>
        </div>
      )}
    </div>
  );
};

// ─── Friends Top Songs 
───────────────────────────────────────────────────────
const FriendsTopSongs = () => {
  const [period, setPeriod] = useState("week");
  const { data, loading } = useApi(() => API.getFriendsTopSongs(period), 
[period]);
  const songs    = data?.songs ?? [];
  const maxPlays = songs[0]?.plays ?? 1;
  const MEDAL    = ["🥇","🥈","🥉"];
  const COLOR    = { week:C.accent, month:C.purple, year:C.pink };

  return (
    <div style={{ padding:"20px 16px 0" }}>
      <div style={{ display:"flex", alignItems:"center", 
justifyContent:"space-between", marginBottom:12 }}>
        <span className="label">Friends' Top Songs</span>
        <div style={{ display:"flex", gap:4 }}>
          {[["week","Week"],["month","Month"],["year","Year"]].map(([v,l]) 
=> (
            <button key={v} className={`chart-tab 
${period===v?"active":"inactive"}`} onClick={() => 
setPeriod(v)}>{l}</button>
          ))}
        </div>
      </div>
      {loading
        ? [1,2,3].map(i => <Skeleton key={i} h={64} mb={10}/>)
        : songs.map((s,i) => (
          <div key={s.rank} style={{ display:"flex", alignItems:"center", 
gap:10, background:"#0d0d14", borderRadius:14, padding:"10px 12px", 
marginBottom:10 }}>
            <span style={{ fontSize:18, width:24, textAlign:"center", 
flexShrink:0 }}>{MEDAL[i]}</span>
            <img src={s.cover} style={{ width:40, height:40, 
borderRadius:8, objectFit:"cover", flexShrink:0 }} alt={s.song}/>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:600, 
whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" 
}}>{s.song}</div>
              <div style={{ fontSize:11, color:C.muted, marginBottom:5 
}}>{s.artist}</div>
              <div className="chart-bar-bg"><div 
className="chart-bar-fill" style={{ width:`${(s.plays/maxPlays)*100}%`, 
background:COLOR[period] }}/></div>
            </div>
            <div style={{ textAlign:"right", flexShrink:0 }}>
              <div style={{ fontSize:13, fontWeight:700, 
color:COLOR[period] }}>{s.plays}</div>
              <div style={{ fontSize:10, color:C.muted }}>plays</div>
              <div style={{ display:"flex", marginTop:3, 
justifyContent:"flex-end" }}>
                {(s.listeners||[]).slice(0,3).map((f,j) => (
                  <img key={j} src={f.avatar} className="avatar" style={{ 
width:16, height:16, marginLeft:j>0?-4:0, border:`1px solid ${C.card}` }} 
alt={f.name}/>
                ))}
              </div>
            </div>
          </div>
        ))
      }
    </div>
  );
};

// ─── Post Card 
───────────────────────────────────────────────────────────────
const PostCard = ({ post, onLike, showModal }) => {
  const [localAdds, setLocalAdds] = useState(post.adds);
  const handleAdd = useCallback(async e => {
    e.stopPropagation();
    try { await API.addPostSong(post.id); setLocalAdds(n=>n+1); 
showModal("addPlaylist", post); }
    catch(e) { console.error(e); }
  }, [post, showModal]);

  const isLive       = post.type === "concert-live";
  const isCollection = post.type === "collection";
  const isVinyl      = post.collectionType === "vinyl";

  let cls = "card";
  if (isCollection && isVinyl)  cls += " vinyl-post";
  if (isCollection && !isVinyl) cls += " cd-post";

  return (
    <div className={cls} style={{ borderRadius:20, border:isLive?`1px 
solid ${C.pink}44`:undefined }}>
      {/* Header */}
      <div style={{ padding:"13px 14px 10px", display:"flex", 
alignItems:"center", gap:10 }}>
        <div style={{ position:"relative" }}>
          <img src={post.user?.avatar} className="avatar avatar-sm" 
alt={post.user?.name}/>
          {post.user?.online && <div style={{ position:"absolute", 
bottom:0, right:0, width:9, height:9, background:C.accent, 
borderRadius:"50%", border:"2px solid #13131a" }}/>}
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:13, fontWeight:600 
}}>{post.user?.name}</div>
          <div className="time-ago">{post.timeLabel}</div>
        </div>
        {isLive       && <span className="pill pill-pink"><span 
className="live-dot"/>LIVE</span>}
        {!isLive && !isCollection && <span className="pill pill-green" 
style={{ fontSize:10 }}><Waveform bars={3}/> Recent</span>}
        {isCollection && <span className="pill" style={{ 
background:"#1a1500", color:C.yellow, border:`1px solid ${C.yellow}33`, 
fontSize:10 }}>{isVinyl?"💿 Vinyl":"💽 CD"}</span>}
      </div>

      {/* Concert live block */}
      {isLive && (
        <div style={{ margin:"0 14px 12px" }}>
          <div className="concert-live-bar" style={{ marginBottom:8 }}>
            <div style={{ flex:1 }}>
              {post.setlistKnown ? (
                <>
                  <div style={{ fontSize:11, color:C.pink, fontWeight:600, 
marginBottom:3, display:"flex", alignItems:"center", gap:5 }}><span 
className="live-dot"/><span>Reported by attendee</span></div>
                  <div style={{ fontFamily:"'Syne',sans-serif", 
fontWeight:700, fontSize:16, marginBottom:1 }}>{post.song}</div>
                  <div style={{ fontSize:12, color:C.soft 
}}>{post.artist}</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize:11, color:C.pink, fontWeight:600, 
marginBottom:3, display:"flex", alignItems:"center", gap:5 }}><span 
className="live-dot"/><span>At the show</span></div>
                  <div style={{ fontSize:12, color:C.muted, marginBottom:2 
}}>Spotify top song:</div>
                  <div style={{ fontFamily:"'Syne',sans-serif", 
fontWeight:700, fontSize:15 }}>{post.topSong}</div>
                  <div style={{ fontSize:12, color:C.soft 
}}>{post.artist}</div>
                </>
              )}
            </div>
            <img src={post.cover} style={{ width:50, height:50, 
borderRadius:10, objectFit:"cover" }} alt="cover"/>
          </div>
          <div style={{ fontSize:12, color:C.muted, display:"flex", 
alignItems:"center", gap:6 }}>
            <span>📍</span><span>{post.venue} · {post.city}</span>
          </div>
        </div>
      )}

      {/* Collection image */}
      {isCollection && (
        <div style={{ position:"relative", margin:"0 14px 12px" }}>
          <img src={post.collectionImg} alt="collection" style={{ 
width:"100%", height:200, objectFit:"cover", borderRadius:14 }}/>
          <div style={{ position:"absolute", bottom:10, left:10, 
background:"rgba(0,0,0,.75)", backdropFilter:"blur(8px)", borderRadius:10, 
padding:"8px 12px", display:"flex", alignItems:"center", gap:10 }}>
            <img src={post.cover} style={{ width:36, height:36, 
borderRadius:8, objectFit:"cover" }} alt="album"/>
            <div>
              <div style={{ fontSize:12, fontWeight:600 
}}>{post.song}</div>
              <div style={{ fontSize:11, color:C.soft 
}}>{post.artist}</div>
            </div>
          </div>
        </div>
      )}

      {/* Standard song block */}
      {!isLive && !isCollection && (
        <div style={{ margin:"0 14px 12px", background:"#0d0d14", 
borderRadius:14, padding:12, display:"flex", gap:12, alignItems:"center" 
}}>
          <img src={post.cover} className="album-art" style={{ width:54, 
height:54 }} alt="cover"/>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:15, whiteSpace:"nowrap", overflow:"hidden", 
textOverflow:"ellipsis" }}>{post.song}</div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:8 
}}>{post.artist}</div>
            <div className="progress-bar"><div className="progress-fill" 
style={{ width:"45%" }}/></div>
          </div>
        </div>
      )}

      {post.caption && <div style={{ padding:"0 14px 10px", fontSize:13, 
color:C.soft }}>{post.caption}</div>}

      {post.tags?.length > 0 && (
        <div style={{ padding:"0 14px 10px", display:"flex", gap:6, 
flexWrap:"wrap" }}>
          {post.tags.map(t => <span key={t.id??t} className="tag 
tag-friend">@{t.handle??t}</span>)}
        </div>
      )}

      {post.discover && (
        <div style={{ padding:"0 14px 10px" }}>
          <div className="discover-tag"><span>✨</span><span>You might 
like <strong>{post.discover.artist}</strong> · 
{post.discover.reason}</span></div>
        </div>
      )}

      {/* Actions */}
      <div style={{ padding:"10px 14px 14px", borderTop:`1px solid 
${C.border}`, display:"flex", gap:12, alignItems:"center" }}>
        <button className="like-btn" onClick={() => 
onLike(post.id)}>{post.userLiked?"❤️":"🤍"}</button>
        <span style={{ fontSize:12, color:C.muted, marginLeft:-6 
}}>{post.likes}</span>
        <button className="like-btn" onClick={() => showModal("comments", 
post)}>💬</button>
        <span style={{ fontSize:12, color:C.muted, marginLeft:-6 
}}>{post.comments}</span>
        <button className="like-btn" onClick={handleAdd}>➕</button>
        <div style={{ display:"flex", alignItems:"center", gap:4, 
marginLeft:-6 }}>
          <span style={{ fontSize:12, color:C.muted }}>{localAdds}</span>
          {localAdds > 0 && <span className="adds-badge">saves</span>}
        </div>
        <div style={{ flex:1 }}/>
        <button className="btn btn-outline" style={{ fontSize:11, 
padding:"5px 12px" }}>Share</button>
      </div>
    </div>
  );
};

// ─── Feed Screen 
─────────────────────────────────────────────────────────────
const FeedScreen = ({ showModal }) => {
  const { data, loading } = useApi(API.getFeed);
  const [posts, setPosts] = useState([]);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => { if (data?.posts) setPosts(data.posts); }, [data]);

  const toggleLike = useCallback(async id => {
    try {
      const res = await API.likePost(id);
      setPosts(p => p.map(x => x.id===id ? {...x, likes:res.likes, 
userLiked:res.userLiked} : x));
    } catch(e) { console.error(e); }
  }, []);

  return (
    <div className="screen slide-in">
      <div style={{ padding:"16px 16px 8px", display:"flex", 
alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, 
fontSize:26, letterSpacing:-.5 }}>Sonic<span style={{ color:C.accent 
}}>Sync</span></div>
        <div style={{ display:"flex", gap:10 }}>
          <button className="btn btn-ghost" style={{ fontSize:20, 
padding:4 }}>🔔</button>
          <img src="https://i.pravatar.cc/150?img=68" className="avatar 
avatar-sm" alt="me" style={{ cursor:"pointer" }}/>
        </div>
      </div>

      {/* Now playing bar */}
      <div style={{ margin:"0 16px 12px", 
background:"linear-gradient(135deg,#1a2a1a,#0d1f0d)", border:`1px solid 
${C.accent}33`, borderRadius:16, padding:"10px 14px", display:"flex", 
alignItems:"center", gap:12 }}>
        <img src="https://picsum.photos/seed/nowplay/200" 
className="album-art" style={{ width:40, height:40 }} alt="now"/>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:13, fontWeight:600 }}>From Eden</div>
          <div style={{ fontSize:11, color:C.muted }}>Hozier</div>
        </div>
        <Waveform bars={4}/>
        <span style={{ fontSize:18, cursor:"pointer" }}>⏸</span>
        <button className="btn btn-primary" style={{ fontSize:11, 
padding:"5px 12px" }} onClick={() => showModal("sharePost")}>Post</button>
      </div>

      {/* Nudge banner */}
      {!dismissed && (
        <div className="nudge-banner slide-in" style={{ margin:"0 16px 
14px" }}>
          <span style={{ fontSize:22 }}>👂</span>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:12, fontWeight:600, color:C.purple, 
marginBottom:2 }}>Friend Alert</div>
            <div style={{ fontSize:13, color:C.soft 
}}><strong>Maya</strong> & <strong>Jordan</strong> are also listening to 
Hozier right now</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:6, 
alignItems:"flex-end" }}>
            <button className="btn btn-primary" style={{ fontSize:11, 
padding:"5px 12px" }}>Vibe 🎵</button>
            <button className="btn btn-ghost" style={{ fontSize:11, 
padding:"2px 4px" }} onClick={() => setDismissed(true)}>✕</button>
          </div>
        </div>
      )}

      {/* Post type strip */}
      <div style={{ padding:"0 16px 12px", display:"flex", gap:8, 
overflowX:"auto" }}>
        {[["🎵 Song","sharePost"],["💿 Collection","shareCollection"],["🎤 
At a show","concertMode"]].map(([lbl,m]) => (
          <button key={lbl} className="btn" style={{ background:"#1e1e2e", 
color:C.soft, border:`1px solid ${C.border}`, borderRadius:100, 
padding:"6px 14px", fontSize:12, whiteSpace:"nowrap" }} onClick={() => 
showModal(m)}>{lbl}</button>
        ))}
      </div>

      <div style={{ padding:"0 16px", display:"flex", 
flexDirection:"column", gap:14 }}>
        {loading
          ? [1,2,3].map(i => <Skeleton key={i} h={200} mb={0} 
radius={20}/>)
          : posts.map(post => <PostCard key={post.id} post={post} 
onLike={toggleLike} showModal={showModal}/>)
        }
      </div>
      <div style={{ height:20 }}/>
    </div>
  );
};

// ─── Friends Screen 
──────────────────────────────────────────────────────────
const FriendsScreen = ({ showModal, vibeActive, setVibeActive }) => {
  const [plFilter, setPlFilter] = useState("all");
  const { data:fData, loading:fL } = useApi(API.getFriends);
  const { data:rData, loading:rL } = useApi(() => 
API.getPlaylistRequests(plFilter==="all"?undefined:plFilter), [plFilter]);
  const friends  = fData?.friends  ?? [];
  const requests = rData?.requests ?? [];

  return (
    <div className="screen slide-in">
      <div style={{ padding:"16px 16px 8px" }}>
        <div className="section-title" style={{ marginBottom:4 
}}>Friends</div>
        <div style={{ fontSize:13, color:C.muted }}>See what your crew is 
vibing to</div>
      </div>

      {/* Online now */}
      <div style={{ padding:"10px 16px 0" }}>
        <div style={{ display:"flex", alignItems:"center", 
justifyContent:"space-between", marginBottom:12 }}>
          <span className="label">Online now</span>
          <span style={{ fontSize:12, color:C.accent 
}}>{friends.filter(f=>f.online).length} listening</span>
        </div>
        {fL
          ? [1,2,3].map(i => <Skeleton key={i} h={68} mb={10}/>)
          : friends.filter(f=>f.online).map(f => (
            <div key={f.id} className="card card-press" style={{ 
borderRadius:16, padding:"12px 14px", display:"flex", alignItems:"center", 
gap:12, marginBottom:10 }}>
              <div style={{ position:"relative" }}>
                <img src={f.avatar} className="avatar avatar-md" 
alt={f.name}/>
                <div style={{ position:"absolute", bottom:1, right:1, 
width:10, height:10, background:C.accent, borderRadius:"50%", border:"2px 
solid #13131a" }}/>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:14, fontWeight:600 
}}>{f.name}</div>
                <div style={{ fontSize:12, color:C.muted, display:"flex", 
alignItems:"center", gap:6 }}>
                  <Waveform bars={3}/>
                  <span style={{ whiteSpace:"nowrap", overflow:"hidden", 
textOverflow:"ellipsis" }}>{f.song} · {f.listening}</span>
                </div>
              </div>
              <button className="btn btn-outline" style={{ fontSize:11, 
padding:"5px 12px" }} onClick={() => showModal("nudge",f)}>👋 
Nudge</button>
            </div>
          ))
        }
      </div>

      {/* Playlist requests */}
      <div style={{ padding:"20px 16px 0" }}>
        <div style={{ display:"flex", alignItems:"center", 
justifyContent:"space-between", marginBottom:12 }}>
          <span className="label">Playlist Requests</span>
          <button className="btn btn-primary" style={{ fontSize:11, 
padding:"5px 12px" }} onClick={() => showModal("newPlaylistReq")}>+ 
New</button>
        </div>
        <div style={{ display:"flex", gap:6, marginBottom:14 }}>
          {[["all","🎵 All"],["friends","👥 Friends"],["community","🌎 
Community"]].map(([v,l]) => (
            <button key={v} className={`filter-tab 
${plFilter===v?"active":"inactive"}`} onClick={() => 
setPlFilter(v)}>{l}</button>
          ))}
        </div>
        {rL
          ? [1,2].map(i => <Skeleton key={i} h={80} mb={10}/>)
          : requests.map(r => (
            <div key={r.id} className="card card-press" style={{ 
borderRadius:16, padding:"12px 14px", marginBottom:10 }}>
              <div style={{ display:"flex", gap:10, 
alignItems:"flex-start", marginBottom:8 }}>
                <img src={r.user?.avatar} className="avatar avatar-sm" 
alt={r.user?.name}/>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600, 
marginBottom:2 }}>{r.user?.name} <span style={{ color:C.muted, 
fontWeight:400 }}>is asking for</span></div>
                  <div style={{ fontSize:14, fontStyle:"italic" 
}}>"{r.prompt}"</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <span className={`pill 
${r.scope==="community"?"pill-purple":"pill-green"}`}>{r.scope==="community"?"🌎 
Community":"👥 Friends"}</span>
                <span style={{ fontSize:12, color:C.muted }}>{r.responses} 
responses</span>
                <div style={{ flex:1 }}/>
                <button className="btn btn-outline" style={{ fontSize:11, 
padding:"5px 12px" }}>Make playlist</button>
              </div>
            </div>
          ))
        }
      </div>

      <FriendsTopSongs/>
      <VibeSyncCard vibeActive={vibeActive} setVibeActive={setVibeActive} 
friends={friends} showModal={showModal}/>
      <div style={{ height:24 }}/>
    </div>
  );
};

// ─── Moments Screen 
──────────────────────────────────────────────────────────
const MomentsScreen = ({ showModal }) => {
  const { data:mData, loading:mL } = useApi(API.getMoments);
  const { data:pinData }           = useApi(API.getPinnedMoment);
  const [likes, setLikes]          = useState({});
  const [pinnedLiked, setPinnedLiked] = useState(false);
  const [showPinned, setShowPinned]   = useState(true);
  const posts  = mData?.posts ?? [];
  const pinned = pinData;

  const handleLike = async id => {
    try { await API.likeMoment(id); setLikes(l => ({...l,[id]:true})); }
    catch(e) { console.error(e); }
  };

  return (
    <div className="screen slide-in">
      <div style={{ padding:"16px 16px 8px", display:"flex", 
alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <div className="section-title">Moments</div>
          <div style={{ fontSize:13, color:C.muted }}>15-sec clips & 
photos from shows</div>
        </div>
        <button className="btn btn-primary" style={{ fontSize:12 }} 
onClick={() => showModal("uploadMoment")}>+ Post</button>
      </div>

      {/* Pinned moment */}
      {showPinned && pinned && (
        <div style={{ padding:"4px 16px 0" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, 
marginBottom:8 }}>
            <span style={{ fontSize:13, color:C.yellow, fontWeight:600 
}}>📌 Your Pinned Moment</span>
            <div style={{ flex:1 }}/>
            <button className="btn btn-ghost" style={{ fontSize:11, 
padding:"3px 8px" }} onClick={() => 
showModal("pinMoment")}>Change</button>
            <button className="btn btn-ghost" style={{ fontSize:11, 
padding:"3px 8px", color:"#ff4444" }} onClick={() => 
setShowPinned(false)}>Unpin</button>
          </div>
          <div className="pinned-moment">
            <div className="pin-crown">📌 Pinned</div>
            <div style={{ position:"relative" }}>
              <img src={pinned.img} alt="pinned" style={{ width:"100%", 
height:220, objectFit:"cover" }}/>
              <div style={{ position:"absolute", inset:0, 
background:"linear-gradient(to bottom,transparent 50%,rgba(0,0,0,.8))" 
}}/>
              <div style={{ position:"absolute", bottom:12, left:14, 
right:14 }}>
                <div style={{ fontFamily:"'Syne',sans-serif", 
fontWeight:700, fontSize:16, marginBottom:2 }}>{pinned.event}</div>
                <div style={{ display:"flex", alignItems:"center", gap:8 
}}>
                  <Waveform bars={3} color={C.pink}/>
                  <div style={{ fontSize:12, color:C.soft 
}}>{pinned.song}</div>
                </div>
              </div>
              <div style={{ position:"absolute", bottom:0, left:0, 
right:0, height:3, background:"rgba(255,255,255,.15)" }}>
                <div style={{ width:"100%", height:"100%", 
background:C.pink, borderRadius:2 }}/>
              </div>
            </div>
            <div style={{ padding:"10px 14px 12px", display:"flex", gap:6, 
flexWrap:"wrap", alignItems:"center" }}>
              {(pinned.tags||[]).map(t => <span key={t.id??t} 
className="tag tag-friend">@{t.handle??t}</span>)}
              <div style={{ flex:1 }}/>
              <button className="like-btn" onClick={() => 
setPinnedLiked(l=>!l)}>{pinnedLiked?"❤️":"🤍"}</button>
              <span style={{ fontSize:12, color:C.muted 
}}>{pinned.likes+(pinnedLiked?1:0)}</span>
              <button className="like-btn" onClick={() => 
showModal("comments",pinned)}>💬</button>
              <span style={{ fontSize:12, color:C.muted 
}}>{pinned.comments}</span>
            </div>
          </div>
        </div>
      )}

      {/* Posts */}
      <div style={{ padding:"16px 16px 0", display:"flex", 
flexDirection:"column", gap:16 }}>
        {mL
          ? [1,2].map(i => <Skeleton key={i} h={360} radius={20}/>)
          : posts.map(post => (
            <div key={post.id} className="card" style={{ borderRadius:20 
}}>
              <div style={{ padding:"12px 14px 10px", display:"flex", 
alignItems:"center", gap:10 }}>
                <img src={post.user?.avatar} className="avatar avatar-sm" 
alt={post.user?.name}/>
                <div>
                  <div style={{ fontSize:13, fontWeight:600 
}}>{post.user?.name}</div>
                  <div style={{ fontSize:11, color:C.muted }}>{post.event} 
· {post.time}</div>
                </div>
                <div style={{ flex:1 }}/>
                <span className="pill pill-teal" style={{ fontSize:10 
}}>15s clip</span>
                <button className="btn btn-ghost" style={{ fontSize:16, 
padding:"2px 4px" }} onClick={() => 
showModal("pinMoment",post)}>📌</button>
              </div>
              <div style={{ position:"relative" }}>
                <img src={post.img} alt="event" style={{ width:"100%", 
height:220, objectFit:"cover" }}/>
                <div style={{ position:"absolute", inset:0, 
background:"linear-gradient(to bottom,transparent 70%,rgba(0,0,0,.4))" 
}}/>
                <div style={{ position:"absolute", bottom:0, left:0, 
right:0, height:3, background:"rgba(255,255,255,.15)" }}>
                  <div style={{ width:"60%", height:"100%", 
background:C.teal, borderRadius:2 }}/>
                </div>
                <div style={{ position:"absolute", bottom:14, left:10, 
background:"rgba(0,0,0,.75)", backdropFilter:"blur(10px)", 
borderRadius:10, padding:"6px 12px", display:"flex", alignItems:"center", 
gap:8 }}>
                  <Waveform bars={3} color={C.teal}/>
                  <div>
                    <div style={{ fontSize:11, fontWeight:600 
}}>{post.song}</div>
                    <div style={{ fontSize:10, color:C.muted }}>playing in 
video</div>
                  </div>
                </div>
              </div>
              <div style={{ padding:"10px 14px 4px", display:"flex", 
gap:6, flexWrap:"wrap" }}>
                {(post.tags||[]).map(t => <span key={t.id??t} 
className="tag tag-friend">@{t.handle??t}</span>)}
                <button className="tag" onClick={() => 
showModal("tagFriend",post)}>+ Tag</button>
              </div>
              <div style={{ padding:"8px 14px 14px", display:"flex", 
gap:16, alignItems:"center" }}>
                <button className="like-btn" onClick={() => 
handleLike(post.id)}>{likes[post.id]?"❤️":"🤍"}</button>
                <span style={{ fontSize:12, color:C.muted, marginLeft:-8 
}}>{post.likes+(likes[post.id]?1:0)}</span>
                <button className="like-btn" onClick={() => 
showModal("comments",post)}>💬</button>
                <span style={{ fontSize:12, color:C.muted, marginLeft:-8 
}}>{post.comments}</span>
                <div style={{ flex:1 }}/>
                <button className="btn btn-outline" style={{ fontSize:11, 
padding:"5px 12px" }}>Share</button>
              </div>
            </div>
          ))
        }
      </div>
      <div style={{ height:20 }}/>
    </div>
  );
};

// ─── Shows Screen 
────────────────────────────────────────────────────────────
const ShowsScreen = ({ showModal }) => {
  const [tab, setTab]       = useState("upcoming");
  const [status, setStatus] = useState({});
  const { data:uData, loading:uL } = useApi(API.getUpcomingShows);
  const { data:hData, loading:hL } = useApi(API.getShowHistory);
  const { data:aData, loading:aL } = useApi(API.getArtists);

  const upcoming = uData?.shows   ?? [];
  const history  = hData?.history ?? [];
  const artists  = aData?.artists ?? [];
  const topArtist = [...artists].sort((a,b)=>b.timesSeen-a.timesSeen)[0];

  const handleRsvp = async (showId, s) => {
    const next = status[showId]===s ? null : s;
    setStatus(p => ({...p,[showId]:next}));
    try { await API.rsvpShow(showId, next); }
    catch(e) { console.error(e); }
  };

  return (
    <div className="screen slide-in">
      <div style={{ padding:"16px 16px 8px" }}>
        <div className="section-title" style={{ marginBottom:4 
}}>Shows</div>
        <div style={{ fontSize:13, color:C.muted }}>Upcoming, history & 
artist pages</div>
      </div>

      {/* Stats */}
      <div style={{ margin:"0 16px 16px", display:"flex", gap:8 }}>
        <div className="stat-box"><div style={{ 
fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:24, 
color:C.accent }}>{history.length}</div><div style={{ fontSize:11, 
color:C.muted }}>Shows</div></div>
        <div className="stat-box"><div style={{ 
fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:24, 
color:C.purple }}>{artists.length}</div><div style={{ fontSize:11, 
color:C.muted }}>Artists</div></div>
        <div className="stat-box" style={{ flex:1.6 }}>
          {topArtist
            ? <><div style={{ fontFamily:"'Syne',sans-serif", 
fontWeight:700, fontSize:13, color:C.yellow, overflow:"hidden", 
textOverflow:"ellipsis", whiteSpace:"nowrap", marginBottom:2 
}}>{topArtist.artist}</div><div style={{ fontSize:11, color:C.muted }}>Top 
· {topArtist.timesSeen}× seen</div></>
            : <Skeleton h={14} w="70%"/>
          }
        </div>
      </div>

      {/* Tab strip */}
      <div style={{ display:"flex", gap:6, padding:"0 16px 14px", 
overflowX:"auto" }}>
        {[["upcoming","🎟 Upcoming"],["history","📅 
History"],["artists","⭐ Artists"]].map(([id,lbl]) => (
          <button key={id} className={`shows-tab 
${tab===id?"active":"inactive"}`} onClick={() => 
setTab(id)}>{lbl}</button>
        ))}
      </div>

      {/* Upcoming */}
      {tab==="upcoming" && (
        <div style={{ padding:"0 16px", display:"flex", 
flexDirection:"column", gap:16 }}>
          {uL
            ? [1,2].map(i => <Skeleton key={i} h={240} radius={20}/>)
            : upcoming.map(c => (
              <div key={c.id} className="card-press" style={{ 
background:"linear-gradient(135deg,#0f0f1a,#1a0f2e)", border:`1px solid 
${C.pink}33`, borderRadius:20, overflow:"hidden" }} onClick={() => 
showModal("upcomingDetail",c)}>
                <div style={{ position:"relative" }}>
                  <img src={c.img} alt={c.artist} style={{ width:"100%", 
height:148, objectFit:"cover" }}/>
                  <div style={{ position:"absolute", inset:0, 
background:"linear-gradient(to bottom,transparent 40%,#0a0a1a)" }}/>
                  <div style={{ position:"absolute", bottom:12, left:14 
}}>
                    <div style={{ fontFamily:"'Syne',sans-serif", 
fontWeight:800, fontSize:20 }}>{c.artist}</div>
                    <div style={{ fontSize:12, color:C.soft }}>{c.venue} · 
{c.city}</div>
                  </div>
                  <div style={{ position:"absolute", top:10, right:10, 
background:"rgba(0,0,0,.65)", backdropFilter:"blur(8px)", padding:"4px 
10px", borderRadius:100, fontSize:12, fontWeight:600 }}>{c.date}</div>
                  {c.noCamera && <div style={{ position:"absolute", 
top:10, left:10, background:"rgba(180,0,0,.85)", 
backdropFilter:"blur(8px)", padding:"4px 10px", borderRadius:100, 
fontSize:11, fontWeight:600 }}>📵 No Photo/Video</div>}
                </div>
                <div style={{ padding:"12px 14px 14px" }}>
                  <div style={{ display:"flex", alignItems:"center", 
gap:8, marginBottom:10 }}>
                    <span style={{ fontSize:13, fontWeight:700, 
color:C.yellow }}>{c.price}</span>
                    {c.going?.length > 0 && (
                      <div style={{ display:"flex", alignItems:"center", 
gap:4, marginLeft:"auto" }}>
                        {(c.going||[]).slice(0,3).map((f,i) => <img 
key={i} src={f.avatar??f} className="avatar" style={{ width:22, height:22, 
marginLeft:i>0?-8:0, border:"2px solid #0a0a1a" }} alt=""/>)}
                        <span style={{ fontSize:11, color:C.muted, 
marginLeft:4 }}>{c.going.length} going</span>
                      </div>
                    )}
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <button className="btn" style={{ flex:1, 
borderRadius:10, padding:9, fontSize:12, fontWeight:600, 
background:status[c.id]==="going"?C.accent:C.accentDim, 
color:status[c.id]==="going"?"#000":C.accent, border:`1px solid 
${C.accent}44` }} 
onClick={e=>{e.stopPropagation();handleRsvp(c.id,"going");}}>🎟 I'm 
Going</button>
                    <button className="btn btn-outline" style={{ flex:1, 
borderRadius:10, padding:9, fontSize:12 }} 
onClick={e=>{e.stopPropagation();handleRsvp(c.id,"interested");}}>⭐ 
Interested</button>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      )}

      {/* History */}
      {tab==="history" && (
        <div style={{ padding:"0 16px", display:"flex", 
flexDirection:"column", gap:14 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, 
padding:"0 2px 4px" }}>
            <span style={{ fontSize:13, color:C.muted }}>Manually 
logged</span>
            <span className="pill pill-green" style={{ fontSize:10 }}>✓ 
Your shows</span>
          </div>
          {hL
            ? [1,2,3].map(i => <Skeleton key={i} h={170} mb={14} 
radius={20}/>)
            : history.map(show => (
              <div key={show.id} className="card card-press" style={{ 
borderRadius:20 }} onClick={() => showModal("showDetail",show)}>
                <div style={{ position:"relative" }}>
                  <img src={show.img} alt={show.artist} style={{ 
width:"100%", height:128, objectFit:"cover" }}/>
                  <div style={{ position:"absolute", inset:0, 
background:"linear-gradient(to bottom,transparent 30%,#13131a)" }}/>
                  <div style={{ position:"absolute", bottom:10, left:14 
}}>
                    <div style={{ fontFamily:"'Syne',sans-serif", 
fontWeight:800, fontSize:18 }}>{show.artist}</div>
                    <div style={{ fontSize:12, color:C.soft 
}}>{show.venue}</div>
                  </div>
                  <div style={{ position:"absolute", top:10, left:14 
}}><span className="pill" style={{ background:"rgba(0,0,0,.65)", 
color:C.soft, fontSize:10 }}>📅 {show.date}</span></div>
                  <div style={{ position:"absolute", top:10, right:10, 
display:"flex", gap:6 }}>
                    <span className="pill 
pill-yellow">×{show.timesSeen}</span>
                    {show.noCamera && <span className="pill" style={{ 
background:"rgba(180,0,0,.8)", color:"#fff", fontSize:10 }}>📵</span>}
                  </div>
                </div>
                <div style={{ padding:"12px 14px", display:"flex", gap:10, 
alignItems:"center" }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12, color:C.muted, 
marginBottom:3 }}>📍 {show.seat?.section}</div>
                    <div style={{ fontSize:12, color:C.muted }}>🎵 
{show.setlist?.length ?? 0} songs logged</div>
                  </div>
                  <div style={{ display:"flex", gap:6 }}>
                    <span className="pill pill-green"  style={{ 
fontSize:10 }}>Setlist</span>
                    <span className="pill pill-orange" style={{ 
fontSize:10 }}>Merch</span>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      )}

      {/* Artists */}
      {tab==="artists" && (
        <div style={{ padding:"0 16px", display:"flex", 
flexDirection:"column", gap:12 }}>
          {aL
            ? [1,2,3].map(i => <Skeleton key={i} h={88} radius={16}/>)
            : artists.map(a => (
              <div key={a.artist} className="card card-press" style={{ 
borderRadius:16, padding:"12px 14px", display:"flex", gap:14, 
alignItems:"center" }} onClick={() => showModal("artistPage",a)}>
                <img src={a.artistImg} style={{ width:62, height:62, 
borderRadius:14, objectFit:"cover", flexShrink:0 }} alt={a.artist}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", 
fontWeight:700, fontSize:16, marginBottom:2 }}>{a.artist}</div>
                  <div style={{ fontSize:12, color:C.muted, marginBottom:6 
}}>Seen {a.timesSeen}× · {a.lastDate?.split(",")[0]}</div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    <span className="pill pill-green"  style={{ 
fontSize:10 }}>🎵 Spotify</span>
                    <span className="pill pill-orange" style={{ 
fontSize:10 }}>👕 Merch</span>
                    <span className="pill pill-teal"   style={{ 
fontSize:10 }}>📸 Moments</span>
                    {a.noCamera && <span className="pill" style={{ 
background:"rgba(180,0,0,.2)", color:"#ff6666", border:"1px solid 
#ff444433", fontSize:10 }}>📵 No Cam</span>}
                  </div>
                </div>
                <span style={{ color:C.muted, fontSize:18 }}>›</span>
              </div>
            ))
          }
        </div>
      )}
      <div style={{ height:20 }}/>
    </div>
  );
};

// ─── Modal shell helper 
──────────────────────────────────────────────────────
const ModalShell = ({ closeModal, children }) => (
  <div className="modal-overlay" onClick={closeModal}>
    <div className="modal" onClick={e=>e.stopPropagation()}>
      <div style={{ width:36, height:4, background:C.border, 
borderRadius:100, margin:"0 auto 20px" }}/>
      {children}
    </div>
  </div>
);

// ─── Modal: Share Post 
───────────────────────────────────────────────────────
const ModalSharePost = ({ closeModal }) => {
  const [query, setQuery]       = useState("");
  const [selected, setSelected] = useState(null);
  const [caption, setCaption]   = useState("");
  const [results, setResults]   = useState([]);
  const [searching, setSearching] = useState(false);

  // Debounced Spotify search
  useEffect(() => {
    const t = setTimeout(async () => {
      setSearching(true);
      try {
        const data = await API.searchSongs(query || "popular");
        setResults(data.tracks ?? []);
      } catch { /* no token in demo — shows empty gracefully */ }
      finally { setSearching(false); }
    }, 350);
    return () => clearTimeout(t);
  }, [query]);

  const chosen = selected ?? results[0] ?? null;

  return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:4 }}>🎵 Share a Song</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:14 }}>Search 
any song via Spotify</div>

      {/* Search input */}
      <div style={{ position:"relative", marginBottom:12 }}>
        <input placeholder="Search songs or artists…" value={query} 
onChange={e=>setQuery(e.target.value)} style={{ paddingLeft:38 }}/>
        <span style={{ position:"absolute", left:13, top:"50%", 
transform:"translateY(-50%)", fontSize:15 }}>🔍</span>
        {query && <button onClick={()=>setQuery("")} style={{ 
position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", 
background:"none", border:"none", color:C.muted, cursor:"pointer", 
fontSize:16 }}>✕</button>}
      </div>

      {/* Results */}
      <div className="card" style={{ borderRadius:14, marginBottom:14, 
maxHeight:200, overflowY:"auto" }}>
        {searching
          ? [1,2,3].map(i => <Skeleton key={i} h={52} mb={1}/>)
          : results.length === 0
            ? <div style={{ padding:16, textAlign:"center", fontSize:13, 
color:C.muted }}>No results — connect Spotify to search</div>
            : results.map((s,i) => {
                const on = chosen?.id === s.id;
                return (
                  <div key={i} onClick={()=>setSelected(s)} style={{ 
padding:"10px 14px", borderBottom:i<results.length-1?`1px solid 
${C.border}`:"none", display:"flex", alignItems:"center", gap:10, 
cursor:"pointer", background:on?C.accentDim:"transparent", 
transition:"background .15s" }}>
                    <img src={s.cover} style={{ width:38, height:38, 
borderRadius:8, objectFit:"cover", flexShrink:0 }} alt={s.song}/>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:13, fontWeight:on?700:500, 
color:on?C.accent:C.text, whiteSpace:"nowrap", overflow:"hidden", 
textOverflow:"ellipsis" }}>{s.song}</div>
                      <div style={{ fontSize:11, color:C.muted 
}}>{s.artist}</div>
                    </div>
                    {on && <span style={{ color:C.accent, fontSize:16 
}}>✓</span>}
                  </div>
                );
              })
        }
      </div>

      {/* Preview */}
      {chosen && (
        <div style={{ background:"#0d0d14", borderRadius:14, padding:12, 
display:"flex", gap:12, alignItems:"center", marginBottom:12, border:`1px 
solid ${C.accent}33` }}>
          <img src={chosen.cover} className="album-art" style={{ width:46, 
height:46 }} alt="chosen"/>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:13, fontWeight:700, 
whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" 
}}>{chosen.song}</div>
            <div style={{ fontSize:11, color:C.muted 
}}>{chosen.artist}</div>
          </div>
          <div className="progress-bar" style={{ width:60 }}><div 
className="progress-fill" style={{ width:"45%" }}/></div>
        </div>
      )}

      <textarea placeholder="Say something about this song…" rows={2} 
value={caption} onChange={e=>setCaption(e.target.value)} style={{ 
marginBottom:14 }}/>
      <button className="btn btn-primary" style={{ width:"100%", 
padding:12 }}>Post to Feed</button>
    </ModalShell>
  );
};

// ─── Modal: Share Collection 
─────────────────────────────────────────────────
const ModalShareCollection = ({ closeModal }) => {
  const [collType, setCollType] = useState("vinyl");
  return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:4 }}>💿 Share Collection</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:14 }}>Show 
off your physical music</div>
      <div style={{ display:"flex", gap:8, marginBottom:16 }}>
        {[["vinyl","💿 Vinyl"],["cd","💽 CD"]].map(([v,l]) => (
          <button key={v} className="btn" style={{ flex:1, padding:"9px 
0", fontSize:13, fontWeight:600, 
background:collType===v?C.accentDim:"#1e1e2e", 
color:collType===v?C.accent:C.muted, border:`1px solid 
${collType===v?C.accent+"44":C.border}`, borderRadius:12 }} 
onClick={()=>setCollType(v)}>{l}</button>
        ))}
      </div>
      <div style={{ background:"#0d0d14", border:`2px dashed ${C.border}`, 
borderRadius:16, padding:"28px", textAlign:"center", marginBottom:14, 
cursor:"pointer" }}>
        <div style={{ fontSize:36, marginBottom:8 
}}>{collType==="vinyl"?"💿":"💽"}</div>
        <div style={{ fontSize:14, color:C.muted }}>Tap to take or upload 
a photo</div>
      </div>
      <input placeholder="Album name & artist…" style={{ marginBottom:10 
}}/>
      <textarea placeholder="What does this record mean to you?" rows={2} 
style={{ marginBottom:14 }}/>
      <div style={{ display:"flex", alignItems:"center", gap:10, 
background:"#0d0d14", borderRadius:12, padding:"10px 14px", 
marginBottom:14 }}>
        <Waveform bars={3}/>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:11, color:C.accent, fontWeight:600 
}}>Linked via Spotify</div>
          <div style={{ fontSize:12 }}>From Eden · Hozier</div>
        </div>
        <button className="btn btn-ghost" style={{ fontSize:11 
}}>Change</button>
      </div>
      <button className="btn btn-primary" style={{ width:"100%", 
padding:12 }}>Post Collection</button>
    </ModalShell>
  );
};

// ─── Modal: Concert Mode 
─────────────────────────────────────────────────────
const ModalConcertMode = ({ closeModal, friends }) => {
  const [innerTab, setInnerTab] = useState("checkin");
  const [tagged, setTagged]     = useState([]);
  const [artist, setArtist]     = useState("Hozier");
  const ARTISTS = ["Hozier","Billie Eilish","Tame Impala","FKA 
twigs","Other"];
  const INNER   = [["checkin","📍 I'm Here"],["setlist","📋 
Setlist"],["golive","📡 Go Live"]];

  return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:4 }}>🎤 At a Show</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:14 }}>Let 
your friends follow along</div>

      {/* Inner tabs */}
      <div style={{ display:"flex", gap:4, marginBottom:18, 
background:"#0d0d14", borderRadius:12, padding:4 }}>
        {INNER.map(([id,lbl]) => (
          <button key={id} onClick={()=>setInnerTab(id)} style={{ flex:1, 
padding:"8px 0", borderRadius:9, fontSize:12, fontWeight:600, 
border:"none", cursor:"pointer", transition:"all .2s", 
background:innerTab===id?"#1e1e2e":"transparent", 
color:innerTab===id?C.text:C.muted }}>{lbl}</button>
        ))}
      </div>

      {innerTab==="checkin" && (
        <>
          <div style={{ marginBottom:14 }}>
            <div className="label" style={{ marginBottom:8 }}>Which 
artist?</div>
            <div style={{ display:"flex", gap:8, overflowX:"auto", 
paddingBottom:4 }}>
              {ARTISTS.map(a => (
                <button key={a} className="btn" style={{ 
background:artist===a?C.accentDim:"#1e1e2e", 
color:artist===a?C.accent:C.soft, border:`1px solid 
${artist===a?C.accent+"44":C.border}`, borderRadius:100, padding:"6px 
14px", fontSize:12, whiteSpace:"nowrap" }} 
onClick={()=>setArtist(a)}>{a}</button>
              ))}
            </div>
          </div>
          <div style={{ 
background:"linear-gradient(135deg,#1f0a2e,#2e0a1f)", border:`1px solid 
${C.pink}44`, borderRadius:16, padding:14, marginBottom:14, 
display:"flex", alignItems:"center", gap:12 }}>
            <div className="live-dot"/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:11, color:C.pink, fontWeight:600, 
marginBottom:2 }}>AT THE SHOW</div>
              <div style={{ fontFamily:"'Syne',sans-serif", 
fontWeight:700, fontSize:18 }}>{artist}</div>
              <div style={{ fontSize:12, color:C.muted }}>Your friends 
will see you're live</div>
            </div>
          </div>
          <div style={{ marginBottom:14 }}><TagPicker tagged={tagged} 
setTagged={setTagged} friends={friends}/></div>
          <textarea placeholder="Share the vibe…" rows={2} style={{ 
marginBottom:14 }}/>
          <button className="btn btn-primary" style={{ width:"100%", 
padding:12 }}>📍 Post Check-In</button>
        </>
      )}

      {innerTab==="setlist" && (
        <>
          <div style={{ background:"#0d0d14", borderRadius:14, 
padding:"10px 14px", marginBottom:14, display:"flex", alignItems:"center", 
justifyContent:"space-between" }}>
            <span style={{ fontSize:13, fontWeight:600 }}>{artist}</span>
            <span style={{ fontSize:12, color:C.muted }}>Entered 
manually</span>
          </div>
          <div style={{ background:"#0d0d14", border:`1px dashed 
${C.border}`, borderRadius:14, padding:20, textAlign:"center", 
marginBottom:14 }}>
            <div style={{ fontSize:22, marginBottom:8 }}>🎵</div>
            <div style={{ fontSize:14, fontWeight:600, marginBottom:4 
}}>Log songs as they play</div>
            <div style={{ fontSize:12, color:C.muted }}>Tap + after each 
song to add it to your setlist</div>
          </div>
          <button className="btn btn-outline" style={{ width:"100%", 
padding:11, marginBottom:10 }}>+ Add current song from Spotify</button>
          <button className="btn btn-outline" style={{ width:"100%", 
padding:11 }}>Share Setlist Progress</button>
        </>
      )}

      {innerTab==="golive" && (
        <>
          <div style={{ 
background:"linear-gradient(135deg,#1f0a2e,#2e0a1f)", border:`1px solid 
${C.pink}44`, borderRadius:16, padding:16, marginBottom:14 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, 
marginBottom:8 }}><div className="live-dot"/><div style={{ fontSize:13, 
color:C.pink, fontWeight:700 }}>LIVE ON FEED</div></div>
            <div style={{ fontSize:14, fontWeight:600, marginBottom:2 
}}>Artist: <span style={{ color:C.text }}>{artist}</span></div>
            <div style={{ fontSize:12, color:C.muted }}>Friends will see 
your live check-in card</div>
          </div>
          <div style={{ background:"#0d0d14", borderRadius:14, padding:14, 
marginBottom:14 }}>
            <div style={{ fontSize:12, fontWeight:600, marginBottom:6, 
color:C.soft }}>What your friends will see:</div>
            <div style={{ fontSize:13, color:C.muted }}>A live card in 
their feed with the artist, venue, and any songs you've logged. Updates as 
you add songs.</div>
          </div>
          <div style={{ marginBottom:14 }}><TagPicker tagged={tagged} 
setTagged={setTagged} friends={friends}/></div>
          <button className="btn btn-primary" style={{ width:"100%", 
padding:12, fontSize:14 }}>📡 Go Live on Feed</button>
        </>
      )}
    </ModalShell>
  );
};

// ─── Modal: Upload Moment 
────────────────────────────────────────────────────
const ModalUploadMoment = ({ closeModal, friends }) => {
  const [selectedShow, setSelectedShow] = useState(null);
  const [tagged, setTagged]             = useState([]);
  const { data:hData } = useApi(API.getShowHistory);
  const shows    = hData?.history ?? [];
  const noCamShow = selectedShow && 
shows.find(s=>s.artist===selectedShow)?.noCamera;

  return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:4 }}>Share a Moment</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:16 }}>Photos 
or 15-second video clips only</div>

      <div className="label" style={{ marginBottom:8 }}>Which show?</div>
      <div style={{ display:"flex", gap:8, marginBottom:14, 
overflowX:"auto", paddingBottom:4 }}>
        {[...shows.map(s=>s.artist),"Other"].map(a => (
          <button key={a} className="btn" style={{ 
background:selectedShow===a?C.accentDim:"#1e1e2e", 
color:selectedShow===a?C.accent:C.soft, border:`1px solid 
${selectedShow===a?C.accent+"44":C.border}`, borderRadius:100, 
padding:"6px 14px", fontSize:12, whiteSpace:"nowrap" }} 
onClick={()=>setSelectedShow(a)}>{a}</button>
        ))}
      </div>


      {noCamShow && (
        <div className="no-camera-banner" style={{ marginBottom:14 }}>
          <span style={{ fontSize:22 }}>📵</span>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:"#ff6666", 
marginBottom:2 }}>No photo or video allowed</div>
            <div style={{ fontSize:12, color:C.soft }}>This artist has a 
no-camera policy. Posting from this show is disabled.</div>
          </div>
        </div>
      )}

      {!noCamShow && (
        <>
          <div style={{ background:"#0d0d14", border:`2px dashed 
${C.border}`, borderRadius:16, padding:"28px", textAlign:"center", 
marginBottom:14, cursor:"pointer" }}>
            <div style={{ fontSize:36, marginBottom:8 }}>📸</div>
            <div style={{ fontSize:14, color:C.muted }}>Photo or up to 
15-second video</div>
            <div style={{ fontSize:11, color:C.muted, marginTop:4 
}}>Longer videos auto-trimmed to 15s</div>
          </div>
          <textarea placeholder="Caption…" rows={2} style={{ 
marginBottom:14 }}/>
          <div style={{ background:"#0d0d14", borderRadius:12, 
padding:"10px 14px", display:"flex", gap:8, alignItems:"center", 
marginBottom:16 }}>
            <Waveform bars={3}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:11, color:C.accent, fontWeight:600 
}}>Song via Spotify</div>
              <div style={{ fontSize:12 }}>Tap to pick the song 
playing</div>
            </div>
            <button className="btn btn-ghost" style={{ fontSize:11 
}}>Pick</button>
          </div>
          <div style={{ marginBottom:16 }}><TagPicker tagged={tagged} 
setTagged={setTagged} friends={friends}/></div>
          <button className="btn btn-primary" style={{ width:"100%", 
padding:12 }}>Post Moment</button>
        </>
      )}
    </ModalShell>
  );
};

// ─── Modal: Show Detail 
──────────────────────────────────────────────────────
const ModalShowDetail = ({ data, closeModal }) => {
  const [expanded, setExpanded] = useState(false);
  const { data:artistData } = useApi(() => 
API.getArtistSpotifyData(data.artist), [data?.artist]);
  if (!data) return null;
  const visible = expanded ? data.setlist : (data.setlist||[]).slice(0,5);

  return (
    <ModalShell closeModal={closeModal}>
      <div style={{ display:"flex", gap:14, alignItems:"flex-start", 
marginBottom:18 }}>
        <img src={artistData?.artist?.images?.[0]?.url ?? data.artistImg} 
style={{ width:72, height:72, borderRadius:16, objectFit:"cover", 
flexShrink:0 }} alt={data.artist}/>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, 
fontSize:22, lineHeight:1.1, marginBottom:4 }}>{data.artist}</div>
          <div style={{ fontSize:13, color:C.muted }}>{data.venue}</div>
          <div style={{ fontSize:12, color:C.muted, marginBottom:6 
}}>{data.city} · {data.date}</div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            <span className="pill pill-yellow">Seen {data.timesSeen}× 
total</span>
            {data.noCamera && <span className="pill" style={{ 
background:"rgba(180,0,0,.2)", color:"#ff6666", border:"1px solid 
#ff444433" }}>📵 No Cam</span>}
          </div>
        </div>
      </div>

      {data.noCamera && (
        <div className="no-camera-banner" style={{ marginBottom:14 }}>
          <span style={{ fontSize:20 }}>📵</span>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:"#ff6666", 
marginBottom:2 }}>No Camera Policy</div>
            <div style={{ fontSize:12, color:C.soft }}>Moments posts from 
this show are disabled.</div>
          </div>
        </div>
      )}

      {/* Seat */}
      <div style={{ background:"#0d0d14", border:`1px solid ${C.border}`, 
borderRadius:14, padding:"11px 14px", marginBottom:14, display:"flex", 
alignItems:"center", gap:10 }}>
        <span style={{ fontSize:20, flexShrink:0 }}>📍</span>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:11, color:C.muted, fontWeight:600, 
marginBottom:1 }}>Your Seat · Manually Logged</div>
          <div style={{ fontSize:12, color:C.soft 
}}>{data.seat?.section}{data.seat?.seat!=="—"?` · ${data.seat?.row} · 
${data.seat?.seat}`:""}</div>
        </div>
      </div>

      <div style={{ marginBottom:14 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, 
marginBottom:8 }}>
          <SeatMap seat={data.seat||{section:"",row:"",seat:""}} 
venue={data.venue}/>
        </div>
      </div>

      {/* Setlist — manually logged */}
      <div style={{ marginBottom:14 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, 
marginBottom:10 }}>
          <div className="label">Setlist</div>
          <span className="pill pill-green" style={{ fontSize:10 }}>✏️ 
Manually logged</span>
          <div style={{ flex:1 }}/><span style={{ fontSize:11, 
color:C.muted }}>{data.setlist?.length ?? 0} songs</span>
        </div>
        {(data.setlist?.length ?? 0) === 0
          ? <div style={{ background:"#0d0d14", borderRadius:14, 
padding:20, textAlign:"center", color:C.muted, fontSize:13 }}>No setlist 
logged yet</div>
          : (
            <div className="card" style={{ borderRadius:14 }}>
              {visible.map((s,i) => (
                <div key={i} className="setlist-row">
                  <div style={{ width:26, height:26, background:C.border, 
borderRadius:7, display:"flex", alignItems:"center", 
justifyContent:"center", fontSize:11, color:C.muted, flexShrink:0 
}}>{s.num}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:500 
}}>{s.song}</div>
                    {s.note && <div style={{ fontSize:10, color:C.accent, 
textTransform:"uppercase", letterSpacing:.5 }}>{s.note}</div>}
                  </div>
                  {s.spotifyTrackId && <span className="pill pill-green" 
style={{ fontSize:9 }}>🎵</span>}
                </div>
              ))}
            </div>
          )
        }
        {(data.setlist?.length ?? 0) > 5 && (
          <button className="btn btn-ghost" style={{ width:"100%", 
marginTop:8, fontSize:12 }} onClick={() => setExpanded(v=>!v)}>
            {expanded ? "Show less ↑" : `Show all ${data.setlist.length} 
songs ↓`}
          </button>
        )}
      </div>

      {/* Spotify top tracks */}
      {artistData?.topTracks?.length > 0 && (
        <div style={{ marginBottom:14 }}>
          <div className="label" style={{ marginBottom:10 }}>Top Tracks on 
Spotify</div>
          {artistData.topTracks.slice(0,3).map((t,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", 
gap:10, marginBottom:8, background:"#0d0d14", borderRadius:12, 
padding:"8px 12px" }}>
              <img src={t.album?.images?.[0]?.url} style={{ width:36, 
height:36, borderRadius:8, objectFit:"cover", flexShrink:0 }} 
alt={t.name}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:600, 
whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" 
}}>{t.name}</div>
                <div style={{ fontSize:11, color:C.muted 
}}>{t.album?.name}</div>
              </div>
              <button className="like-btn" style={{ fontSize:14 
}}>➕</button>
            </div>
          ))}
        </div>
      )}

      <div style={{ display:"flex", gap:8 }}>
        <button className="btn btn-outline" style={{ flex:1, padding:11, 
fontSize:12 }}>🌐 {data.website}</button>
        <button className="btn" style={{ flex:1, padding:11, fontSize:12, 
background:C.orange+"22", color:C.orange, border:`1px solid 
${C.orange}44`, borderRadius:100 }}>👕 Merch</button>
      </div>
    </ModalShell>
  );
};

// ─── Modal: Artist Page 
──────────────────────────────────────────────────────
const ModalArtistPage = ({ data, closeModal }) => {
  const { data:spotData } = useApi(() => 
API.getArtistSpotifyData(data.artist), [data?.artist]);
  const { data:momData }  = useApi(() => 
API.getArtistMoments(data.artist),       [data?.artist]);
  if (!data) return null;
  const moments    = momData?.moments ?? [];
  const spotArtist = spotData?.artist;
  const topTracks  = spotData?.topTracks ?? [];

  return (
    <ModalShell closeModal={closeModal}>
      <div style={{ margin:"-24px -24px 18px", position:"relative" }}>
        <img src={spotArtist?.images?.[0]?.url ?? data.artistImg} 
alt={data.artist} style={{ width:"100%", height:178, objectFit:"cover" 
}}/>
        <div style={{ position:"absolute", inset:0, 
background:"linear-gradient(to bottom,transparent 40%,#13131a)" }}/>
        <div style={{ position:"absolute", bottom:14, left:20 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, 
fontSize:26 }}>{data.artist}</div>
          <div style={{ display:"flex", gap:6, marginTop:5, 
flexWrap:"wrap" }}>
            <span className="pill pill-yellow">×{data.timesSeen} 
seen</span>
            {spotArtist?.followers?.total && <span className="pill 
pill-green">{(spotArtist.followers.total/1e6).toFixed(1)}M 
followers</span>}
            {data.noCamera && <span className="pill" style={{ 
background:"rgba(180,0,0,.5)", color:"#ff9999", fontSize:10 }}>📵 No 
Cam</span>}
          </div>
        </div>
      </div>

      <div style={{ display:"flex", gap:8, marginBottom:18 }}>
        <div className="stat-box"><div style={{ 
fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:22, 
color:C.accent }}>{data.timesSeen}</div><div style={{ fontSize:10, 
color:C.muted }}>Times Seen</div></div>
        <div className="stat-box"><div style={{ 
fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:22, 
color:C.purple }}>{data.setlistCount}</div><div style={{ fontSize:10, 
color:C.muted }}>Live Songs</div></div>
        <div className="stat-box"><div style={{ 
fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:22, color:C.pink 
}}>{moments.length}</div><div style={{ fontSize:10, color:C.muted 
}}>Moments</div></div>
      </div>

      {/* Spotify genres */}
      {spotArtist?.genres?.length > 0 && (
        <div style={{ display:"flex", gap:6, flexWrap:"wrap", 
marginBottom:16 }}>
          {spotArtist.genres.slice(0,4).map(g => (
            <span key={g} className="pill" style={{ background:"#1a1a1a", 
color:C.soft, border:`1px solid ${C.border}`, fontSize:10 }}>{g}</span>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="label" style={{ marginBottom:10 }}>Links</div>
      {[
        { icon:"🎵", label:"Open on Spotify",   
sub:spotArtist?.external_urls?.spotify ?? "spotify.com", color:C.accent },
        { icon:"👕", label:"Merch Store",        sub:"Official store",                                    
color:C.orange },
        { icon:"🌐", label:"Official Website",   sub:data.website,                                        
color:C.blue   },
      ].map((l,i) => (
        <div key={i} className="card card-press" style={{ padding:"12px 
14px", display:"flex", alignItems:"center", gap:12, borderRadius:14, 
marginBottom:8 }}>
          <div style={{ width:40, height:40, background:l.color+"22", 
borderRadius:10, display:"flex", alignItems:"center", 
justifyContent:"center", fontSize:20, flexShrink:0 }}>{l.icon}</div>
          <div style={{ flex:1 }}><div style={{ fontSize:14, 
fontWeight:600 }}>{l.label}</div><div style={{ fontSize:11, color:C.muted 
}}>{l.sub}</div></div>
          <span style={{ color:C.muted }}>›</span>
        </div>
      ))}

      {/* Spotify top tracks */}
      {topTracks.length > 0 && (
        <>
          <div className="label" style={{ marginBottom:10, marginTop:6 
}}>Top Tracks on Spotify</div>
          {topTracks.slice(0,5).map((t,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", 
gap:10, marginBottom:8, background:"#0d0d14", borderRadius:12, 
padding:"8px 12px" }}>
              <span style={{ width:18, fontSize:12, color:C.muted, 
textAlign:"center" }}>{i+1}</span>
              <img src={t.album?.images?.[0]?.url} style={{ width:36, 
height:36, borderRadius:8, objectFit:"cover", flexShrink:0 }} 
alt={t.name}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:600, 
whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" 
}}>{t.name}</div>
                <div style={{ fontSize:11, color:C.muted 
}}>{t.album?.name}</div>
              </div>
              <button className="like-btn" style={{ fontSize:14 
}}>➕</button>
            </div>
          ))}
        </>
      )}

      {/* Merch */}
      {data.merch?.length > 0 && (
        <>
          <div className="label" style={{ marginBottom:10, marginTop:6 
}}>Merch</div>
          <div style={{ display:"flex", gap:10, marginBottom:18 }}>
            {data.merch.map((m,i) => (
              <div key={i} className="merch-card">
                <img src={m.img} alt={m.name} style={{ width:"100%", 
height:86, objectFit:"cover" }}/>
                <div style={{ padding:"8px 10px" }}>
                  <div style={{ fontSize:11, fontWeight:600, 
marginBottom:2, whiteSpace:"nowrap", overflow:"hidden", 
textOverflow:"ellipsis" }}>{m.name}</div>
                  <div style={{ fontSize:11, color:C.accent 
}}>{m.price}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Top moments */}
      {moments.length > 0 && (
        <>
          <div className="label" style={{ marginBottom:10 }}>Top Moments 
📸</div>
          <div style={{ display:"flex", gap:10, overflowX:"auto", 
paddingBottom:4 }}>
            {moments.map(m => (
              <div key={m.id} style={{ flexShrink:0, position:"relative" 
}}>
                <img src={m.img} className="moments-thumb" alt="moment"/>
                <div style={{ position:"absolute", inset:0, 
background:"linear-gradient(to bottom,transparent 40%,rgba(0,0,0,.8))", 
borderRadius:10 }}/>
                <div style={{ position:"absolute", bottom:6, left:7, 
right:7 }}>
                  <div style={{ fontSize:10, fontWeight:600, color:"#fff", 
whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" 
}}>{m.song}</div>
                  <div style={{ display:"flex", alignItems:"center", 
gap:4, marginTop:2 }}>
                    <img src={m.user?.avatar} style={{ width:14, 
height:14, borderRadius:"50%", objectFit:"cover" }} alt={m.user?.name}/>
                    <span style={{ fontSize:9, color:C.soft 
}}>@{m.user?.handle}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </ModalShell>
  );
};

// ─── Modal: router 
───────────────────────────────────────────────────────────
const Modal = ({ modal, closeModal }) => {
  if (!modal) return null;
  const { type, data } = modal;

  // Shared comment modal
  if (type==="comments") return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:16 }}>Comments</div>
      <div style={{ color:C.muted, fontSize:13, padding:"16px 0", 
textAlign:"center" }}>Comments load from <code style={{ fontSize:11 
}}>/api/feed/{data?.id}/comments</code></div>
      <input placeholder="Add a comment…"/>
    </ModalShell>
  );

  if (type==="addPlaylist") return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:16 }}>Add to Playlist</div>
      {["Liked Songs","Late Night Drives","Morning Energy","Road Trip 
Mix","Chill Sundays"].map(pl => (
        <div key={pl} className="card card-press" style={{ padding:"12px 
14px", marginBottom:8, display:"flex", alignItems:"center", gap:12, 
borderRadius:12 }}>
          <span style={{ fontSize:22 }}>🎵</span><span style={{ 
fontSize:14 }}>{pl}</span>
          <div style={{ flex:1 }}/><span style={{ color:C.accent, 
fontSize:18 }}>+</span>
        </div>
      ))}
      <button className="btn btn-outline" style={{ width:"100%", 
padding:12, marginTop:4 }}>+ New Playlist</button>
    </ModalShell>
  );

  if (type==="nudge" && data) return (
    <ModalShell closeModal={closeModal}>
      <div style={{ display:"flex", gap:12, alignItems:"center", 
marginBottom:16 }}>
        <img src={data.avatar} className="avatar avatar-lg" 
alt={data.name}/>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18 }}>{data.name}</div>
          <div style={{ fontSize:13, color:C.muted }}>Listening to 
{data.song}</div>
        </div>
      </div>
      {["Same song!! 👀","Great taste 🔥","Add me to your vibe sync!","We 
should go see them live!"].map(msg => (
        <button key={msg} className="card card-press" style={{ 
padding:"11px 14px", textAlign:"left", fontSize:13, border:`1px solid 
${C.border}`, background:C.card, color:C.text, borderRadius:12, 
cursor:"pointer", width:"100%", marginBottom:8 }}>{msg}</button>
      ))}
      <button className="btn btn-primary" style={{ width:"100%", 
padding:12 }}>Send Nudge 👋</button>
    </ModalShell>
  );

  if (type==="newPlaylistReq") return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:4 }}>Request a Playlist</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:16 }}>Ask 
friends or the community to curate something</div>
      <textarea placeholder="Describe the vibe, mood, event, or time of 
day…" rows={3} style={{ marginBottom:12 }}/>
      <div className="label" style={{ marginBottom:8 }}>Who can 
respond?</div>
      <div style={{ display:"flex", gap:8, marginBottom:16 }}>
        {["👥 Friends","🌎 Community"].map(s => (
          <button key={s} className="btn btn-outline" style={{ flex:1, 
padding:"9px 0" }}>{s}</button>
        ))}
      </div>
      <button className="btn btn-primary" style={{ width:"100%", 
padding:12 }}>Post Request</button>
    </ModalShell>
  );

  if (type==="upcomingDetail" && data) return (
    <ModalShell closeModal={closeModal}>
      <div style={{ position:"relative", marginBottom:16 }}>
        <img src={data.img} alt={data.artist} style={{ width:"100%", 
height:168, objectFit:"cover", borderRadius:16 }}/>
        {data.noCamera && <div style={{ position:"absolute", top:10, 
left:10, background:"rgba(180,0,0,.85)", padding:"5px 12px", 
borderRadius:100, fontSize:12, fontWeight:600 }}>📵 No Photo/Video</div>}
      </div>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, 
fontSize:24 }}>{data.artist}</div>
      <div style={{ fontSize:14, color:C.muted, marginBottom:12 
}}>{data.venue} · {data.city} · {data.date}</div>
      {data.noCamera && <div className="no-camera-banner" style={{ 
marginBottom:12 }}><span style={{ fontSize:20 }}>📵</span><div><div 
style={{ fontSize:13, fontWeight:700, color:"#ff6666", marginBottom:2 
}}>No Camera Policy</div><div style={{ fontSize:12, color:C.soft 
}}>Moments posts will be disabled for this show.</div></div></div>}
      {data.going?.length > 0 && (
        <div style={{ marginBottom:16 }}>
          <div className="label" style={{ marginBottom:8 }}>Friends 
Going</div>
          <div style={{ display:"flex", gap:10 }}>
            {data.going.map(f => (
              <div key={f.id??f} style={{ display:"flex", 
flexDirection:"column", alignItems:"center", gap:4 }}>
                <img src={f.avatar??f} className="avatar avatar-md" 
alt={f.name??f}/>
                <span style={{ fontSize:10, color:C.muted 
}}>{(f.name??f).split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{ display:"flex", gap:10, marginBottom:8 }}>
        <button className="btn btn-primary" style={{ flex:1, padding:12 
}}>🎟 Get Tickets</button>
        <button className="btn btn-outline" style={{ flex:1, padding:12 
}}>📣 Invite Friends</button>
      </div>
    </ModalShell>
  );

  if (type==="inviteSync") return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:4 }}>Invite to Vibe Sync</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:14 }}>Listen 
together in real-time while apart</div>
      <div style={{ color:C.muted, fontSize:13, padding:"20px 0", 
textAlign:"center" }}>Friend list loads from 
<code>/api/friends</code></div>
    </ModalShell>
  );

  if (type==="pinMoment") return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:4 }}>📌 Pin a Moment</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:16 }}>Your 
pinned moment stays at the top of your Moments page</div>
      <div style={{ color:C.muted, fontSize:13, padding:"20px 0", 
textAlign:"center" }}>Moments load from <code>/api/moments</code></div>
      <button className="btn btn-outline" style={{ width:"100%", 
padding:11 }} onClick={closeModal}>Cancel</button>
    </ModalShell>
  );

  if (type==="tagFriend") return (
    <ModalShell closeModal={closeModal}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, 
fontSize:18, marginBottom:4 }}>Tag Friends</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:16 }}>Who was 
at this show with you?</div>
      <div style={{ color:C.muted, fontSize:13, padding:"20px 0", 
textAlign:"center" }}>Friends load from <code>/api/friends</code></div>
      <button className="btn btn-primary" style={{ width:"100%", 
padding:12, marginTop:8 }}>Save Tags</button>
    </ModalShell>
  );

  // Delegate to named modal components
  return null;
};

// ─── App 
─────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab]               = useState("feed");
  const [modal, setModal]           = useState(null);
  const [vibeActive, setVibeActive] = useState(false);

  // Friends data lives at the app level so VibeSyncCard and modal can 
share it
  const { data:fData } = useApi(API.getFriends);
  const friends = fData?.friends ?? [];

  const showModal  = useCallback((type, data=null) => setModal({ type, 
data }), []);
  const closeModal = useCallback(() => setModal(null), []);

  const TABS = [
    { id:"feed",    icon:"🏠", label:"Feed"    },
    { id:"friends", icon:"👥", label:"Friends" },
    { id:"moments", icon:"📸", label:"Moments" },
    { id:"shows",   icon:"🎤", label:"Shows"   },
  ];

  // Handle named-component modals that need friends or closeModal props
  const renderNamedModal = () => {
    if (!modal) return null;
    const { type, data } = modal;
    if (type==="sharePost")       return <ModalSharePost       
closeModal={closeModal}/>;
    if (type==="shareCollection") return <ModalShareCollection 
closeModal={closeModal}/>;
    if (type==="concertMode")     return <ModalConcertMode     
closeModal={closeModal} friends={friends}/>;
    if (type==="uploadMoment")    return <ModalUploadMoment    
closeModal={closeModal} friends={friends}/>;
    if (type==="showDetail")      return <ModalShowDetail      
closeModal={closeModal} data={data}/>;
    if (type==="artistPage")      return <ModalArtistPage      
closeModal={closeModal} data={data}/>;
    return null;
  };

  const namedModal = renderNamedModal();

  return (
    <>
      <style>{FONTS + CSS}</style>
      <div className="app">
        {tab==="feed"    && <FeedScreen    showModal={showModal}/>}
        {tab==="friends" && <FriendsScreen showModal={showModal} 
vibeActive={vibeActive} setVibeActive={setVibeActive}/>}
        {tab==="moments" && <MomentsScreen showModal={showModal}/>}
        {tab==="shows"   && <ShowsScreen   showModal={showModal}/>}

        <nav className="nav">
          <div className="nav-tabs">
            {TABS.map(t => (
              <div key={t.id} className={`nav-item 
${tab===t.id?"active":""}`} onClick={() => setTab(t.id)}>
                <span className="nav-icon">{t.icon}</span>
                <span className="nav-label">{t.label}</span>
              </div>
            ))}
          </div>
        </nav>

        {namedModal ?? (modal && <Modal modal={modal} 
closeModal={closeModal}/>)}
      </div>
    </>
  );
}
 
*/}
    </div>
  );
}

export default App;
