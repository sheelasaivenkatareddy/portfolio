import { useEffect, useState } from "react";

const formatTime = (timeZone: string, seconds: boolean) =>
  new Intl.DateTimeFormat("en-IN", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: seconds ? "2-digit" : undefined,
    hour12: true,
  }).format(new Date());

/** A live clock for a given time zone (updates every second, or every 15s without seconds). */
export function useLocalTime(timeZone: string, seconds = false) {
  const [time, setTime] = useState(() => formatTime(timeZone, seconds));
  useEffect(() => {
    const id = window.setInterval(() => setTime(formatTime(timeZone, seconds)), seconds ? 1000 : 15000);
    return () => window.clearInterval(id);
  }, [timeZone, seconds]);
  return time;
}
