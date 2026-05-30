import SockJS from "sockjs-client";
import { Client, type IMessage } from "@stomp/stompjs";
import type { BidUpdate, BidPayload, AuctionEvent } from "../types/auction";

/**
 * In dev the Vite proxy forwards /ws → http://localhost:8080/ws.
 * For production, set VITE_WS_URL to the real backend WS endpoint.
 */
const WS_URL: string = import.meta.env.VITE_WS_URL ?? "/ws";

// ── Flat params for sending bids from hooks ──────────────

export interface SendBidParams {
  auctionId: number;
  teamId: number;
  playerId: number;
  amount: number;
}

// ── WebSocket client ─────────────────────────────────────

let stompClient: Client | null = null;

/**
 * Connect to the backend WebSocket and subscribe to:
 *  - /topic/bids                        → bid updates
 *  - /topic/auction/{auctionId}/timer   → countdown timer (seconds remaining)
 *  - /topic/auction/{auctionId}         → auction events (SOLD/UNSOLD/next player)
 *
 * Returns a disconnect function for cleanup.
 */
export const connectWebSocket = (
  auctionId: number,
  onBidReceived: (data: BidUpdate) => void,
  onTimerUpdate: (seconds: number) => void,
  onAuctionEvent?: (data: AuctionEvent | string) => void,
  onConnectionChange?: (connected: boolean) => void
): (() => void) => {
  // Disconnect previous connection if any
  if (stompClient?.connected) {
    stompClient.deactivate();
  }

  stompClient = new Client({
    webSocketFactory: () => new SockJS(WS_URL),
    reconnectDelay: 5000,
    debug: (str) => console.log("[WS]", str),
  });

  stompClient.onConnect = () => {
    console.log("✅ Connected to WebSocket");
    onConnectionChange?.(true);

    // 1. Subscribe to bid updates
    stompClient?.subscribe("/topic/bids", (message: IMessage) => {
      if (message.body) {
        try {
          const data: BidUpdate = JSON.parse(message.body);
          onBidReceived(data);
        } catch (e) {
          console.error("Failed to parse bid message:", e);
        }
      }
    });

    // 2. Subscribe to timer updates for this auction
    stompClient?.subscribe(
      `/topic/auction/${auctionId}/timer`,
      (message: IMessage) => {
        if (message.body) {
          const seconds = Number(message.body);
          if (!Number.isNaN(seconds)) {
            onTimerUpdate(seconds);
          }
        }
      }
    );

    // 3. Subscribe to auction events (SOLD/UNSOLD/next player)
    stompClient?.subscribe(
      `/topic/auction/${auctionId}`,
      (message: IMessage) => {
        if (message.body && onAuctionEvent) {
          try {
            const data: AuctionEvent = JSON.parse(message.body);
            onAuctionEvent(data);
          } catch {
            // Could be a plain string like "SOLD to Team X" or "UNSOLD"
            onAuctionEvent(message.body);
          }
        }
      }
    );
  };

  stompClient.onStompError = (frame) => {
    console.error("❌ STOMP error:", frame.headers["message"], frame.body);
    onConnectionChange?.(false);
  };

  stompClient.onWebSocketClose = () => {
    console.warn("⚠️ WebSocket closed, will reconnect…");
    onConnectionChange?.(false);
  };

  stompClient.activate();

  // Return disconnect function
  return () => {
    onConnectionChange?.(false);
    stompClient?.deactivate();
    stompClient = null;
  };
};

/**
 * Send a bid to the backend via WebSocket.
 * Converts flat params into the nested entity shape the backend expects.
 */
export const sendBid = (params: SendBidParams) => {
  if (stompClient && stompClient.connected) {
    const payload: BidPayload = {
      auction: { id: params.auctionId },
      team: { id: params.teamId },
      player: { id: params.playerId },
      amount: params.amount,
    };

    stompClient.publish({
      destination: "/app/bid",
      body: JSON.stringify(payload),
    });
  } else {
    console.error("WebSocket not connected — cannot send bid");
  }
};

// Re-export types
export type { BidUpdate, AuctionEvent };