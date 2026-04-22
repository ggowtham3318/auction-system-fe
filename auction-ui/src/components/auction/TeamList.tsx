const TEAM_GRADIENT: Record<string, string> = {
  CSK: "from-yellow-500 to-orange-600",
  MI: "from-blue-500 to-blue-600",
  RCB: "from-red-500 to-red-600",
  KKR: "from-purple-500 to-pink-600",
  DC: "from-cyan-500 to-blue-600",
  PBKS: "from-orange-500 to-red-600",
  RR: "from-pink-500 to-rose-600",
  SRH: "from-green-500 to-emerald-600",
  GT: "from-cyan-500 to-blue-600",
  LSG: "from-green-500 to-emerald-600",
};

const DEFAULT_GRADIENT = "from-slate-500 to-slate-600";

type Team = {
  id: number;
  name: string;
  budget: number;
  spent?: number;
};

type TeamListProps = {
  teams: Team[];
  leadingTeamId?: number | null;
  activeTeam?: string;
};

export const TeamList = ({ teams, leadingTeamId, activeTeam }: TeamListProps) => {
  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 border-r border-slate-700/50 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-900 to-slate-800">
        <h2
          className="text-xl font-bold text-white uppercase tracking-widest"
          style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.12em" }}
        >
          Teams
        </h2>
        <p
          className="text-xs text-slate-400 mt-1"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Budget Status
        </p>
      </div>

      {/* Teams List — active team pinned to top */}
      <div className="flex-1 overflow-y-auto space-y-3 p-4">
        {[...teams]
          .sort((a, b) => {
            if (a.name === activeTeam) return -1;
            if (b.name === activeTeam) return 1;
            return 0;
          })
          .map((team) => {
          const spent = team.spent ?? 0;
          const budgetUsed = (spent / team.budget) * 100;
          const remainingBudget = team.budget - spent;
          const isLeading = team.id === leadingTeamId;
          const isActive = team.name === activeTeam;
          const gradient = TEAM_GRADIENT[team.name] || DEFAULT_GRADIENT;

          return (
            <div
              key={team.id}
              className={`relative group rounded-lg overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                isLeading
                  ? "border-green-500 shadow-lg shadow-green-500/50 bg-gradient-to-br from-slate-800 to-slate-900"
                  : isActive
                  ? "border-blue-500/50 shadow-md shadow-blue-500/20 bg-gradient-to-br from-slate-800 to-slate-900"
                  : "border-slate-700/50 hover:border-slate-600 bg-slate-800/50 hover:bg-slate-800/70"
              }`}
            >
              {/* Leading / Active indicator */}
              {(isLeading || isActive) && (
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
                    isLeading
                      ? "from-green-400 to-emerald-400"
                      : "from-blue-400 to-cyan-400"
                  }`}
                />
              )}

              <div className="p-4">
                {/* Team Name and Badge */}
                <div className="flex items-center justify-between mb-3">
                  <h3
                    className="font-bold text-slate-100 uppercase tracking-wide text-sm"
                    style={{ fontFamily: "var(--font-ui)", letterSpacing: "0.06em" }}
                  >
                    {team.name}
                  </h3>
                  {isLeading && (
                    <span
                      className="text-xs px-2 py-1 bg-green-500/30 rounded-full text-green-300 font-semibold border border-green-500/50"
                      style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.06em" }}
                    >
                      LEADING
                    </span>
                  )}
                  {isActive && !isLeading && (
                    <span
                      className="text-xs px-2 py-1 bg-blue-500/30 rounded-full text-blue-300 font-semibold border border-blue-500/50"
                      style={{ fontFamily: "var(--font-condensed)", letterSpacing: "0.06em" }}
                    >
                      ACTIVE
                    </span>
                  )}
                </div>

                {/* Budget Info */}
                {team.spent !== undefined && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className="text-slate-400"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        Budget Used
                      </span>
                      <span
                        className={`font-bold ${
                          budgetUsed > 80
                            ? "text-red-400"
                            : budgetUsed > 60
                            ? "text-yellow-400"
                            : "text-green-400"
                        }`}
                        style={{ fontFamily: "var(--font-ui)" }}
                      >
                        {budgetUsed.toFixed(0)}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden border border-slate-600/50">
                      <div
                        className={`h-full transition-all duration-500 bg-gradient-to-r ${
                          budgetUsed > 80
                            ? "from-red-500 to-red-600"
                            : budgetUsed > 60
                            ? "from-yellow-500 to-orange-600"
                            : gradient
                        }`}
                        style={{ width: `${budgetUsed}%` }}
                      />
                    </div>

                    {/* Budget Details */}
                    <div className="grid grid-cols-3 gap-2 text-xs pt-2 border-t border-slate-700/30">
                      <div>
                        <div
                          className="text-slate-500 text-xs"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          Spent
                        </div>
                        <div
                          className="font-bold text-slate-200"
                          style={{ fontFamily: "var(--font-display)", fontSize: "13px" }}
                        >
                          ₹{spent}L
                        </div>
                      </div>
                      <div>
                        <div
                          className="text-slate-500 text-xs"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          Total
                        </div>
                        <div
                          className="font-bold text-slate-200"
                          style={{ fontFamily: "var(--font-display)", fontSize: "13px" }}
                        >
                          ₹{team.budget}L
                        </div>
                      </div>
                      <div>
                        <div
                          className="text-slate-500 text-xs"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          Left
                        </div>
                        <div
                          className={`font-bold ${
                            remainingBudget <= 0 ? "text-red-400" : "text-green-400"
                          }`}
                          style={{ fontFamily: "var(--font-display)", fontSize: "13px" }}
                        >
                          ₹{remainingBudget}L
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Fallback: just show budget if no spent data */}
                {team.spent === undefined && (
                  <div className="text-right">
                    <span
                      className="text-sm text-green-400"
                      style={{ fontFamily: "var(--font-display)", letterSpacing: "0.03em" }}
                    >
                      ₹{team.budget}L
                    </span>
                  </div>
                )}
              </div>

              {/* Hover effect */}
              {!isLeading && !isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/0 to-green-500/0 group-hover:from-green-500/10 group-hover:via-green-500/5 group-hover:to-green-500/0 pointer-events-none transition-all duration-300" />
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Stats */}
      <div
        className="px-4 py-4 border-t border-slate-700/50 bg-gradient-to-t from-slate-800 to-transparent text-xs text-slate-400 space-y-2"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <div className="flex justify-between">
          <span>Total Teams:</span>
          <span
            className="font-bold text-slate-200"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            {teams.length}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Total Budget:</span>
          <span
            className="font-bold text-slate-200"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            ₹{teams.reduce((sum, t) => sum + t.budget, 0)}L
          </span>
        </div>
      </div>
    </div>
  );
};
