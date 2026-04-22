import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { COLORS, AUCTION_COLORS } from "../theme/colors";

const cricketTeams = ["MI", "CSK", "RCB", "KKR", "DC", "PBKS", "RR", "SRH", "GT", "LSG"];

const kabaddiTeams = [
  "Bengal Warriorz",
  "Bengaluru Bulls",
  "Dabang Delhi KC",
  "Gujarat Giants",
  "Haryana Steelers",
  "Jaipur Pink Panthers",
  "Patna Pirates",
  "Puneri Paltan",
  "Tamil Thalaivas",
  "Telugu Titans",
  "U Mumba",
  "UP Yoddhas",
];

type Sport = "cricket" | "kabaddi";

const LandingPage = () => {
  const navigate = useNavigate();
  const [sport, setSport] = useState<Sport>("cricket");
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [name, setName] = useState("");

  const teams = sport === "cricket" ? cricketTeams : kabaddiTeams;

  const handleSportChange = (nextSport: Sport) => {
    setSport(nextSport);
    setSelectedTeam(null);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 ${COLORS.text.primary} flex flex-col items-center justify-center px-4`}>
      <h1 className="text-5xl md:text-7xl text-center leading-tight" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}>
        Play Auction
        <br />
        <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          with Friends
        </span>
      </h1>

      <div className="flex gap-4 mt-8 flex-wrap justify-center">
        <div className={`px-5 py-3 rounded-xl bg-green-500/20 ${AUCTION_COLORS.border.accent} border backdrop-blur-md`} style={{ fontFamily: "var(--font-condensed)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>
          2026 Official List - 350 players
        </div>
      </div>

      <div className={`mt-10 w-full max-w-3xl bg-slate-800/50 backdrop-blur-xl border ${AUCTION_COLORS.border.light} rounded-3xl p-8 shadow-2xl`}>
        <div className={`flex ${AUCTION_COLORS.bg.darkMedium} bg-opacity-50 rounded-xl p-1 mb-6`}>
          <button
            onClick={() => handleSportChange("cricket")}
            className={`flex-1 py-2 rounded-lg ${
              sport === "cricket"
                ? `${COLORS.gradient.header} text-white`
                : `${COLORS.text.tertiary}`
            }`}
            style={{ fontFamily: "var(--font-ui)", fontWeight: 700, letterSpacing: "0.06em" }}
          >
            Cricket
          </button>

          <button
            onClick={() => handleSportChange("kabaddi")}
            className={`flex-1 py-2 rounded-lg ${
              sport === "kabaddi"
                ? `${AUCTION_COLORS.primary.greenBg} text-white`
                : `${COLORS.text.tertiary}`
            }`}
            style={{ fontFamily: "var(--font-ui)", fontWeight: 700, letterSpacing: "0.06em" }}
          >
            Kabaddi
          </button>
        </div>

        <div className="mb-6">
          <label className={`text-sm ${COLORS.text.tertiary}`} style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.06em", textTransform: "uppercase" as const }}>Your Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter your name"
            className={`w-full mt-2 p-3 rounded-xl bg-slate-900/60 border ${AUCTION_COLORS.border.light} focus:outline-none focus:ring-2 focus:ring-green-500 ${COLORS.text.primary}`}
            style={{ fontFamily: "var(--font-body)" }}
          />
        </div>

        <div>
          <p className={`text-sm ${COLORS.text.tertiary} mb-3`} style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.06em", textTransform: "uppercase" as const }}>Choose Your Team</p>

          <div className="flex flex-wrap gap-3">
            {teams.map((team) => (
              <button
                key={team}
                onClick={() => setSelectedTeam(team)}
                className={`px-4 py-2 rounded-full transition transform
                  ${
                    selectedTeam === team
                      ? `${COLORS.gradient.header} scale-110 shadow-lg text-white`
                      : `${AUCTION_COLORS.bg.darkMedium} bg-opacity-50 hover:bg-green-500/30 hover:scale-105 ${COLORS.text.secondary}`
                  }`}
                style={{ fontFamily: "var(--font-ui)", fontWeight: 600 }}
              >
                {team}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            const destination = sport === "cricket" ? "/mode" : "/waiting-room";
            navigate(destination, {
              state: {
                name,
                team: selectedTeam,
                sport,
              },
            });
          }}
          disabled={!name || !selectedTeam}
          className={`mt-8 w-full py-3 rounded-xl ${COLORS.gradient.header} text-lg disabled:opacity-50 ${COLORS.text.primary}`}
          style={{ fontFamily: "var(--font-ui)", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" as const }}
        >
          Start Auction
        </button>
      </div>

      <p className={`mt-8 ${COLORS.text.disabled} text-sm`} style={{ fontFamily: "var(--font-body)" }}>
        Made with care by Gowtham
      </p>
    </div>
  );
};

export default LandingPage;
