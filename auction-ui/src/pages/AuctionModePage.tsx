import { useNavigate, useLocation } from "react-router-dom";
import { COLORS, AUCTION_COLORS } from "../theme/colors";

const modes = [
  {
    id: "ipl2026",
    title: "IPL 2026 Mock Auction",
    desc: "350 players • Real retention",
    color: "from-green-600 to-blue-600",
  },
  {
    id: "legends",
    title: "Legends Auction",
    desc: "Top retired players",
    color: "from-emerald-500 to-green-600",
  },
  {
    id: "mega",
    title: "Mega Auction",
    desc: "All players • Big budget",
    color: "from-slate-600 to-slate-800",
  },
];

const AuctionModePage = () => {
  const navigate = useNavigate();
  const { state } = useLocation(); // from landing

  return (
    <div className={`min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 ${COLORS.text.primary} p-6`}>

      {/* Back */}
      <button
        onClick={() => navigate("/")}
        className={`mb-6 ${COLORS.text.tertiary} hover:${COLORS.text.primary}`}
        style={{ fontFamily: "var(--font-ui)", fontWeight: 600 }}
      >
        ← Back
      </button>

      <h1 className="text-3xl mb-6" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}>Select Auction Mode</h1>

      <div className="space-y-4 max-w-2xl">

        {modes.map((mode) => (
          <div
            key={mode.id}
            onClick={() =>
              navigate("/waiting-room", {
                state: {
                  ...state, // name, team, sport
                  mode: mode.id,
                },
              })
            }
            className={`cursor-pointer p-6 rounded-2xl bg-gradient-to-r ${mode.color} hover:scale-105 transition shadow-lg border ${AUCTION_COLORS.border.light}`}
          >
            <h2 className={`text-xl ${COLORS.text.primary}`} style={{ fontFamily: "var(--font-player)", fontWeight: 700 }}>{mode.title}</h2>
            <p className={`text-sm ${COLORS.text.secondary}`} style={{ fontFamily: "var(--font-body)" }}>{mode.desc}</p>
          </div>
        ))}

      </div>
    </div>
  );
};

export default AuctionModePage;