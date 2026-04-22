import Layout from "../components/layout/Layout";
import BidPanel from "../components/auction/BidPanel";
import { TeamList } from "../components/auction/TeamList";
import Timer from "../components/auction/Timer";
import useAuction from "../hooks/useAuction";
import { useNavigate, useLocation } from "react-router-dom";

const KABADDI_AUCTION_ID = 2;

const kabaddiTeams = [
    { id: 1, name: "Bengal Warriorz", budget: 400 },
    { id: 2, name: "Bengaluru Bulls", budget: 380 },
    { id: 3, name: "Dabang Delhi KC", budget: 390 },
    { id: 4, name: "Gujarat Giants", budget: 370 },
    { id: 5, name: "Haryana Steelers", budget: 385 },
    { id: 6, name: "Jaipur Pink Panthers", budget: 395 },
    { id: 7, name: "Patna Pirates", budget: 375 },
    { id: 8, name: "Puneri Paltan", budget: 360 },
    { id: 9, name: "Tamil Thalaivas", budget: 365 },
    { id: 10, name: "Telugu Titans", budget: 350 },
    { id: 11, name: "U Mumba", budget: 355 },
    { id: 12, name: "UP Yoddhas", budget: 345 },
];

const KabaddiAuctionRoom: React.FC = () => {
    const navigate = useNavigate();
    const { state } = useLocation();

    const player = {
        id: 1,
        name: "Pardeep Narwal",
        role: "Raider",
        basePrice: 150,
    };

    const selectedTeamName = typeof state?.team === "string" ? state.team : state?.team?.name;
    const selectedTeam = kabaddiTeams.find((team) => team.name === selectedTeamName) ?? kabaddiTeams[0];

    const { currentBid, leadingTeamId, timer, placeBid } = useAuction({
        auctionId: KABADDI_AUCTION_ID,
        teamId: selectedTeam.id,
        playerId: player.id,
        basePrice: player.basePrice,
    });

    const handleExit = () => {
        const confirmExit = window.confirm(
            "Are you sure you want to exit the auction?"
        );
        if (confirmExit) {
            navigate("/", { replace: true });
        }
    };

    return (
        <Layout>
            <div className="min-h-full bg-[#0f172a]">
                <div className="flex justify-between items-center p-6">
                    <div>
                        <h1 className="text-2xl" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}>Pro Kabaddi League Auction</h1>
                        <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>
                            {state?.name && (
                                <span>
                                    Playing as <strong>{state.name}</strong> - {" "}
                                </span>
                            )}
                            <span>
                                Team: <strong>{selectedTeam.name}</strong>
                            </span>
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Timer seconds={timer} />

                        <button
                            onClick={handleExit}
                            className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition"
                            style={{ fontFamily: "var(--font-ui)", fontWeight: 600 }}
                        >
                            Exit
                        </button>
                    </div>
                </div>

                <div className="px-6 pb-6">
                    <span className="px-4 py-1.5 rounded-full bg-green-500/20 border border-green-500/40 text-green-300 text-sm" style={{ fontFamily: "var(--font-condensed)", fontWeight: 700, letterSpacing: "0.06em" }}>
                        Kabaddi - PKL Auction
                    </span>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-[15rem_minmax(0,1fr)_22rem] gap-6 items-start px-6 pb-6">
                    <TeamList teams={kabaddiTeams} leadingTeamId={leadingTeamId} />

                    <div>
                        <div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 rounded-2xl shadow-2xl flex items-center gap-6">
                            <div className="w-32 h-32 rounded-xl border-4 border-white bg-green-800 flex items-center justify-center text-xl font-bold">
                                PKL
                            </div>
                            <div>
                                <h1 className="text-3xl text-white" style={{ fontFamily: "var(--font-player)", fontWeight: 700 }}>{player.name}</h1>
                                <p className="text-gray-200" style={{ fontFamily: "var(--font-body)" }}>{player.role}</p>
                                <p className="mt-2 text-xl" style={{ fontFamily: "var(--font-display)", color: "#F5A623", letterSpacing: "0.05em" }}>
                                    Base Price: Rs. {player.basePrice} L
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <BidPanel
                            currentBid={currentBid}
                            selectedTeamName={selectedTeam.name}
                            onBid={placeBid}
                        />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default KabaddiAuctionRoom;
