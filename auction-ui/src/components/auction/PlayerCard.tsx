type PlayerCardProps = {
  player: {
    name: string;
    country?: string;
    role: string;
    image?: string;
    runs?: number;
    average?: number;
    strikeRate?: number;
    basePrice: number;
  };
};

const PlayerCard = ({ player }: PlayerCardProps) => {
  return (
    <div className="flex-1 min-h-0 flex items-center justify-center p-6">
      <div className="relative w-full max-w-2xl group">
        {/* Background gradient glow effect */}
        <div className="absolute -inset-2 bg-gradient-to-r from-green-500/20 via-blue-500/20 to-green-500/20 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300 opacity-50 group-hover:opacity-70" />

        {/* Main card */}
        <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-green-500/50 transition-all duration-300 shadow-2xl">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 px-8 py-6 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_1px)] bg-[length:20px_20px]" />
            <div className="relative z-10">
              <div
                className="text-xs uppercase tracking-widest text-green-200 font-semibold mb-2"
                style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.12em" }}
              >
                {player.role}
              </div>
              <h2
                className="text-4xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-player)", letterSpacing: "0.02em" }}
              >
                {player.name}
              </h2>
              {player.country && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="inline-flex w-5 h-5 bg-white rounded-full text-blue-600 items-center justify-center text-xs font-bold">
                    🌐
                  </span>
                  <span
                    className="text-slate-100"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {player.country}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Content with two columns */}
          <div className="grid grid-cols-3 gap-6 p-8">
            {/* Left column - Player image */}
            <div className="col-span-1 flex items-center justify-center">
              <div className="relative w-32 h-40 rounded-xl overflow-hidden border-2 border-green-500/30 hover:border-green-500/70 transition-colors shadow-lg bg-slate-800">
                {player.image ? (
                  <img
                    src={player.image}
                    alt={player.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span
                      className="text-slate-600 text-sm"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      No Image
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right columns - Stats */}
            <div className="col-span-2 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {player.runs !== undefined && (
                  <div className="bg-slate-700/40 rounded-lg p-4 border border-slate-600/50 hover:border-green-500/30 transition-colors">
                    <div
                      className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1"
                      style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
                    >
                      Career Runs
                    </div>
                    <div
                      className="text-3xl font-bold text-green-400"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {player.runs.toLocaleString()}
                    </div>
                  </div>
                )}

                {player.average !== undefined && (
                  <div className="bg-slate-700/40 rounded-lg p-4 border border-slate-600/50 hover:border-blue-500/30 transition-colors">
                    <div
                      className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1"
                      style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
                    >
                      Average
                    </div>
                    <div
                      className="text-3xl font-bold text-blue-400"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {player.average.toFixed(2)}
                    </div>
                  </div>
                )}

                {player.strikeRate !== undefined && (
                  <div className="bg-slate-700/40 rounded-lg p-4 border border-slate-600/50 hover:border-purple-500/30 transition-colors">
                    <div
                      className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1"
                      style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
                    >
                      Strike Rate
                    </div>
                    <div
                      className="text-3xl font-bold text-purple-400"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {player.strikeRate.toFixed(1)}
                    </div>
                  </div>
                )}

                <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-lg p-4 border border-orange-500/50 hover:border-orange-400 transition-colors">
                  <div
                    className="text-xs uppercase tracking-widest text-orange-300 font-semibold mb-1"
                    style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.1em" }}
                  >
                    Base Price
                  </div>
                  <div
                    className="text-3xl font-bold text-orange-300"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    ₹{player.basePrice}L
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer accent */}
          <div className="h-1 bg-gradient-to-r from-green-500 via-blue-500 to-green-500" />
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
