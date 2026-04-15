import { useNavigate, useLocation } from "react-router-dom";

const modes = [
  {
    id: "ipl2026",
    title: "IPL 2026 Mock Auction",
    desc: "350 players • Real retention",
    color: "from-orange-500 to-yellow-600",
  },
  {
    id: "legends",
    title: "Legends Auction",
    desc: "Top retired players",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "mega",
    title: "Mega Auction",
    desc: "All players • Big budget",
    color: "from-gray-600 to-gray-800",
  },
];

const AuctionModePage = () => {
  const navigate = useNavigate();
  const { state } = useLocation(); // from landing

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* Back */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 text-gray-400 hover:text-white"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold mb-6">Select Auction Mode</h1>

      <div className="space-y-4 max-w-2xl">

        {modes.map((mode) => (
          <div
            key={mode.id}
            onClick={() =>
              navigate("/cricket-auction", {
                state: {
                  ...state, // name, team, sport
                  mode: mode.id,
                },
              })
            }
            className={`cursor-pointer p-6 rounded-2xl bg-gradient-to-r ${mode.color} hover:scale-105 transition shadow-lg`}
          >
            <h2 className="text-xl font-bold">{mode.title}</h2>
            <p className="text-sm text-gray-200">{mode.desc}</p>
          </div>
        ))}

      </div>
    </div>
  );
};

export default AuctionModePage;