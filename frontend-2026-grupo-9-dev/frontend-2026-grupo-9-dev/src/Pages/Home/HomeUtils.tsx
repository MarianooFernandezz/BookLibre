import { useEffect, useState, useRef } from "react";

const CARD_MIN_WIDTH = 260;
const CARD_GAP = 20;
const ROWS = 2; // filas a mostrar

export const usePageSize = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageSize, setPageSize] = useState(6);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      const cols = Math.max(
        1,
        Math.floor((width + CARD_GAP) / (CARD_MIN_WIDTH + CARD_GAP)),
      );
      setPageSize(cols * ROWS);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { containerRef, pageSize };
};
