import type { ReactNode } from "react";
import { useState } from "react";
import { SportContext } from "./sport-context";
import type { Sport } from "./sport-context";

export const SportProvider = ({ children }: { children: ReactNode }) => {
  const [sport, setSport] = useState<Sport>("cricket");

  return (
    <SportContext.Provider value={{ sport, setSport }}>
      {children}
    </SportContext.Provider>
  );
};
