"use client";

import { useEffect, useState } from "react";

const KEY = "vm_deal_t0";
const LENGTH = 10 * 60 * 1000;

export function useDealCountdown(): { mmss: string; expired: boolean } {
  const [out, setOut] = useState({ mmss: "10:00", expired: false });

  useEffect(() => {
    const compute = () => {
      const raw = Number(window.sessionStorage.getItem(KEY));
      const t0 =
        Number.isFinite(raw) && raw > 0
          ? raw
          : (() => {
              const start = Date.now();
              window.sessionStorage.setItem(KEY, String(start));
              return start;
            })();
      const left = Math.max(0, t0 + LENGTH - Date.now());
      const m = Math.floor(left / 60000);
      const s = Math.floor((left % 60000) / 1000);
      setOut({
        mmss: `${m}:${String(s).padStart(2, "0")}`,
        expired: left <= 0,
      });
    };
    const id = window.setInterval(compute, 1000);
    return () => window.clearInterval(id);
  }, []);

  return out;
}
