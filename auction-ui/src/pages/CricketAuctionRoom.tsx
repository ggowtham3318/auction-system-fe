import { useState } from "react";
import PlayerCard from "../components/auction/PlayerCard";
import BidBar from "../components/auction/BidBar";
import LiveAuctionPanel from "../components/auction/LiveAuctionPanel";
import { TeamList } from "../components/auction/TeamList";
import useAuction from "../hooks/useAuction";
import { useNavigate, useLocation } from "react-router-dom";

const CRICKET_AUCTION_ID = 1;

const MOCK_PLAYERS = [
  {
    id: 1,
    name: "Virat Kohli",
    country: "India",
    role: "Batsman",
    image: "/players/kohli.png",
    runs: 7500,
    average: 51.5,
    strikeRate: 136.2,
    basePrice: 200,
  },
  {
    id: 2,
    name: "Jasprit Bumrah",
    country: "India",
    role: "Bowler",
    image: "/players/bumrah.png",
    runs: 182,
    average: 45.5,
    strikeRate: 98.4,
    basePrice: 180,
  },
  {
    id: 3,
    name: "Rohit Sharma",
    country: "India",
    role: "Batsman",
    image: "/players/rohit.png",
    runs: 6500,
    average: 48.2,
    strikeRate: 138.5,
    basePrice: 190,
  },
  {
    id: 4,
    name: "Hardik Pandya",
    country: "India",
    role: "All-rounder",
    image: "/players/pandya.png",
    runs: 3400,
    average: 42.1,
    strikeRate: 152.8,
    basePrice: 160,
  },
];

const cricketTeams = [
  { id: 1, name: "CSK", budget: 500, spent: 250 },
  { id: 2, name: "MI", budget: 500, spent: 280 },
  { id: 3, name: "RCB", budget: 500, spent: 240 },
  { id: 4, name: "KKR", budget: 500, spent: 200 },
  { id: 5, name: "DC", budget: 500, spent: 270 },
  { id: 6, name: "PBKS", budget: 500, spent: 260 },
  { id: 7, name: "RR", budget: 500, spent: 210 },
  { id: 8, name: "SRH", budget: 500, spent: 290 },
  { id: 9, name: "GT", budget: 500, spent: 180 },
  { id: 10, name: "LSG", budget: 500, spent: 220 },
];

interface BidHistory {
  team: string;
  amount: number;
  timestamp: Date;
}

const CricketAuctionRoom: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [playerIndex, setPlayerIndex] = useState(0);
  const [bidHistory, setBidHistory] = useState<BidHistory[]>([]);

  const player = MOCK_PLAYERS[playerIndex];

  const selectedTeamName =
    typeof state?.team === "string" ? state.team : state?.team?.name;
  const selectedTeam =
    cricketTeams.find((team) => team.name === selectedTeamName) ??
    cricketTeams[0];

  const { currentBid, leadingTeamId, timer, placeBid } = useAuction({
    auctionId: CRICKET_AUCTION_ID,
    teamId: selectedTeam.id,
    playerId: player.id,
    basePrice: player.basePrice,
  });

  const handleBidSubmit = (bidAmount: number) => {
    const newBid: BidHistory = {
      team: selectedTeam.name,
      amount: bidAmount,
      timestamp: new Date(),
    };
    setBidHistory((prev) => [...prev, newBid]);
    placeBid(bidAmount);
  };

  const handleExit = () => {
    const confirmExit = window.confirm(
      "Are you sure you want to exit the auction?"
    );
    if (confirmExit) {
      navigate("/", { replace: true });
    }
  };

  const handleNextPlayer = () => {
    setPlayerIndex((prev) => (prev + 1) % MOCK_PLAYERS.length);
    setBidHistory([]);
  };

  const handlePrevPlayer = () => {
    setPlayerIndex((prev) =>
      prev === 0 ? MOCK_PLAYERS.length - 1 : prev - 1
    );
    setBidHistory([]);
  };

  const modeName =
    state?.mode === "ipl2026"
      ? "IPL 2026 Mock Auction"
      : state?.mode === "legends"
      ? "Legends Auction"
      : state?.mode === "mega"
      ? "Mega Auction"
      : "Cricket Auction";

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* ───── Header ───── */}
      <header className="shrink-0 border-b border-slate-700/50 bg-gradient-to-r from-slate-900/95 via-slate-900/95 to-slate-800/95 backdrop-blur-sm">
        <div className="px-6 py-4 flex items-center justify-between">
          {/* Left */}
          <div>
            <h1
              className="text-2xl font-black uppercase tracking-tighter"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}
            >
              Cricket{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #22c55e, #16a34a)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Auction
              </span>{" "}
              System
            </h1>
            <p
              className="text-sm text-slate-500 mt-0.5"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {modeName}
              {state?.name && (
                <span className="ml-3 text-slate-600">
                  • Playing as{" "}
                  <strong className="text-slate-400">{state.name}</strong>
                </span>
              )}
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            {/* Tags */}
            <div className="hidden md:flex gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs border"
                style={{
                  fontFamily: "var(--font-condensed)",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  background: "rgba(59,130,246,0.1)",
                  borderColor: "rgba(59,130,246,0.3)",
                  color: "#60a5fa",
                }}
              >
                Cricket
              </span>
              <span
                className="px-3 py-1 rounded-full text-xs border"
                style={{
                  fontFamily: "var(--font-condensed)",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  background: "rgba(168,85,247,0.1)",
                  borderColor: "rgba(168,85,247,0.3)",
                  color: "#c084fc",
                }}
              >
                {modeName}
              </span>
            </div>

            {/* Current player quick-info */}
            <div className="text-right hidden lg:block">
              <div
                className="text-[10px] uppercase tracking-widest text-slate-500"
                style={{ fontFamily: "var(--font-condensed)", fontWeight: 600 }}
              >
                Current Auction
              </div>
              <div
                className="text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-player)" }}
              >
                {player.name}
              </div>
            </div>

            {/* Exit button */}
            <button
              onClick={handleExit}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                fontFamily: "var(--font-ui)",
                fontWeight: 600,
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.25)",
                color: "#f87171",
              }}
            >
              Exit
            </button>
          </div>
        </div>
      </header>

      {/* ───── Main 3-Column Layout ───── */}
      <div className="flex flex-1 min-h-0">
        {/* Left Sidebar — Teams */}
        <div className="w-64 shrink-0 hidden md:block overflow-hidden">
          <TeamList
            teams={cricketTeams}
            leadingTeamId={leadingTeamId}
            activeTeam={selectedTeam.name}
          />
        </div>

        {/* Center — Player Card */}
        <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900/50 to-slate-900">
          <PlayerCard player={player} />

          {/* Player Navigation */}
          <div className="shrink-0 px-8 py-4 border-t border-slate-700/50 bg-gradient-to-t from-slate-900 to-transparent flex items-center justify-between">
            <button
              onClick={handlePrevPlayer}
              className="px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                fontFamily: "var(--font-ui)",
                background: "rgba(51,65,85,0.5)",
                border: "1px solid rgba(71,85,105,0.5)",
                color: "#cbd5e1",
              }}
            >
              ← Previous
            </button>
            <span
              className="text-sm text-slate-500"
              style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.08em" }}
            >
              Player {playerIndex + 1} of {MOCK_PLAYERS.length}
            </span>
            <button
              onClick={handleNextPlayer}
              className="px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                fontFamily: "var(--font-ui)",
                background: "rgba(51,65,85,0.5)",
                border: "1px solid rgba(71,85,105,0.5)",
                color: "#cbd5e1",
              }}
            >
              Next →
            </button>
          </div>
        </div>

        {/* Right Sidebar — Live Auction Panel + Bid Bar */}
        <div className="w-96 shrink-0 flex flex-col border-l border-slate-700/50 bg-gradient-to-b from-slate-900 via-slate-900/50 to-slate-900 overflow-hidden">
          {/* Scrollable Live Auction Panel */}
          <div className="flex-1 overflow-y-auto p-6">
            <LiveAuctionPanel
              currentBid={currentBid}
              activeTeam={selectedTeam.name}
              timeLeft={timer}
              bidHistory={bidHistory}
            />
          </div>

          {/* Sticky Bid Bar at bottom */}
          <div className="shrink-0 border-t border-slate-700/50 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent p-6">
            <BidBar
              currentBid={currentBid}
              minBid={currentBid + 1}
              maxBid={1000}
              increment={10}
              onBidSubmit={handleBidSubmit}
              activeTeam={selectedTeam.name}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CricketAuctionRoom;
