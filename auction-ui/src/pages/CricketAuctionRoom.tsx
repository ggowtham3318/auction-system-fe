import Layout from "../components/layout/Layout";
import PlayerCard from "../components/auction/PlayerCard";
import BidPanel from "../components/auction/BidPanel";
import { TeamList } from "../components/auction/TeamList";
import Timer from "../components/auction/Timer";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const cricketTeams = [
    { id: 1, name: "CSK", budget: 500 },
    { id: 2, name: "MI", budget: 450 },
    { id: 3, name: "RCB", budget: 480 },
    { id: 4, name: "KKR", budget: 460 },
    { id: 5, name: "DC", budget: 470 },
    { id: 6, name: "PBKS", budget: 490 },
    { id: 7, name: "RR", budget: 475 },
    { id: 8, name: "SRH", budget: 465 },
    { id: 9, name: "GT", budget: 455 },
    { id: 10, name: "LSG", budget: 440 },
];

const CricketAuctionRoom: React.FC = () => {
    const navigate = useNavigate();
    const { state } = useLocation();
    const [currentBid, setCurrentBid] = useState(200);

    const player = {
        id: 1,
        name: "Virat Kohli",
        role: "Batsman",
        basePrice: 200,
        image: "/players/kohli.png",
    };

    // 🔥 Exit Handler
    const handleExit = () => {
        const confirmExit = window.confirm(
            "Are you sure you want to exit the auction?"
        );
        if (confirmExit) {
            navigate("/", { replace: true });
        }
    };

    const modeName =
        state?.mode === "ipl2026"
            ? "IPL 2026 Mock Auction"
            : state?.mode === "legends"
            ? "Legends Auction"
            : state?.mode === "mega"
            ? "Mega Auction"
            : "Cricket Auction";

    return (
        <Layout>
            <div className="min-h-full bg-[#0f172a]">

                {/* 🏏 HEADER */}
                <div className="flex justify-between items-center p-6">
                    <div>
                        <h1 className="text-2xl font-bold">🏏 {modeName}</h1>
                        <p className="text-sm text-gray-500 mt-1">
                            {state?.name && (
                                <span>
                                    Playing as <strong>{state.name}</strong> •{" "}
                                </span>
                            )}
                            {state?.team && (
                                <span>
                                    Team: <strong>{state.team}</strong>
                                </span>
                            )}
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Timer seconds={30} />

                        {/* 🚪 EXIT BUTTON */}
                        <button
                            onClick={handleExit}
                            className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition"
                        >
                            Exit 🚪
                        </button>
                    </div>
                </div>

                {/* 🏏 MODE BADGE */}
                <div className="px-6 pb-6 flex gap-3">
                    <span className="px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-300 text-sm font-semibold">
                        🏏 Cricket
                    </span>
                    <span className="px-4 py-1.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-sm font-semibold">
                        {modeName}
                    </span>
                </div>

                {/* 🔥 MAIN SECTION */}
                <div className="grid grid-cols-1 xl:grid-cols-[15rem_minmax(0,1fr)_22rem] gap-6 items-start px-6 pb-6">

                    {/* LEFT - Teams */}
                    <TeamList teams={cricketTeams} />

                    {/* CENTER - Player */}
                    <div>
                        <PlayerCard player={player} />
                    </div>

                    {/* RIGHT - Bid Panel */}
                    <div>
                        <BidPanel
                            currentBid={currentBid}
                            onBid={(amt: number) => setCurrentBid(amt)}
                        />
                    </div>

                </div>

                {/* 🔥 TEAMS SECTION */}
                <div className="hidden">
                    <TeamList teams={cricketTeams} />
                </div>

            </div>
        </Layout>
    );
};

export default CricketAuctionRoom;
