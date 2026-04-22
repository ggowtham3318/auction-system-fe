import { useState, useEffect } from "react";

interface BidHistory {
  team: string;
  amount: number;
  timestamp: Date;
}

type LiveAuctionPanelProps = {
  currentBid: number;
  activeTeam: string;
  timeLeft: number;
  bidHistory: BidHistory[];
};

const LiveAuctionPanel = ({
  currentBid,
  activeTeam,
  timeLeft,
  bidHistory,
}: LiveAuctionPanelProps) => {
  const [displayTime, setDisplayTime] = useState(timeLeft);

  useEffect(() => {
    setDisplayTime(timeLeft);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-6">
      {/* Status Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
          <div
            className="text-xs uppercase tracking-widest text-slate-400 font-semibold flex items-center gap-2"
            style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.12em" }}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </span>
            LIVE AUCTION
          </div>
          <div
            className="text-xs uppercase tracking-widest text-slate-500 font-semibold"
            style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
          >
            Auction System
          </div>
        </div>
      </div>

      {/* Auction Info Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Timer */}
        <div className="bg-gradient-to-br from-red-900/30 to-red-900/10 rounded-lg p-4 border border-red-500/30">
          <div
            className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-2"
            style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
          >
            Time Remaining
          </div>
          <div
            className="text-3xl font-mono font-bold text-red-400"
            style={{ fontFamily: "var(--font-mono)", textShadow: "0 0 12px rgba(248,113,113,0.3)" }}
          >
            {formatTime(displayTime)}
          </div>
        </div>

        {/* Active Team */}
        <div className="bg-gradient-to-br from-blue-900/30 to-blue-900/10 rounded-lg p-4 border border-blue-500/30">
          <div
            className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2"
            style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
          >
            Bidding: Active Team
          </div>
          <div
            className="text-2xl font-bold text-blue-300"
            style={{ fontFamily: "var(--font-player)" }}
          >
            {activeTeam}
          </div>
        </div>
      </div>

      {/* Current Bid Highlight */}
      <div className="bg-gradient-to-r from-green-500/20 via-emerald-500/20 to-green-500/20 rounded-lg p-6 border-2 border-green-500/50 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-400 opacity-75" />
        <div
          className="text-xs uppercase tracking-widest text-green-300 font-semibold mb-2"
          style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
        >
          Current Highest Bid
        </div>
        <div
          className="text-4xl font-bold text-green-400 mb-2"
          style={{
            fontFamily: "var(--font-display)",
            textShadow: "0 0 20px rgba(74,222,128,0.3)",
          }}
        >
          ₹{currentBid}L
        </div>
        <div className="flex items-center justify-between">
          <span
            className="text-sm text-green-300/80"
            style={{ fontFamily: "var(--font-body)" }}
          >
            by{" "}
            <strong style={{ fontFamily: "var(--font-ui)" }}>{activeTeam}</strong>
          </span>
          <span
            className="text-xs px-3 py-1 bg-green-500/30 rounded-full text-green-300 font-semibold"
            style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.06em" }}
          >
            Inc: ₹1L
          </span>
        </div>
      </div>

      {/* Bid History */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3
            className="text-sm font-bold uppercase tracking-widest text-slate-300"
            style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
          >
            Bid History
          </h3>
          <span
            className="text-xs text-slate-500"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {bidHistory.length} bids
          </span>
        </div>

        {bidHistory.length === 0 ? (
          <div className="bg-slate-800/40 rounded-lg p-4 border border-slate-700/50 text-center">
            <p
              className="text-sm text-slate-500"
              style={{ fontFamily: "var(--font-body)" }}
            >
              No bids placed yet. Be the first!
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {[...bidHistory].reverse().map((bid, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-300 ${
                  idx === 0
                    ? "bg-green-500/20 border-green-500/50 shadow-lg shadow-green-500/20"
                    : "bg-slate-800/40 border-slate-700/50 hover:border-slate-600/50"
                }`}
              >
                <div>
                  <div
                    className="font-semibold text-slate-200"
                    style={{ fontFamily: "var(--font-ui)" }}
                  >
                    {bid.team}
                  </div>
                  <div
                    className="text-xs text-slate-500"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {bid.timestamp.toLocaleTimeString()}
                  </div>
                </div>
                <div
                  className={`font-bold text-lg ${
                    idx === 0 ? "text-green-400" : "text-slate-300"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  ₹{bid.amount}L
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Auction Status Info */}
      <div className="bg-slate-800/40 rounded-lg p-4 border border-slate-700/50 space-y-2">
        <div
          className="text-xs uppercase tracking-widest text-slate-400 font-semibold"
          style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
        >
          Auction Details
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs text-slate-400">
          <div style={{ fontFamily: "var(--font-body)" }}>
            <span className="text-slate-500">Min Bid Increment:</span>
            <span
              className="ml-2 text-slate-200 font-semibold"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              ₹1L
            </span>
          </div>
          <div style={{ fontFamily: "var(--font-body)" }}>
            <span className="text-slate-500">Max Price:</span>
            <span
              className="ml-2 text-slate-200 font-semibold"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              ₹1000L
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveAuctionPanel;
