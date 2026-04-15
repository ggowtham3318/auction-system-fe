import { useEffect, useState } from "react";

interface Props {
  seconds: number;
}

const Timer = ({ seconds }: Props) => {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    if (time <= 0) return;

    const interval = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [time]);

  return (
    <div className="bg-red-600 px-4 py-2 rounded-lg shadow-md font-semibold animate-pulse">
      ⏳ {time}s LEFT
    </div>
  );
};

export default Timer;
