

const PlayerCard = ({ player }: any) => {
  return (
<div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 rounded-2xl shadow-lg flex items-center gap-6">
  
  <div className="w-24 h-24 bg-gray-800 rounded-xl flex items-center justify-center overflow-hidden">
    {player?.image ? (
      <img src={player.image} alt={player.name} className="h-full w-full object-cover" />
    ) : (
      <span className="text-gray-500 text-sm">IMG</span>
    )}
  </div>

  <div>
    <h2 className="text-2xl font-bold">{player?.name ?? "Virat Kohli"}</h2>
    <p className="text-gray-400">{player?.role ?? "Batsman"}</p>
    <p className="text-yellow-400 font-semibold mt-1">
      Base Price: ₹ {player?.basePrice ?? 200} L
    </p>
    <p className="hidden">
      Base Price: ₹ 200 L
    </p>
  </div>

</div>

  
  );
};

export default PlayerCard;
