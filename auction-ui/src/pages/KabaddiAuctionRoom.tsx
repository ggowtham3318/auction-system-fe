import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import BidPanel from "../components/auction/BidPanel";
import { TeamList } from "../components/auction/TeamList";
import Timer from "../components/auction/Timer";
import ConnectionStatus from "../components/auction/ConnectionStatus";
import AuctionEventOverlay from "../components/auction/AuctionEventOverlay";
import useAuction from "../hooks/useAuction";
import { getPlayersBySport } from "../services/api";
import { useNavigate, useLocation } from "react-router-dom";
import type { PlayerResponse } from "../types/auction";

const KabaddiAuctionRoom: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Auction ID — from router state or fallback
  const auctionId: number = state?.auctionId ?? 9;

  // ── Players from backend ────────────────────────────
  const [players, setPlayers] = useState<PlayerResponse[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [playersLoading, setPlayersLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setPlayersLoading(true);

    getPlayersBySport("KABADDI", auctionId)
      .then((data) => {
        if (!cancelled && data.length > 0) {
          setPlayers(data);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch kabaddi players:", err);
      })
      .finally(() => {
        if (!cancelled) setPlayersLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [auctionId]);

  // Current player
  const playerFromList = players[playerIndex] ?? null;
  const player = playerFromList
    ? {
        id: playerFromList.id,
        name: playerFromList.name ?? "Unknown",
        role: playerFromList.role ?? "Player",
        basePrice: playerFromList.basePrice ?? 100,
      }
    : { id: 0, name: "Loading…", role: "—", basePrice: 0 };

  // ── Team selection from router state ────────────────
  const selectedTeamName =
    typeof state?.team === "string" ? state.team : state?.team?.name;

  // ── Auction hook ────────────────────────────────────
  const [selectedTeamId, setSelectedTeamId] = useState(1);

  const {
    currentBid,
    leadingTeamId,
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

  // Map backend teams
  const kabaddiTeams = backendTeams.map((t) => ({
    id: t.id,
    name: t.name,
    budget: t.purse,
    spent: t.purse - t.remainingPurse,
  }));

  const selectedTeam =
    kabaddiTeams.find((t) => t.name === selectedTeamName) ?? kabaddiTeams[0];

  // Update selectedTeamId when teams load from backend
  useEffect(() => {
    if (backendTeams.length > 0 && selectedTeamName) {
      const found = backendTeams.find((t) => t.name === selectedTeamName);
      if (found) setSelectedTeamId(found.id);
    }
  }, [backendTeams, selectedTeamName]);

  // Sync player index when WS pushes a new current player
  useEffect(() => {
    if (wsCurrentPlayer && players.length > 0) {
      const idx = players.findIndex((p) => p.id === wsCurrentPlayer.id);
      if (idx >= 0) setPlayerIndex(idx);
    }
  }, [wsCurrentPlayer, players]);

  const handleExit = () => {
    const confirmExit = window.confirm(
      "Are you sure you want to exit the auction?"
    );
    if (confirmExit) {
      navigate("/", { replace: true });
    }
  };

  // ── Loading State ───────────────────────────────────
  if (playersLoading || auctionLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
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
          </div>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </Layout>
    );
  }

  // ── Error State ─────────────────────────────────────
  if (auctionError && kabaddiTeams.length === 0) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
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
              className="px-6 py-2.5 rounded-lg text-sm font-semibold"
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
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-full bg-[#0f172a]">
        {/* SOLD/UNSOLD Overlay */}
        <AuctionEventOverlay event={auctionEvent} />

        <div className="flex justify-between items-center p-6">
          <div>
            <h1
              className="text-2xl"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}
            >
              Pro Kabaddi League Auction
            </h1>
            <p
              className="text-sm text-gray-500 mt-1"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {state?.name && (
                <span>
                  Playing as <strong>{state.name}</strong> -{" "}
                </span>
              )}
              <span>
                Team: <strong>{selectedTeam?.name ?? "—"}</strong>
              </span>
            </p>
          </div>

          <div className="flex gap-3 items-center">
            <ConnectionStatus connected={isConnected} />
            <Timer seconds={timer} />

            <button
              onClick={handleExit}
              className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition"
              style={{ fontFamily: "var(--font-ui)", fontWeight: 600 }}
            >
              Exit
            </button>
          </div>
        </div>

        <div className="px-6 pb-6">
          <span
            className="px-4 py-1.5 rounded-full bg-green-500/20 border border-green-500/40 text-green-300 text-sm"
            style={{
              fontFamily: "var(--font-condensed)",
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            Kabaddi - PKL Auction
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[15rem_minmax(0,1fr)_22rem] gap-6 items-start px-6 pb-6">
          <TeamList teams={kabaddiTeams} leadingTeamId={leadingTeamId} />

          <div>
            <div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 rounded-2xl shadow-2xl flex items-center gap-6">
              <div className="w-32 h-32 rounded-xl border-4 border-white bg-green-800 flex items-center justify-center text-xl font-bold">
                PKL
              </div>
              <div>
                <h1
                  className="text-3xl text-white"
                  style={{ fontFamily: "var(--font-player)", fontWeight: 700 }}
                >
                  {player.name}
                </h1>
                <p
                  className="text-gray-200"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {player.role}
                </p>
                <p
                  className="mt-2 text-xl"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "#F5A623",
                    letterSpacing: "0.05em",
                  }}
                >
                  Base Price: Rs. {player.basePrice} L
                </p>
              </div>
            </div>
          </div>

          <div>
            <BidPanel
              currentBid={currentBid}
              selectedTeamName={selectedTeam?.name}
              onBid={placeBid}
              timeLeft={timer}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default KabaddiAuctionRoom;
