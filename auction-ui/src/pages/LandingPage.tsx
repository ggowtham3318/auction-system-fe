import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./LandingPage.css";

const cricketTeams = ["MI", "CSK", "RCB", "KKR", "DC", "PBKS", "RR", "SRH", "GT", "LSG"];

const kabaddiTeams = [
  "Bengal Warriorz",
  "Bengaluru Bulls",
  "Dabang Delhi KC",
  "Gujarat Giants",
  "Haryana Steelers",
  "Jaipur Pink Panthers",
  "Patna Pirates",
  "Puneri Paltan",
  "Tamil Thalaivas",
  "Telugu Titans",
  "U Mumba",
  "UP Yoddhas",
];

type Sport = "cricket" | "kabaddi";
type Step = "setup" | "mode-select";

const sportMeta = {
  cricket: {
    emoji: "🏏",
    label: "Cricket",
    subtitle: "IPL 2026 · 10 teams · 350 players",
    teamCount: 10,
    playerCount: 350,
  },
  kabaddi: {
    emoji: "🤼",
    label: "Kabaddi",
    subtitle: "PKL S12 · 12 teams · 200 players",
    teamCount: 12,
    playerCount: 200,
  },
};

const auctionModes = [
  {
    id: "ipl2026",
    emoji: "🏆",
    title: "IPL 2026 Mock Auction",
    desc: "350 players • Real retention rules • Official squads",
    gradient: "mode-card--green",
  },
  {
    id: "legends",
    emoji: "👑",
    title: "Legends Auction",
    desc: "Top retired legends • Dream matchups • Nostalgia mode",
    gradient: "mode-card--emerald",
  },
  {
    id: "mega",
    emoji: "💰",
    title: "Mega Auction",
    desc: "All players available • Big budget • No retentions",
    gradient: "mode-card--slate",
  },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const [sport, setSport] = useState<Sport>("cricket");
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [showRules, setShowRules] = useState(false);
  const [step, setStep] = useState<Step>("setup");

  const teams = sport === "cricket" ? cricketTeams : kabaddiTeams;
  const meta = sportMeta[sport];

  const handleSportChange = (nextSport: Sport) => {
    setSport(nextSport);
    setSelectedTeam(null);
  };

  const handleStartAuction = () => {
    if (sport === "cricket") {
      // Show mode selection inline instead of navigating
      setStep("mode-select");
    } else {
      // Kabaddi goes directly to waiting room
      navigate("/waiting-room", {
        state: { name, team: selectedTeam, sport },
      });
    }
  };

  const handleModeSelect = (modeId: string) => {
    navigate("/waiting-room", {
      state: { name, team: selectedTeam, sport, mode: modeId },
    });
  };

  const handleBackToSetup = () => {
    setStep("setup");
  };

  return (
    <div className="landing-page">
      {/* ── Header Bar ── */}
      <header className="landing-header">
        <div className="landing-logo">
          <span className="logo-bid">BID</span>
          <span className="logo-arena">ARENA</span>
        </div>
        <div className="live-badge">
          <span className="live-dot" />
          LIVE 2026
        </div>
      </header>

      {/* ── Hero Section ── */}
      <section className="landing-hero animate-fadeInScale">
        <h1 className="hero-title">
          BIDARENA
          <br />
          <span className="hero-gradient">With Friends</span>
        </h1>
        <p className="hero-subtitle">
          Bid on {meta.playerCount} official 2026 players across Cricket & Kabaddi. Build
          your dream franchise and beat your friends.
        </p>
      </section>

      {/* ═══════════ STEP 1: Setup ═══════════ */}
      {step === "setup" && (
        <>
          {/* ── Sport Selector Cards ── */}
          <section className="sport-selector animate-slideInUp">
            {(["cricket", "kabaddi"] as Sport[]).map((s) => {
              const sm = sportMeta[s];
              const isActive = sport === s;
              return (
                <button
                  key={s}
                  onClick={() => handleSportChange(s)}
                  className={`sport-card ${isActive ? "sport-card--active" : ""}`}
                >
                  <div className="sport-card-top">
                    <span className="sport-emoji">{sm.emoji}</span>
                    <span className={`sport-check ${isActive ? "sport-check--visible" : ""}`}>
                      ✓
                    </span>
                  </div>
                  <div className="sport-card-label">{sm.label}</div>
                  <div className="sport-card-sub">{sm.subtitle}</div>
                </button>
              );
            })}
          </section>

          {/* ── Form Section ── */}
          <section className="landing-form">
            {/* Name Input */}
            <div className="form-group">
              <label className="form-label">YOUR NAME</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Enter your name..."
                className="form-input"
              />
            </div>

            {/* Team Selection */}
            <div className="form-group">
              <label className="form-label">CHOOSE YOUR TEAM</label>
              <div className="team-grid">
                {teams.map((team) => (
                  <button
                    key={team}
                    onClick={() => setSelectedTeam(team)}
                    className={`team-chip ${selectedTeam === team ? "team-chip--active" : ""}`}
                  >
                    {team}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-row">
              <button
                onClick={handleStartAuction}
                disabled={!name || !selectedTeam}
                className="start-btn"
              >
                {sport === "cricket" ? "Select Mode →" : "Start Auction 🔨"}
              </button>
              <button className="how-btn" onClick={() => setShowRules(!showRules)}>
                How it works
              </button>
            </div>
          </section>
        </>
      )}

      {/* ═══════════ STEP 2: Mode Selection (Cricket only) ═══════════ */}
      {step === "mode-select" && (
        <section className="mode-section animate-slideInUp">
          {/* Step indicator + Back */}
          <div className="mode-top-row">
            <button className="mode-back-btn" onClick={handleBackToSetup}>
              ← Back
            </button>
            <div className="mode-step-badge">
              <span className="step-dot" />
              Step 2 of 2
            </div>
          </div>

          {/* Summary bar */}
          <div className="mode-summary">
            <span className="mode-summary-item">
              👤 <strong>{name}</strong>
            </span>
            <span className="mode-summary-divider">·</span>
            <span className="mode-summary-item">
              {meta.emoji} <strong>{selectedTeam}</strong>
            </span>
          </div>

          <h2 className="mode-title">Select Auction Mode</h2>
          <p className="mode-subtitle">Choose how you want to run your {meta.label} auction</p>

          {/* Mode Cards */}
          <div className="mode-grid">
            {auctionModes.map((mode) => (
              <button
                key={mode.id}
                className={`mode-card ${mode.gradient}`}
                onClick={() => handleModeSelect(mode.id)}
              >
                <div className="mode-card-emoji">{mode.emoji}</div>
                <div className="mode-card-content">
                  <h3 className="mode-card-title">{mode.title}</h3>
                  <p className="mode-card-desc">{mode.desc}</p>
                </div>
                <span className="mode-card-arrow">→</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── How It Works Modal Popup ── */}
      {showRules && (
        <div className="modal-overlay" onClick={() => setShowRules(false)}>
          <div className="modal-popup animate-fadeInScale" onClick={(e) => e.stopPropagation()}>
            <div className="rules-header">
              <h2 className="rules-title">🔨 BIDARENA — Rules & Bidding Process</h2>
              <button className="rules-close" onClick={() => setShowRules(false)}>✕</button>
            </div>
            <div className="modal-body">
              <p className="rules-intro">Here's how the full auction works across both sports:</p>

              {/* How it starts */}
              <div className="rules-block">
                <h3 className="rules-heading">🚀 How it starts</h3>
                <p className="rules-text">
                  Before the auction begins, every player picks a franchise (team) and gets a starting budget
                  (₹50Cr – ₹500Cr). One person acts as the <strong>Auctioneer</strong> who puts players up
                  for bid one by one from the official 2026 list.
                </p>
              </div>

              {/* Bidding Process */}
              <div className="rules-block">
                <h3 className="rules-heading">📢 The Bidding Process</h3>
                <ul className="rules-list">
                  <li><strong>Auctioneer nominates a player</strong> — shows the player's name, role, and base price</li>
                  <li><strong>Base price is announced</strong> — bidding opens at that amount (e.g. ₹50 Lakhs)</li>
                  <li><strong>Players raise their bid</strong> — anyone can call a higher amount; each raise must be at least the minimum increment</li>
                  <li><strong>Hammer falls</strong> — when no one raises for 5 seconds, the highest bidder wins the player</li>
                  <li><strong>Budget deducted</strong> — the winning amount is subtracted from that player's remaining wallet</li>
                  <li><strong>Next player up</strong> — repeat until all slots are filled or the list is exhausted</li>
                </ul>
              </div>

              {/* Cricket */}
              <div className="rules-block">
                <h3 className="rules-heading">🏏 Cricket (IPL Format)</h3>
                <ul className="rules-list">
                  <li>Each franchise must fill a squad of <strong>15–18 players</strong></li>
                  <li>Minimum squad rules: <strong>8 Indians, 4 overseas, 1 wicketkeeper, 3 all-rounders</strong></li>
                  <li>Every team must spend at least <strong>75%</strong> of their budget</li>
                  <li><strong>RTM (Right to Match)</strong> — each team gets 2 RTM cards to match the winning bid on a previously owned player</li>
                  <li>Unsold players go into a <strong>2nd round</strong> at a reduced base price</li>
                </ul>
              </div>

              {/* Kabaddi */}
              <div className="rules-block">
                <h3 className="rules-heading">🤼 Kabaddi (PKL Format)</h3>
                <ul className="rules-list">
                  <li>Each franchise fills a squad of <strong>15 players</strong></li>
                  <li>Minimum: <strong>2 raiders, 2 defenders, 2 all-rounders</strong></li>
                  <li>Categories: <strong>Elite players</strong> (higher base price) vs <strong>New Young Players</strong> (NYP, lower base)</li>
                  <li>Teams get <strong>1 Retain card</strong> to keep a star player without bidding</li>
                  <li>Overseas quota: max <strong>2 foreign players</strong> per squad</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Footer ── */}
      <footer className="landing-footer">
        Made with ❤️ by <span className="footer-name">Gowtham</span>
      </footer>
    </div>
  );
};

export default LandingPage;
