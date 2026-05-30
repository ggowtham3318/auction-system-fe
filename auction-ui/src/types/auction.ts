// ── Enums matching backend ───────────────────────────────

export type AuctionStatus = "UPCOMING" | "LIVE" | "ENDED";
export type SoldStatus = "UNSOLD" | "SOLD";
export type SportType = "CRICKET" | "KABADDI";

// ── Response DTOs (matches Spring Boot backend) ─────────

export interface PlayerResponse {
  id: number;
  name: string | null;
  sportType: string | null;
  role: string | null;
  basePrice: number | null;
  imageUrl: string | null;
  stats: string | null;
  currentBidDisplay: string | null;
}

export interface TeamResponse {
  id: number;
  name: string;
  purse: number;
  purseDisplay: string;
  remainingPurse: number;
  remainingPurseDisplay: string;
  auctionId: number;
}

export interface AuctionResponse {
  id: number;
  name: string;
  sportType: string;
  status: AuctionStatus;
  startTime: string | null;
  endTime: string | null;
  bidEndTime: string | null;
  currentPlayer: PlayerResponse | null;
}

export interface BidResponse {
  id: number;
  amount: number;
  bidTime: string;
  player: { id: number; name: string };
  team: { id: number; name: string };
  auction: { id: number };
}

// ── Request payloads ─────────────────────────────────────

export interface CreateAuctionRequest {
  name: string;
  sportType: string;
}

export interface CreatePlayerRequest {
  name: string;
  sportType: string;
  role: string;
  basePrice: number;
  imageUrl?: string;
  stats?: string;
}

export interface CreateTeamRequest {
  name: string;
  purse: number;
  auctionId: number;
}

export interface PlaceBidRequest {
  auctionId: number;
  teamId: number;
  playerId: number;
  amount: number;
}

// ── WebSocket event types ────────────────────────────────

export type AuctionEventType =
  | "PLAYER_CHANGE"
  | "SOLD"
  | "UNSOLD"
  | "AUCTION_END"
  | "AUCTION_START";

export interface AuctionEvent {
  type: AuctionEventType;
  auctionId: number;
  player?: PlayerResponse;
  winningTeam?: { id: number; name: string };
  winningAmount?: number;
  message?: string;
}

/** Shape of bid update received via WebSocket /topic/bids */
export interface BidUpdate {
  id?: number;
  amount?: number;
  bidTime?: string;
  player?: { id: number; name?: string; role?: string; basePrice?: number };
  team?: { id: number; name?: string };
  auction?: { id: number };
  // Fallback keys the hook also checks
  bidAmount?: number;
  currentBid?: number;
  teamId?: number;
  leadingTeamId?: number;
}

/** WebSocket bid payload (sent to /app/bid) */
export interface BidPayload {
  auction: { id: number };
  team: { id: number };
  player: { id: number };
  amount: number;
}
