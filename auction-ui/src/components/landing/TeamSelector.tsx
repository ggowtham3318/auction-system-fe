import { useState } from "react";
import useSport from "../../hooks/useSport";
import { teamsData } from "../../data/teams";

const TeamSelector = () => {
  const { sport } = useSport();
  const [selected, setSelected] = useState<string | null>(null);

  const teams = teamsData[sport as keyof typeof teamsData];

  return (
    <div className="flex flex-wrap gap-3">
      {teams.map((team) => (
        <button
          key={team.code}
          onClick={() => setSelected(team.code)}
          className={`px-4 py-2 rounded-full ${
            selected === team.code
              ? "bg-orange-500 scale-110"
              : "bg-white/10"
          }`}
        >
          {team.code}
        </button>
      ))}
    </div>
  );
};

export default TeamSelector;
