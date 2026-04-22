interface Props {
  seconds: number;
}

const Timer = ({ seconds }: Props) => {
  return (
    <div
      className="px-4 py-2 rounded-lg shadow-md animate-pulse"
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "16px",
        fontWeight: 600,
        letterSpacing: "0.06em",
        background: "linear-gradient(135deg, #dc2626, #b91c1c)",
        color: "#fff",
        textShadow: "0 0 10px rgba(220,38,38,0.5)",
      }}
    >
      ⏱ {seconds}s
    </div>
  );
};

export default Timer;
