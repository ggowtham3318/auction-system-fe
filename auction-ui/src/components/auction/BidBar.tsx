import { Gavel } from "lucide-react";

type BidBarProps = {
  currentBid: number;
  minBid: number;
  maxBid: number;
  increment: number;
  onBidSubmit: (bidAmount: number) => void;
  activeTeam: string;
};

const BidBar = ({
  currentBid,
  minBid: _minBid,
  maxBid,
  increment,
  onBidSubmit,
  activeTeam,
}: BidBarProps) => {
  const nextBid = currentBid + increment;
  const canBid = nextBid <= maxBid;

  const handleBid = () => {
    if (canBid) {
      onBidSubmit(nextBid);
    }
  };

  return (
    <div className="space-y-8">
      {/* Current Bid Display */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 text-center">
        <div
          className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3"
          style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.12em" }}
        >
          Current Bid
        </div>
        <div
          className="text-5xl font-bold text-green-400 mb-2"
          style={{
            fontFamily: "var(--font-display)",
            textShadow: "0 0 20px rgba(74,222,128,0.3)",
          }}
        >
          ₹{currentBid}L
        </div>
        <div
          className="text-sm text-slate-400"
          style={{ fontFamily: "var(--font-body)" }}
        >
          by{" "}
          <span
            className="text-white font-semibold"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            {activeTeam}
          </span>
        </div>
      </div>

      {/* Next Bid Preview */}
      {canBid && (
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50 text-center">
          <div
            className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2"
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
      )}

      {/* Gavel Button */}
      <div className="flex flex-col items-center justify-center pt-6">
        <div className="group">
          <button
            onClick={handleBid}
            disabled={!canBid}
            aria-label="Place a bid"
            className={`mx-auto flex h-28 w-28 items-center justify-center rounded-full shadow-lg transition-all duration-300 active:scale-95 ${
              canBid
                ? "cursor-pointer hover:scale-105 hover:shadow-xl"
                : "cursor-not-allowed opacity-50"
            }`}
            style={{
              background: canBid
                ? "linear-gradient(135deg, #16a34a, #15803d)"
                : "rgba(51,65,85,0.4)",
              boxShadow: canBid
                ? "0 0 30px rgba(22,163,74,0.4), 0 8px 32px rgba(0,0,0,0.3)"
                : "none",
              border: canBid
                ? "2px solid rgba(34,197,94,0.3)"
                : "2px solid rgba(51,65,85,0.3)",
            }}
          >
            <Gavel
              className="transition-transform duration-300 group-hover:-rotate-12"
              style={{
                width: "3.5rem",
                height: "3.5rem",
                color: canBid ? "#fff" : "#475569",
              }}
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

      {/* Message when auction is closed */}
      {!canBid && (
        <div
          className="text-sm text-red-400 text-center font-medium px-4 py-3 rounded-lg"
          style={{
            fontFamily: "var(--font-body)",
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
          }}
        >
          Bidding limit reached at ₹{maxBid}L
        </div>
      )}
    </div>
  );
};

export default BidBar;
