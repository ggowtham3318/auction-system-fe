import { useEffect, useState } from "react";
import { connectWebSocket, sendBid, Bid } from "../services/websocket";
import { COLORS, AUCTION_COLORS } from "../theme/colors";

const AuctionPage = () => {
  const [currentBid, setCurrentBid] = useState<number>(0);

  useEffect(() => {
    connectWebSocket((data: Bid) => {
      console.log("Received:", data);
      setCurrentBid(data.amount);
    });
  }, []);

  const handleBid = () => {
    const bidData: Bid = {
      playerId: 1,
      amount: currentBid + 1000,
      teamId: 2,
    };

    sendBid(bidData);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 ${COLORS.text.primary}`}>
      <h1
        className="text-4xl font-bold mb-4"
        style={{ fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}
      >
        Live Auction
      </h1>
      <h2
        className={`text-2xl mb-8 ${COLORS.primary.green}`}
        style={{ fontFamily: "var(--font-display)", textShadow: "0 0 20px rgba(74,222,128,0.3)" }}
      >
        Current Bid: ₹{currentBid}
      </h2>

      <button
        onClick={handleBid}
        className={`px-8 py-3 rounded-xl ${COLORS.gradient.header} font-semibold text-lg hover:scale-105 transition-all duration-200 active:scale-95`}
        style={{ fontFamily: "var(--font-ui)", fontWeight: 700, letterSpacing: "0.04em" }}
      >
        Place Bid
      </button>
    </div>
  );
};

export default AuctionPage;
