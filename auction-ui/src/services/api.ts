import axiosClient from "../api/axiosClient";
import type {
  AuctionResponse,
  PlayerResponse,
  TeamResponse,
  BidResponse,
  CreateAuctionRequest,
  CreatePlayerRequest,
  CreateTeamRequest,
  PlaceBidRequest,
} from "../types/auction";

// ── Auction APIs ─────────────────────────────────────────

export const getAuction = (auctionId: number) =>
  axiosClient.get<AuctionResponse>(`/auctions/${auctionId}`).then((r) => r.data);

export const createAuction = (data: CreateAuctionRequest) =>
  axiosClient.post<AuctionResponse>("/auctions", data).then((r) => r.data);

export const startAuction = (auctionId: number) =>
  axiosClient.post<AuctionResponse>(`/auctions/${auctionId}/start`).then((r) => r.data);

export const endAuction = (auctionId: number) =>
  axiosClient.post<AuctionResponse>(`/auctions/${auctionId}/end`).then((r) => r.data);

export const setCurrentPlayer = (auctionId: number, playerId: number) =>
  axiosClient
    .post<AuctionResponse>(`/auctions/${auctionId}/player/${playerId}`)
    .then((r) => r.data);

export const nextPlayer = (auctionId: number) =>
  axiosClient
    .post<AuctionResponse>(`/auctions/${auctionId}/next-player`)
    .then((r) => r.data);

// ── Player APIs ──────────────────────────────────────────

export const getAllPlayers = (auctionId?: number) => {
  const params = auctionId ? { auctionId } : undefined;
  return axiosClient.get<PlayerResponse[]>("/players", { params }).then((r) => r.data);
};

export const getPlayersBySport = (sport: string, auctionId?: number) => {
  const params = auctionId ? { auctionId } : undefined;
  return axiosClient
    .get<PlayerResponse[]>(`/players/sport/${sport}`, { params })
    .then((r) => r.data);
};

export const createPlayer = (data: CreatePlayerRequest) =>
  axiosClient.post<PlayerResponse>("/players", data).then((r) => r.data);

// ── Team APIs ────────────────────────────────────────────

export const getTeamsByAuction = (auctionId: number) =>
  axiosClient.get<TeamResponse[]>(`/teams/auction/${auctionId}`).then((r) => r.data);

export const createTeam = (data: CreateTeamRequest) =>
  axiosClient.post<TeamResponse>("/teams", data).then((r) => r.data);

// ── Bid APIs ─────────────────────────────────────────────

export const placeBidRest = (data: PlaceBidRequest) =>
  axiosClient.post<BidResponse>("/bids", data).then((r) => r.data);

export const getHighestBid = (auctionId: number, playerId: number) =>
  axiosClient
    .get<BidResponse>("/bids/highest", { params: { auctionId, playerId } })
    .then((r) => r.data);

export const finalizeWinner = (auctionId: number, playerId: number) =>
  axiosClient
    .post<BidResponse>("/bids/finalize", null, { params: { auctionId, playerId } })
    .then((r) => r.data);

// ── Health Check ─────────────────────────────────────────

export const testBidApi = () =>
  axiosClient.get<string>("/bids/test").then((r) => r.data);

// ── Re-export types for convenience ──────────────────────

export type {
  AuctionResponse,
  PlayerResponse,
  TeamResponse,
  BidResponse,
  CreateAuctionRequest,
  CreatePlayerRequest,
  CreateTeamRequest,
  PlaceBidRequest,
};
