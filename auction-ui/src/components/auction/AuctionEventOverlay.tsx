import { useEffect, useState } from "react";
import type { AuctionEvent } from "../../types/auction";

interface AuctionEventOverlayProps {
  event: AuctionEvent | string | null;
  onDismiss?: () => void;
}

/**
 * Full-screen overlay that appears briefly when a player is SOLD or UNSOLD.
 * Auto-dismisses after 3 seconds.
 */
const AuctionEventOverlay = ({ event, onDismiss }: AuctionEventOverlayProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!event) return;

    const eventType = typeof event === "object" ? event.type : event;
    if (
      eventType === "SOLD" ||
      eventType === "UNSOLD"
    ) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        onDismiss?.();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [event, onDismiss]);

  if (!visible || !event) return null;

  const isSold =
    typeof event === "object" ? event.type === "SOLD" : event === "SOLD";

  const playerName =
    typeof event === "object" ? event.player?.name ?? "Player" : "Player";
  const winningTeam =
    typeof event === "object" ? event.winningTeam?.name ?? "" : "";
  const winningAmount =
    typeof event === "object" ? event.winningAmount : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: isSold
          ? "radial-gradient(ellipse at center, rgba(22,163,74,0.25) 0%, rgba(0,0,0,0.85) 70%)"
          : "radial-gradient(ellipse at center, rgba(239,68,68,0.2) 0%, rgba(0,0,0,0.85) 70%)",
        backdropFilter: "blur(8px)",
        animation: "fadeIn 0.3s ease-out",
      }}
    >
      <div
        className="text-center"
        style={{ animation: "scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      >
        {/* Status Badge */}
        <div
          className="inline-block px-8 py-3 rounded-full text-3xl font-black uppercase tracking-widest mb-6"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "0.15em",
            background: isSold
              ? "linear-gradient(135deg, #16a34a, #15803d)"
              : "linear-gradient(135deg, #dc2626, #b91c1c)",
            boxShadow: isSold
              ? "0 0 60px rgba(22,163,74,0.5), 0 0 120px rgba(22,163,74,0.2)"
              : "0 0 60px rgba(220,38,38,0.5), 0 0 120px rgba(220,38,38,0.2)",
            color: "white",
          }}
        >
          {isSold ? "🔨 SOLD!" : "⏱ UNSOLD"}
        </div>

        {/* Player Name */}
        <div
          className="text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-player)", letterSpacing: "0.02em" }}
        >
          {playerName}
        </div>

        {/* Details */}
        {isSold && winningTeam && (
          <div className="space-y-2">
            <div
              className="text-lg text-slate-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Acquired by{" "}
              <span
                className="text-green-400 font-bold"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                {winningTeam}
              </span>
            </div>
            {winningAmount != null && (
              <div
                className="text-5xl font-black text-green-400"
                style={{
                  fontFamily: "var(--font-display)",
                  textShadow: "0 0 30px rgba(74,222,128,0.4)",
                }}
              >
                ₹{winningAmount}L
              </div>
            )}
          </div>
        )}

        {!isSold && (
          <div
            className="text-lg text-red-300"
            style={{ fontFamily: "var(--font-body)" }}
          >
            No bids placed — returning to player pool
          </div>
        )}
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default AuctionEventOverlay;
