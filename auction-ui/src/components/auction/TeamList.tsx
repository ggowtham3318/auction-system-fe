export const TeamList = ({ teams }: any) => {
  return (
    <div className="bg-[#020617] border-r border-gray-800 p-4 w-full min-h-full">

      <h2 className="text-lg font-bold mb-3">🏢 Teams</h2>

      {teams.map((team: any) => (
        <div
          key={team.id}
          className="flex justify-between items-center py-2 border-b border-gray-800"
        >
          <span>{team.name}</span>

          <span className="text-green-400 font-semibold">
            ₹ {team.budget} L
          </span>
        </div>
      ))}
    </div>
  );
};
