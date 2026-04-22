export interface Bid {
  playerId: number;
  amount: number;
  teamId: number;
}

export function connectWebSocket(
  onMessageReceived: (data: Bid) => void
): void;

export function sendBid(bidData: Bid): void;
