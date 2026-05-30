import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { kabaddiTeamCodes } from "../data/teamColors";
import { createAuction, startAuction } from "../services/api";
import "./WaitingRoom.css";

/* ── helpers ──────────────────────────────────────── */
const genRoomCode = () => {
  const c = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length: 6 }, () => c[Math.floor(Math.random() * c.length)]).join("");
};
const timeStr = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

/* ── team definitions ─────────────────────────────── */
const iplTeams = [
  { abbr: "MI",   cls: "wr-tc-mi",   name: "Mumbai Indians" },
  { abbr: "CSK",  cls: "wr-tc-csk",  name: "Chennai Super Kings" },
  { abbr: "RCB",  cls: "wr-tc-rcb",  name: "Royal Challengers Bangalore" },
  { abbr: "KKR",  cls: "wr-tc-kkr",  name: "Kolkata Knight Riders" },
  { abbr: "DC",   cls: "wr-tc-dc",   name: "Delhi Capitals" },
  { abbr: "PBKS", cls: "wr-tc-pbks", name: "Punjab Kings" },
  { abbr: "RR",   cls: "wr-tc-rr",   name: "Rajasthan Royals" },
  { abbr: "SRH",  cls: "wr-tc-srh",  name: "Sunrisers Hyderabad" },
  { abbr: "GT",   cls: "wr-tc-gt",   name: "Gujarat Titans" },
  { abbr: "LSG",  cls: "wr-tc-lsg",  name: "Lucknow Super Giants" },
];

const pklTeams = [
  { abbr: "BW",  cls: "wr-tc-bw",  name: "Bengal Warriorz" },
  { abbr: "BB",  cls: "wr-tc-bb",  name: "Bengaluru Bulls" },
  { abbr: "DDK", cls: "wr-tc-ddk", name: "Dabang Delhi KC" },
  { abbr: "GG",  cls: "wr-tc-gg",  name: "Gujarat Giants" },
  { abbr: "HS",  cls: "wr-tc-hs",  name: "Haryana Steelers" },
  { abbr: "JPP", cls: "wr-tc-jpp", name: "Jaipur Pink Panthers" },
  { abbr: "PAT", cls: "wr-tc-pat", name: "Patna Pirates" },
  { abbr: "PUN", cls: "wr-tc-pun", name: "Puneri Paltan" },
  { abbr: "TAM", cls: "wr-tc-tam", name: "Tamil Thalaivas" },
  { abbr: "TEL", cls: "wr-tc-tel", name: "Telugu Titans" },
  { abbr: "UM",  cls: "wr-tc-um",  name: "U Mumba" },
  { abbr: "UPY", cls: "wr-tc-upy", name: "UP Yoddhas" },
];

const playerColors = ["#F5A623", "#00C6FF", "#FF4B4B", "#00E676", "#E040FB", "#FF6D00", "#40C4FF", "#FFD740", "#69F0AE", "#EA80FC"];

/* ── types ────────────────────────────────────────── */
interface ChatMsg { id: number; sender: string; text: string; time: string; own: boolean }
interface PlayerInfo { name: string; color: string; team: string; host: boolean }

type ActiveTab = "chat" | "settings";

/* ── particles data ───────────────────────────────── */
const PARTICLE_COLORS = ["rgba(245,166,35,0.5)", "rgba(255,210,127,0.4)", "rgba(0,212,255,0.25)", "rgba(245,166,35,0.3)"];
const particles = Array.from({ length: 22 }, (_, i) => {
  const size = Math.random() * 3 + 1.5;
  return {
    id: i, size,
    left: Math.random() * 100,
    bg: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    dur: Math.random() * 14 + 12,
    delay: Math.random() * -20,
    blur: size > 3 ? 1 : 0,
  };
});

/* ════════════════════════════════════════════════════ */
const WaitingRoomPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const sport: "cricket" | "kabaddi" = state?.sport ?? "cricket";
  const playerName: string = state?.name ?? "Player";
  const isCricket = sport === "cricket";
  const teams = isCricket ? iplTeams : pklTeams;

  const roomCode = useMemo(() => genRoomCode(), []);
  const shareLink = `https://bidarena.com/room/${roomCode}`;

  /* ── state ──────────────────────────────────────── */
  const initAbbr = isCricket
    ? state?.team ?? null
    : (kabaddiTeamCodes[state?.team] ?? state?.team ?? null);
  const initTeamObj = teams.find(t => t.abbr === initAbbr || t.name === state?.team);

  const [selectedAbbr, setSelectedAbbr] = useState<string | null>(initTeamObj?.abbr ?? null);
  const [activeTab, setActiveTab] = useState<ActiveTab>("chat");
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [timerDuration, setTimerDuration] = useState(30);
  const [maxPlayers, setMaxPlayers] = useState(teams.length);
  const [budget, setBudget] = useState(isCricket ? 500 : 400);
  const [toastVisible, setToastVisible] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isStarting, setIsStarting] = useState(false);

  const [players, setPlayers] = useState<PlayerInfo[]>([
    { name: playerName, color: playerColors[0], team: initTeamObj?.abbr ?? "—", host: true },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  /* ── countdown timer ────────────────────────────── */
  useEffect(() => {
    const iv = setInterval(() => setElapsed(p => p + 1), 1000);
    return () => clearInterval(iv);
  }, []);
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  /* ── auto-scroll chat ──────────────────────────── */
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  /* ── simulated player join ──────────────────────── */
  useEffect(() => {
    const t = setTimeout(() => {
      setPlayers(p => [...p, { name: "Arjun", color: playerColors[1], team: isCricket ? "MI" : "BB", host: false }]);
      setMessages(m => [...m, { id: nextId.current++, sender: "—", text: "Arjun joined the lobby", time: timeStr(), own: false }]);
    }, 4000);
    return () => clearTimeout(t);
  }, [isCricket]);

  /* ── handlers ───────────────────────────────────── */
  const selectTeam = useCallback((abbr: string) => {
    setSelectedAbbr(abbr);
    setPlayers(prev => prev.map((p, i) => i === 0 ? { ...p, team: abbr } : p));
  }, []);

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(shareLink).catch(() => {});
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  }, [shareLink]);

  const sendMsg = useCallback(() => {
    const txt = chatInput.trim();
    if (!txt) return;
    setMessages(p => [...p, { id: nextId.current++, sender: playerName, text: txt, time: timeStr(), own: true }]);
    setChatInput("");
  }, [chatInput, playerName]);

  const handleStart = async () => {
    const dest = isCricket ? "/cricket-auction" : "/kabaddi-auction";
    const teamObj = teams.find(t => t.abbr === selectedAbbr);
    const sportType = isCricket ? "CRICKET" : "KABADDI";
    const auctionName = isCricket
      ? `Cricket Auction ${roomCode}`
      : `Kabaddi Auction ${roomCode}`;

    setIsStarting(true);
    try {
      // 1. Create the auction in the backend
      const auction = await createAuction({ name: auctionName, sportType });

      // 2. Start the auction
      await startAuction(auction.id);

      // 3. Navigate with the real auctionId
      navigate(dest, {
        state: {
          ...state,
          team: isCricket ? selectedAbbr : teamObj?.name ?? selectedAbbr,
          timerDuration,
          maxPlayers,
          budgetPerTeam: budget,
          auctionId: auction.id,
        },
      });
    } catch (err) {
      console.error("Failed to start auction:", err);
      // Fallback: navigate anyway with default ID so the UI still works
      navigate(dest, {
        state: {
          ...state,
          team: isCricket ? selectedAbbr : teamObj?.name ?? selectedAbbr,
          timerDuration,
          maxPlayers,
          budgetPerTeam: budget,
        },
      });
    } finally {
      setIsStarting(false);
    }
  };

  const handleBack = () => navigate("/", { state: isCricket ? state : undefined });

  const selectedTeamObj = teams.find(t => t.abbr === selectedAbbr);

  /* ── render ─────────────────────────────────────── */
  return (
    <div className="waiting-room">
      {/* BG effects */}
      <div className="wr-bg-glow" />
      <div className="wr-scanline" />
      <div className="wr-particles">
        {particles.map(p => (
          <div key={p.id} className="wr-particle" style={{
            width: p.size, height: p.size, left: `${p.left}%`,
            background: p.bg, animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`, filter: `blur(${p.blur}px)`,
          }} />
        ))}
      </div>

      {/* Toast */}
      <div className={`wr-toast ${toastVisible ? "show" : ""}`}>🔗 Link copied to clipboard!</div>

      {/* ── HEADER ──────────────────────────────── */}
      <header className="wr-header">
        <div className="wr-header-left">
          <button className="wr-back-btn" onClick={handleBack}>←</button>
          <div>
            <div className="wr-room-label">Room</div>
            <div className="wr-room-code">{roomCode}</div>
          </div>
        </div>
        <div className="wr-header-right">
          <div className="wr-live-dot">Lobby Open</div>
          <div className="wr-countdown">
            Starts in <span className="wr-countdown-num">{mm}:{ss}</span>
          </div>
          <button className="wr-start-btn" onClick={handleStart} disabled={isStarting}>
            {isStarting ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" style={{ animation: "spin 0.8s linear infinite" }} />
                Starting…
              </>
            ) : (
              <>
                <svg width="12" height="14" viewBox="0 0 12 14" fill="none"><path d="M1 1L11 7L1 13V1Z" fill="currentColor"/></svg>
                Start Auction
              </>
            )}
          </button>
        </div>
      </header>

      {/* ── MAIN ────────────────────────────────── */}
      <main className="wr-main">

        {/* Invite */}
        <div className="wr-card wr-invite">
          <div className="wr-card-header">
            <div className="wr-card-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              Invite Friends
            </div>
          </div>
          <div className="wr-invite-body">
            <div className="wr-invite-url-wrap">
              <span className="wr-invite-icon">🔗</span>
              <input className="wr-invite-url" readOnly value={shareLink} />
            </div>
            <button className="wr-icon-btn" onClick={copyLink} title="Copy link">📋</button>
            <button className="wr-whatsapp-btn" title="Share on WhatsApp" onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Join my BIDARENA auction! ${shareLink}`)}`, "_blank")}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
            </button>
            <button className="wr-share-btn" onClick={copyLink}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              Share
            </button>
          </div>
        </div>

        {/* Team Selection */}
        <div className="wr-card wr-team-section">
          <div className="wr-card-header">
            <div className="wr-card-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              Select Your Team
            </div>
            {selectedTeamObj && (
              <div className="wr-selected-badge">
                <span className="wr-selected-badge-dot" />
                {selectedTeamObj.name}
              </div>
            )}
          </div>
          <div className={`wr-teams-grid ${isCricket ? "" : "kabaddi"}`}>
            {teams.map(t => (
              <div key={t.abbr} className={`wr-team-card ${selectedAbbr === t.abbr ? "selected" : ""}`} onClick={() => selectTeam(t.abbr)}>
                <div className={`wr-team-avatar ${t.cls}`}>{t.abbr}</div>
                <div className="wr-team-name-label">{t.abbr}</div>
                <div className="wr-selected-tick">✓</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="wr-right-col">

          {/* Players */}
          <div className="wr-card">
            <div className="wr-card-header">
              <div className="wr-card-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                Players in Lobby
              </div>
            </div>
            <div className="wr-players-count">
              <div>
                <div className="wr-count-number">{players.length}</div>
                <div className="wr-count-label">of {maxPlayers} players joined</div>
              </div>
              <div className="wr-player-avatars">
                {players.map((p, i) => (
                  <div key={i} className="wr-player-pip" style={{ background: p.color, marginLeft: i === 0 ? 0 : -8 }}>{p.name[0]}</div>
                ))}
              </div>
            </div>
            <div className="wr-player-list">
              {players.map((p, i) => (
                <div key={i} className="wr-player-row" style={{ animationDelay: `${i * 0.07}s` }}>
                  <div className="wr-player-row-avatar" style={{ background: p.color }}>{p.name[0]}</div>
                  <div className="wr-player-row-name">{p.name}{p.host && <span className="wr-host-crown" title="Host">👑</span>}</div>
                  <div className="wr-player-row-team" style={{ background: `${p.color}22`, color: p.color, border: `1px solid ${p.color}44` }}>{p.team}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat + Settings */}
          <div className="wr-card wr-chat-card">
            <div className="wr-tabs">
              <button className={`wr-tab ${activeTab === "chat" ? "active" : ""}`} onClick={() => setActiveTab("chat")}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                Chat
                <span className="wr-tab-badge">{messages.length}</span>
              </button>
              <button className={`wr-tab ${activeTab === "settings" ? "active" : ""}`} onClick={() => setActiveTab("settings")}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>
                Settings
              </button>
            </div>

            {activeTab === "chat" && (
              <>
                <div className="wr-chat-messages">
                  {messages.length === 0 && (
                    <div className="wr-chat-empty">
                      <span className="wr-chat-empty-icon">💬</span>
                      <span>No messages yet — say hello!</span>
                    </div>
                  )}
                  {messages.map(m =>
                    m.sender === "—" ? (
                      <div key={m.id} className="wr-system-msg">— {m.text} —</div>
                    ) : (
                      <div key={m.id} className={`wr-chat-msg ${m.own ? "own" : "other"}`}>
                        <div className="wr-chat-meta">
                          <span className="wr-chat-sender">{m.own ? "You" : m.sender}</span>
                          <span className="wr-chat-time">{m.time}</span>
                        </div>
                        <div className="wr-chat-bubble">{m.text}</div>
                      </div>
                    )
                  )}
                  <div ref={chatEndRef} />
                </div>
                <div className="wr-chat-input-row">
                  <input className="wr-chat-input" placeholder="Type a message…" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()} />
                  <button className="wr-send-btn" onClick={sendMsg} disabled={!chatInput.trim()}>Send</button>
                </div>
              </>
            )}

            {activeTab === "settings" && (
              <div className="wr-settings-list">
                <div className="wr-setting-item">
                  <div>
                    <div className="wr-setting-label-text">⏱️ Timer Duration</div>
                    <div className="wr-setting-sub">Seconds per bid round</div>
                  </div>
                  <div className="wr-setting-control">
                    <button className="wr-stepper-btn" onClick={() => setTimerDuration(v => Math.max(5, v - 5))}>−</button>
                    <span className="wr-setting-value">{timerDuration}s</span>
                    <button className="wr-stepper-btn" onClick={() => setTimerDuration(v => Math.min(120, v + 5))}>+</button>
                  </div>
                </div>
                <div className="wr-setting-item">
                  <div>
                    <div className="wr-setting-label-text">👥 Max Players</div>
                    <div className="wr-setting-sub">Number of players in room</div>
                  </div>
                  <div className="wr-setting-control">
                    <select className="wr-setting-select" value={maxPlayers} onChange={e => setMaxPlayers(Number(e.target.value))}>
                      {Array.from({ length: teams.length - 1 }, (_, i) => i + 2).map(n => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="wr-setting-item">
                  <div>
                    <div className="wr-setting-label-text">💰 Budget Per Team</div>
                    <div className="wr-setting-sub">In Lakhs (₹)</div>
                  </div>
                  <div className="wr-setting-control">
                    <button className="wr-stepper-btn" onClick={() => setBudget(v => Math.max(100, v - 50))}>−</button>
                    <span className="wr-setting-value">₹{budget}L</span>
                    <button className="wr-stepper-btn" onClick={() => setBudget(v => Math.min(2000, v + 50))}>+</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default WaitingRoomPage;
