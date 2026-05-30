import { useEffect, useState, useCallback, useRef } from "react";
import { connectWebSocket, sendBid } from "../services/websocket";
import { getAuction, getTeamsByAuction, getHighestBid } from "../services/api";
import type { BidUpdate, AuctionEvent } from "../types/auction";
import type { PlayerResponse, TeamResponse, AuctionResponse } from "../types/auction";

interface UseAuctionOptions {
  auctionId: number;
  teamId: number;
  playerId: number;
  basePrice: number;
  initialTimer?: number;
}

interface UseAuctionReturn {
  // Live state from WebSocket
  currentBid: number;
  leadingTeamId: number | null;
  leadingTeamName: string | null;
  timer: number;
  auctionEvent: AuctionEvent | string | null;
  isConnected: boolean;

  // REST-fetched data
  auction: AuctionResponse | null;
  currentPlayer: PlayerResponse | null;
  teams: TeamResponse[];
  loading: boolean;
  error: string | null;

  // Actions
  placeBid: (amount: number) => void;
}

const useAuction = ({
  auctionId,
  teamId,
  playerId,
  basePrice,
  initialTimer = 30,
}: UseAuctionOptions): UseAuctionReturn => {
  // ── Live state (from WebSocket) ──────────────────────
  const [currentBid, setCurrentBid] = useState(basePrice);
  const [leadingTeamId, setLeadingTeamId] = useState<number | null>(null);
  const [leadingTeamName, setLeadingTeamName] = useState<string | null>(null);
  const [timer, setTimer] = useState(initialTimer);
  const [auctionEvent, setAuctionEvent] = useState<AuctionEvent | string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  // ── REST-fetched data ────────────────────────────────
  const [auction, setAuction] = useState<AuctionResponse | null>(null);
  const [currentPlayer, setCurrentPlayer] = useState<PlayerResponse | null>(null);
  const [teams, setTeams] = useState<TeamResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Keep teamId in a ref so placeBid always uses the latest value
  // without needing to be in the useEffect dependency array
  const teamIdRef = useRef(teamId);
  teamIdRef.current = teamId;

  // ── Fetch initial data from REST ─────────────────────
  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      // Fetch auction and teams independently — don't let one failure block the other
      let auctionData = null;
      let teamsData: TeamResponse[] = [];

      // 1. Try to fetch auction info
      try {
        auctionData = await getAuction(auctionId);
        if (!cancelled) {
          setAuction(auctionData);
          if (auctionData.currentPlayer) {
            setCurrentPlayer(auctionData.currentPlayer);
          }
        }
      } catch (err) {
        console.warn("Could not fetch auction (may not exist yet):", err);
      }

      // 2. Try to fetch teams
      try {
        teamsData = await getTeamsByAuction(auctionId);
        if (!cancelled) setTeams(teamsData);
      } catch (err) {
        console.warn("Could not fetch teams:", err);
      }

      // 3. Try to get highest bid for current player
      if (auctionData?.currentPlayer?.id) {
        try {
          const highestBid = await getHighestBid(
            auctionId,
            auctionData.currentPlayer.id
          );
          if (!cancelled && highestBid) {
            setCurrentBid(highestBid.amount);
            setLeadingTeamId(highestBid.team.id);
            setLeadingTeamName(highestBid.team.name);
          }
        } catch {
          // No bids yet — that's fine, keep base price
        }
      }

      if (!cancelled) setLoading(false);
    };

    fetchData();
    return () => {
      cancelled = true;
    };
  }, [auctionId]);

  // ── WebSocket connection ─────────────────────────────
  useEffect(() => {
    const disconnect = connectWebSocket(
      auctionId,
      // Bid updates
      (data: BidUpdate) => {
        console.log("Live auction update", data);

        const amount = Number(
          data?.amount ?? data?.bidAmount ?? data?.currentBid
        );
        const team = Number(
          data?.team?.id ?? data?.teamId ?? data?.leadingTeamId
        );
        const teamName = data?.team?.name ?? null;

        if (!Number.isNaN(amount)) {
          setCurrentBid(amount);
        }

        if (!Number.isNaN(team)) {
          setLeadingTeamId(team);
        }

        if (teamName) {
          setLeadingTeamName(teamName);
        }
      },
      // Timer updates from server
      (seconds: number) => {
        setTimer(seconds);
      },
      // Auction events (SOLD/UNSOLD/next player)
      (event: AuctionEvent | string) => {
        console.log("Auction event:", event);
        setAuctionEvent(event);

        // Handle typed events
        if (typeof event === "object" && event.type === "PLAYER_CHANGE") {
          if (event.player) {
            setCurrentPlayer(event.player);
            setCurrentBid(event.player.basePrice ?? basePrice);
            setLeadingTeamId(null);
            setLeadingTeamName(null);
          }
        }

        // Refresh teams when player is sold (purse changes)
        if (
          typeof event === "object" &&
          (event.type === "SOLD" || event.type === "UNSOLD")
        ) {
          getTeamsByAuction(auctionId)
            .then(setTeams)
            .catch(console.error);
        }
      },
      // Connection state
      (connected: boolean) => {
        setIsConnected(connected);
      }
    );

    return disconnect;
  }, [auctionId, basePrice]);

  const placeBid = useCallback(
    (amount: number) => {
      sendBid({
        auctionId,
        teamId: teamIdRef.current,
        playerId,
        amount,
      });
    },
    [auctionId, playerId]
  );

  return {
    currentBid,
    leadingTeamId,
    leadingTeamName,
    timer,
    auctionEvent,
    isConnected,
    auction,
    currentPlayer,
    teams,
    loading,
    error,
    placeBid,
  };
};

export default useAuction;
