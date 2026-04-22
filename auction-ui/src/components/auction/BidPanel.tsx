import { useState } from "react";
import { Gavel } from "lucide-react";

type BidPanelProps = {
  currentBid: number;
  selectedTeamName?: string;
  onBid: (amount: number) => void;
  timeLeft?: number;
};

const BidPanel = ({
  currentBid,
  selectedTeamName,
  onBid,
  timeLeft,
}: BidPanelProps) => {
  const bidSteps = [10, 20, 50, 100];
  const [customAmount, setCustomAmount] = useState<string>("");
  const nextBid = currentBid + bidSteps[0];

  const handleCustomBid = () => {
    const amount = Number(customAmount);
    if (amount > currentBid) {
      onBid(amount);
      setCustomAmount("");
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Current Bid Display */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center justify-between mb-1">
          <span
            className="text-xs uppercase tracking-widest text-slate-500"
            style={{
              fontFamily: "var(--font-condensed)",
              fontWeight: 700,
              letterSpacing: "0.12em",
            }}
          >
            Current Bid
          </span>
          {timeLeft !== undefined && (
            <div
              className="flex items-center gap-1.5 px-3 py-1 rounded-full"
              style={{
                background:
                  timeLeft <= 10
                    ? "rgba(239,68,68,0.15)"
                    : "rgba(34,197,94,0.1)",
                border: `1px solid ${
                  timeLeft <= 10
                    ? "rgba(239,68,68,0.3)"
                    : "rgba(34,197,94,0.2)"
                }`,
              }}
            >
              <span
                className={`text-xs font-mono font-bold ${
                  timeLeft <= 10 ? "text-red-400 animate-pulse" : "text-green-400"
                }`}
              >
                ⏱ {timeLeft}s
              </span>
            </div>
          )}
        </div>

        <div
          className="text-5xl font-black mt-2"
          style={{
            fontFamily: "var(--font-display)",
            background: "linear-gradient(135deg, #00E676, #00C853)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "0.03em",
            filter: "drop-shadow(0 0 20px rgba(0,230,118,0.3))",
          }}
        >
          ₹{currentBid}L
        </div>

        {selectedTeamName && (
          <p
            className="mt-3 text-sm text-slate-400"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Bidding as{" "}
            <span
              className="text-white font-semibold px-2 py-0.5 rounded-md"
              style={{
                fontFamily: "var(--font-ui)",
                background: "rgba(99,102,241,0.15)",
                border: "1px solid rgba(99,102,241,0.3)",
              }}
            >
              {selectedTeamName}
            </span>
          </p>
        )}
      </div>

      {/* Next Bid Preview */}
      <div className="px-6 py-4 border-b border-slate-700/30">
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50 text-center">
          <div
            className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-2"
            style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.12em" }}
          >
            Next Bid
          </div>
          <div
            className="text-3xl font-bold text-blue-400"
            style={{
              fontFamily: "var(--font-display)",
              textShadow: "0 0 16px rgba(96,165,250,0.3)",
            }}
          >
            ₹{nextBid}L
          </div>
        </div>
      </div>

      {/* Gavel Button — Center area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="group">
          <button
            onClick={() => onBid(nextBid)}
            aria-label="Place a bid"
            className="mx-auto flex h-28 w-28 items-center justify-center rounded-full shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-xl active:scale-95"
            style={{
              background: "linear-gradient(135deg, #16a34a, #15803d)",
              boxShadow:
                "0 0 30px rgba(22,163,74,0.4), 0 8px 32px rgba(0,0,0,0.3)",
              border: "2px solid rgba(34,197,94,0.3)",
            }}
          >
            <Gavel
              className="transition-transform duration-300 group-hover:-rotate-12"
              style={{ width: "3.5rem", height: "3.5rem", color: "#fff" }}
            />
          </button>
        </div>
        <p
          className="text-center text-sm text-slate-500 mt-4 uppercase tracking-wider"
          style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
        >
          Place your bid
        </p>
      </div>

      {/* Bid Controls - Sticky bottom */}
      <div className="border-t border-slate-700/50 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent p-6 space-y-4">
        {/* Quick bid buttons */}
        <div className="grid grid-cols-4 gap-2">
          {bidSteps.map((step) => {
            const amount = currentBid + step;
            return (
              <button
                key={step}
                onClick={() => onBid(amount)}
                className="group relative overflow-hidden rounded-xl py-3 transition-all duration-200 hover:scale-[1.03] active:scale-95"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))",
                  border: "1px solid rgba(34,197,94,0.25)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(34,197,94,0.1))",
                  }}
                />
                <span
                  className="relative text-green-400 text-xs font-bold block"
                  style={{
                    fontFamily: "var(--font-ui)",
                    letterSpacing: "0.04em",
                  }}
                >
                  +{step}L
                </span>
                <span
                  className="relative text-slate-500 text-[10px] block mt-0.5"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  ₹{amount}L
                </span>
              </button>
            );
          })}
        </div>

        {/* Custom bid */}
        <div className="flex gap-2">
          <input
            type="number"
            placeholder={`Min ₹${currentBid + 1}L`}
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="flex-1 bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 transition-all"
            style={{ fontFamily: "var(--font-ui)" }}
          />
          <button
            onClick={handleCustomBid}
            className="px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-95"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              fontFamily: "var(--font-ui)",
              letterSpacing: "0.04em",
              boxShadow: "0 0 20px rgba(99,102,241,0.3)",
            }}
          >
            Bid
          </button>
        </div>
      </div>
    </div>
  );
};

export default BidPanel;
