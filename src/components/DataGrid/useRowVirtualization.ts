import { useCallback, useEffect, useRef, useState } from "react";

interface RowVirtualizationOptions {
  rowCount: number;
  rowHeight: number;
  overscan?: number;
}

export function useRowVirtualization({
  rowCount,
  rowHeight,
  overscan = 5,
}: RowVirtualizationOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [viewportHeight, setViewportHeight] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);

  // Measure viewport height once
  useEffect(() => {
    if (!containerRef.current) return;
    setViewportHeight(containerRef.current.clientHeight);
  }, []);

  const onScroll = useCallback(() => {
    if (!containerRef.current) return;
    setScrollTop(containerRef.current.scrollTop);
  }, []);

  const startIndex = Math.max(Math.floor(scrollTop / rowHeight) - overscan, 0);

  const endIndex = Math.min(
    Math.ceil((scrollTop + viewportHeight) / rowHeight) + overscan,
    rowCount - 1
  );

  const offsetTop = startIndex * rowHeight;
  const totalHeight = rowCount * rowHeight;

  return {
    containerRef,
    onScroll,
    startIndex,
    endIndex,
    offsetTop,
    totalHeight,
  };
}
