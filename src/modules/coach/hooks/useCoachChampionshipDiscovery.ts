import { useState } from "react";
import type { ChampionshipStatus } from "@/modules/coach/types/championship.types";

type ChampionshipStatusFilter = ChampionshipStatus | "all";

export function useCoachChampionshipDiscovery() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("all");
  const [status, setStatus] = useState<ChampionshipStatusFilter>("all");

  const hasActiveFilters = name !== "" || city !== "" || state !== "all" || status !== "all";

  const clearFilters = () => {
    setName("");
    setCity("");
    setState("all");
    setStatus("all");
  };

  return {
    name,
    city,
    state,
    status,
    setName,
    setCity,
    setState,
    setStatus,
    hasActiveFilters,
    clearFilters,
  };
}
