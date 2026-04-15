import useSport from "../../hooks/useSport";

const SportToggle = () => {
  const { sport, setSport } = useSport();

  return (
    <div className="flex bg-white/10 rounded-xl p-1 mb-6">

      <button
        onClick={() => setSport("cricket")}
        className={`flex-1 py-2 rounded-lg ${
          sport === "cricket" ? "bg-orange-500" : ""
        }`}
      >
        🏏 Cricket
      </button>

      <button
        onClick={() => setSport("kabaddi")}
        className={`flex-1 py-2 rounded-lg ${
          sport === "kabaddi" ? "bg-green-500" : ""
        }`}
      >
        🤼 Kabaddi
      </button>

    </div>
  );
};

export default SportToggle;