import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

// Teams Data
const cricketTeams = ["MI", "CSK", "RCB", "KKR", "DC", "PBKS", "RR", "SRH", "GT", "LSG"];

const kabaddiTeams = [
  "BW", "BB", "DDKC", "GG", "HS", "JPP", "PAT", "PUN", "TAM", "TEL", "UM", "UPY"
];

const LandingPage = () => {
  const navigate = useNavigate();

  // 🔥 STATES
  const [sport, setSport] = useState<"cricket" | "kabaddi">("cricket");
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [name, setName] = useState("");

  // 🔁 Dynamic Teams
  const teams = sport === "cricket" ? cricketTeams : kabaddiTeams;

  // 🔁 Reset team when sport changes
  useEffect(() => {
    setSelectedTeam(null);
  }, [sport]);

  
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex flex-col items-center justify-center px-4">

      {/* Heading */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-center leading-tight">
        Play Auction
        <br />
        <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          with Friends
        </span>
      </h1>

      {/* Cards */}
      <div className="flex gap-4 mt-8 flex-wrap justify-center">
        <div className="px-5 py-3 rounded-xl bg-orange-500/20 border border-orange-500/30 backdrop-blur-md">
          🔥 2026 Official List • 350 players
        </div>

      </div>

      {/* Glass Card */}
      <div className="mt-10 w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">

        {/* 🔥 Toggle */}
        <div className="flex bg-white/10 rounded-xl p-1 mb-6">
          <button
            onClick={() => setSport("cricket")}
            className={`flex-1 py-2 rounded-lg font-semibold ${
              sport === "cricket"
                ? "bg-orange-500"
                : "text-gray-300"
            }`}
          >
            🏏 Cricket
          </button>

          <button
            onClick={() => setSport("kabaddi")}
            className={`flex-1 py-2 rounded-lg font-semibold ${
              sport === "kabaddi"
                ? "bg-green-500"
                : "text-gray-300"
            }`}
          >
            🤼 Kabaddi
          </button>
        </div>

        {/* Name Input */}
        <div className="mb-6">
          <label className="text-sm text-gray-300">Your Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter your name"
            className="w-full mt-2 p-3 rounded-xl bg-black/40 border border-white/20 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Team Selection */}
        <div>
          <p className="text-sm text-gray-300 mb-3">Choose Your Team</p>

          <div className="flex flex-wrap gap-3">
            {teams.map((team) => (
              <button
                key={team}
                onClick={() => setSelectedTeam(team)}
                className={`px-4 py-2 rounded-full font-semibold transition transform
                  ${
                    selectedTeam === team
                      ? "bg-orange-500 scale-110 shadow-lg"
                      : "bg-white/10 hover:bg-orange-500 hover:scale-105"
                  }`}
              >
                {team}
              </button>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={() => {
            const destination = sport === "cricket" ? "/mode" : "/kabaddi-auction";
            navigate(destination, {
              state: {
                name,
                team: selectedTeam,
                sport,
              },
            });
          }}
          disabled={!name || !selectedTeam}
          className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 font-bold text-lg disabled:opacity-50"
        >
          Start Auction 🚀
        </button>

      </div>

      {/* Footer */}
      <p className="mt-8 text-gray-500 text-sm">
        Made with ❤️ by Gowtham
      </p>
    </div>
  );
};

export default LandingPage;