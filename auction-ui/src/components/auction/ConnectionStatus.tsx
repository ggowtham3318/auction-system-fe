interface ConnectionStatusProps {
  connected: boolean;
}

/**
 * Small indicator showing WebSocket connection state.
 * Green pulsing dot = connected, Red = disconnected.
 */
const ConnectionStatus = ({ connected }: ConnectionStatusProps) => {
  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300"
      style={{
        fontFamily: "var(--font-condensed)",
        letterSpacing: "0.08em",
        background: connected
          ? "rgba(34,197,94,0.1)"
          : "rgba(239,68,68,0.1)",
        border: `1px solid ${
          connected ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"
        }`,
        color: connected ? "#4ade80" : "#f87171",
      }}
    >
      <span className="relative flex h-2.5 w-2.5">
        {connected && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        )}
        <span
          className="relative inline-flex rounded-full h-2.5 w-2.5"
          style={{
            background: connected ? "#4ade80" : "#f87171",
            boxShadow: connected
              ? "0 0 8px rgba(74,222,128,0.5)"
              : "0 0 8px rgba(248,113,113,0.5)",
          }}
        />
      </span>
      {connected ? "LIVE" : "OFFLINE"}
    </div>
  );
};

export default ConnectionStatus;
