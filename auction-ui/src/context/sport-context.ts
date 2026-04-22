import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";

export type Sport = "cricket" | "kabaddi";

export type SportContextValue = {
  sport: Sport;
  setSport: Dispatch<SetStateAction<Sport>>;
};

export const SportContext = createContext<SportContextValue | null>(null);
