import { useState, useEffect } from "react";
import PlayerCard from "../components/auction/PlayerCard";
import BidBar from "../components/auction/BidBar";
import LiveAuctionPanel from "../components/auction/LiveAuctionPanel";
import { TeamList } from "../components/auction/TeamList";
import ConnectionStatus from "../components/auction/ConnectionStatus";
import AuctionEventOverlay from "../components/auction/AuctionEventOverlay";
import useAuction from "../hooks/useAuction";
import { getPlayersBySport } from "../services/api";
import { useNavigate, useLocation } from "react-router-dom";
import type { PlayerResponse } from "../types/auction";

interface BidHistory {
  team: string;
  amount: number;
  timestamp: Date;
}

const CricketAuctionRoom: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Auction ID — from router state (created in waiting room) or fallback
  const auctionId: number = state?.auctionId ?? 9;

  // ── Players from backend ────────────────────────────
  const [players, setPlayers] = useState<PlayerResponse[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [playersLoading, setPlayersLoading] = useState(true);
  const [bidHistory, setBidHistory] = useState<BidHistory[]>([]);

  useEffect(() => {
    let cancelled = false;
    setPlayersLoading(true);

    getPlayersBySport("CRICKET", auctionId)
      .then((data) => {
        if (!cancelled && data.length > 0) {
          setPlayers(data);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch players:", err);
      })
      .finally(() => {
        if (!cancelled) setPlayersLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [auctionId]);

  // Current player (from fetched list or from WS currentPlayer)
  const playerFromList = players[playerIndex] ?? null;

  // Map PlayerResponse → shape expected by PlayerCard
  const player = playerFromList
    ? {
        id: playerFromList.id,
        name: playerFromList.name ?? "Unknown",
        role: playerFromList.role ?? "Player",
        image: playerFromList.imageUrl ?? undefined,
        basePrice: playerFromList.basePrice ?? 100,
        country: undefined as string | undefined,
        runs: undefined as number | undefined,
        average: undefined as number | undefined,
        strikeRate: undefined as number | undefined,
      }
    : {
        id: 0,
        name: "Loading…",
        role: "—",
        basePrice: 0,
      };

  // ── Parse stats JSON if available ───────────────────
  if (playerFromList?.stats) {
    try {
      const stats = JSON.parse(playerFromList.stats);
      player.runs = stats.runs;
      player.average = stats.average;
      player.strikeRate = stats.strikeRate;
      player.country = stats.country;
    } catch {
      // stats not JSON, ignore
    }
  }

  // ── Team selection from router state ────────────────
  const selectedTeamName =
    typeof state?.team === "string" ? state.team : state?.team?.name;

  // ── Auction hook (WebSocket + REST) ─────────────────
  const [selectedTeamId, setSelectedTeamId] = useState(1);

  const {
    currentBid,
    leadingTeamId,
    leadingTeamName,
    timer,
    auctionEvent,
    isConnected,
    teams: backendTeams,
    currentPlayer: wsCurrentPlayer,
    loading: auctionLoading,
    error: auctionError,
    placeBid,
  } = useAuction({
    auctionId,
    teamId: selectedTeamId,
    playerId: player.id,
    basePrice: player.basePrice,
  });

  // Use backend teams — map to the shape TeamList expects
  const cricketTeams = backendTeams.map((t) => ({
    id: t.id,
    name: t.name,
    budget: t.purse,
    spent: t.purse - t.remainingPurse,
  }));

  const selectedTeam =
    cricketTeams.find((t) => t.name === selectedTeamName) ?? cricketTeams[0];

  // Update selectedTeamId when teams load from backend
  useEffect(() => {
    if (backendTeams.length > 0 && selectedTeamName) {
      const found = backendTeams.find((t) => t.name === selectedTeamName);
      if (found) setSelectedTeamId(found.id);
    }
  }, [backendTeams, selectedTeamName]);

  // If WS pushes a new current player, sync the index
  useEffect(() => {
    if (wsCurrentPlayer && players.length > 0) {
      const idx = players.findIndex((p) => p.id === wsCurrentPlayer.id);
      if (idx >= 0) setPlayerIndex(idx);
    }
  }, [wsCurrentPlayer, players]);

  // ── Handlers ────────────────────────────────────────

  const handleBidSubmit = (bidAmount: number) => {
    const newBid: BidHistory = {
      team: selectedTeam?.name ?? "Unknown",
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
    setPlayerIndex((prev) => (prev + 1) % Math.max(players.length, 1));
    setBidHistory([]);
  };

  const handlePrevPlayer = () => {
    setPlayerIndex((prev) =>
      prev === 0 ? Math.max(players.length - 1, 0) : prev - 1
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
      : "BIDARENA";

  // ── Loading State ───────────────────────────────────
  if (playersLoading || auctionLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="text-center">
          <div
            className="w-16 h-16 border-4 border-green-500/30 border-t-green-500 rounded-full mx-auto mb-6"
            style={{ animation: "spin 1s linear infinite" }}
          />
          <p
            className="text-xl text-slate-300"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}
          >
            Connecting to Auction…
          </p>
          <p
            className="text-sm text-slate-500 mt-2"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Fetching players and teams from server
          </p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // ── Error State ─────────────────────────────────────
  if (auctionError && cricketTeams.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div
          className="text-center max-w-md p-8 rounded-2xl border"
          style={{
            background: "rgba(239,68,68,0.05)",
            borderColor: "rgba(239,68,68,0.2)",
          }}
        >
          <div className="text-5xl mb-4">⚠️</div>
          <h2
            className="text-xl text-red-400 font-bold mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Connection Failed
          </h2>
          <p
            className="text-sm text-slate-400 mb-6"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {auctionError}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105"
            style={{
              fontFamily: "var(--font-ui)",
              background: "rgba(239,68,68,0.15)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "#f87171",
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* SOLD/UNSOLD Overlay */}
      <AuctionEventOverlay event={auctionEvent} />

      {/* ───── Header ───── */}
      <header className="shrink-0 border-b border-slate-700/50 bg-gradient-to-r from-slate-900/95 via-slate-900/95 to-slate-800/95 backdrop-blur-sm">
        <div className="px-6 py-4 flex items-center justify-between">
          {/* Left */}
          <div>
            <h1
              className="text-2xl font-black uppercase tracking-tighter"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}
            >
              BIDARENA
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
            {/* Connection Status */}
            <ConnectionStatus connected={isConnected} />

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
            activeTeam={selectedTeam?.name}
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
              Player {playerIndex + 1} of {players.length || "—"}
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
              activeTeam={leadingTeamName ?? selectedTeam?.name ?? "—"}
              timeLeft={timer}
              bidHistory={bidHistory}
            />
          </div>

          {/* Sticky Bid Bar at bottom */}
          <div className="shrink-0 border-t border-slate-700/50 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent p-6">
            <BidBar
              currentBid={currentBid}
              minBid={currentBid + 1}
              maxBid={selectedTeam ? selectedTeam.budget - (selectedTeam.spent ?? 0) : 1000}
              increment={10}
              onBidSubmit={handleBidSubmit}
              activeTeam={selectedTeam?.name ?? "—"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CricketAuctionRoom;
