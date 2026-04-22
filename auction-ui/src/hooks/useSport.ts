import { useContext } from "react";
import { SportContext } from "../context/sport-context";

const useSport = () => {
  const context = useContext(SportContext);

  if (!context) {
    throw new Error("useSport must be used within a SportProvider");
  }

  return context;
};

export default useSport;
