import { useEffect, useState, useCallback, useRef } from "react";
import { connectWebSocket, sendBid } from "../services/websocket";
import type { AuctionUpdate } from "../services/websocket";

interface UseAuctionOptions {
  auctionId: number;
  teamId: number;
  playerId: number;
  basePrice: number;
  initialTimer?: number;
}

interface UseAuctionReturn {
  currentBid: number;
  leadingTeamId: number | null;
  timer: number;
  placeBid: (amount: number) => void;
}

const useAuction = ({
  auctionId,
  teamId,
  playerId,
  basePrice,
  initialTimer = 30,
}: UseAuctionOptions): UseAuctionReturn => {
  const [currentBid, setCurrentBid] = useState(basePrice);
  const [leadingTeamId, setLeadingTeamId] = useState<number | null>(null);
  const [timer, setTimer] = useState(initialTimer);

  // Keep teamId in a ref so placeBid always uses the latest value
  // without needing to be in the useEffect dependency array
  const teamIdRef = useRef(teamId);
  teamIdRef.current = teamId;

  useEffect(() => {
    const disconnect = connectWebSocket(
      auctionId,
      (data: AuctionUpdate) => {
        console.log("Live auction update", data);

        const amount = Number(data?.amount ?? data?.bidAmount ?? data?.currentBid);
        const team = Number(data?.team?.id ?? data?.teamId ?? data?.leadingTeamId);

        if (!Number.isNaN(amount)) {
          setCurrentBid(amount);
        }

        if (!Number.isNaN(team)) {
          setLeadingTeamId(team);
        }
      },
      setTimer
    );

    return disconnect;
  }, [auctionId]);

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

  return { currentBid, leadingTeamId, timer, placeBid };
};

export default useAuction;
