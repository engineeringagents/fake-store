"use client";

import { useEffect, useState } from "react";

/** Deterministic initial value so SSR and first client render agree. */
export const DEFAULT_COLUMNS = 4;

/** Must stay in sync with the Tailwind grid classes used by the grid component. */
const LG_QUERY = "(min-width: 1024px)";
const SM_QUERY = "(min-width: 640px)";

/**
 * Tracks the active number of grid columns:
 * 1 on mobile, 2 at `sm` (>= 640px), 4 at `lg` (>= 1024px).
 *
 * The initial render always returns {@link DEFAULT_COLUMNS} to avoid
 * hydration mismatches; the real value is synced in an effect.
 */
export function useBreakpointColumns(): number {
  const [columns, setColumns] = useState<number>(DEFAULT_COLUMNS);

  useEffect(() => {
    const lg = window.matchMedia(LG_QUERY);
    const sm = window.matchMedia(SM_QUERY);

    const update = () => {
      if (lg.matches) {
        setColumns(4);
      } else if (sm.matches) {
        setColumns(2);
      } else {
        setColumns(1);
      }
    };

    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);

    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);

  return columns;
}
