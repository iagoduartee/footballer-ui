import { useEffect, useState } from "react";

const RELATIVE_TIME_TICK_MS = 60_000;

export function useRelativeNow(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, RELATIVE_TIME_TICK_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return now;
}
