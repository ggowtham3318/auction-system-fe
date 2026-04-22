import SockJS from "sockjs-client";
import { Client, IMessage } from "@stomp/stompjs";

// Define Bid type
export interface Bid {
  playerId: number;
  amount: number;
  teamId: number;
}

let stompClient: Client | null = null;

export const connectWebSocket = (onMessageReceived: (data: Bid) => void) => {
  stompClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    debug: (str) => console.log(str),
  });

  stompClient.onConnect = () => {
    console.log("Connected to WebSocket");

    stompClient?.subscribe("/topic/bids", (message: IMessage) => {
      if (message.body) {
        const data: Bid = JSON.parse(message.body);
        onMessageReceived(data);
      }
    });
  };

  stompClient.activate();
};

export const sendBid = (bidData: Bid) => {
  if (stompClient && stompClient.connected) {
    stompClient.publish({
      destination: "/app/bid",
      body: JSON.stringify(bidData),
    });
  } else {
    console.error("WebSocket not connected");
  }
};