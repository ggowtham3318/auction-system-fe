import { createContext, useContext, useState } from "react";

type Sport = "cricket" | "kabaddi";

const SportContext = createContext<any>(null);

export const SportProvider = ({ children }: any) => {
  const [sport, setSport] = useState<Sport>("cricket");

  return (
    <SportContext.Provider value={{ sport, setSport }}>
      {children}
    </SportContext.Provider>
  );
};

export const useSport = () => useContext(SportContext);