type Team = {
  name: string;
  budget: number;
  isLeading?: boolean;
};

type Props = {
  teams: Team[];
};

const TeamGrid: React.FC<Props> = ({ teams }) => {
  return (
    <div className="grid grid-cols-5 gap-4">
      {teams.map((team) => (
        <div
          key={team.name}
          className={`p-4 rounded-xl shadow-md transition ${
            team.isLeading ? "bg-green-200 scale-105" : "bg-gray-100"
          }`}
        >
          <h3 className="font-bold text-lg">{team.name}</h3>
          <p className="text-sm text-gray-600">
            Budget: ₹ {team.budget} L
          </p>
        </div>
      ))}
    </div>
  );
};

export default TeamGrid;