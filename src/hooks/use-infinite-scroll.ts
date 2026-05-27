"use client";

import { useEffect, useRef, useCallback } from "react";

interface UseInfiniteScrollOptions {
  isLoading: boolean;
  hasNextPage: boolean;
  threshold?: number;
  rootMargin?: string;
}

export function useInfiniteScroll(
  onIntersect: () => void,
  { isLoading, hasNextPage, threshold = 0.1, rootMargin = "200px" }: UseInfiniteScrollOptions
) {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);

  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasNextPage && !isLoading) {
        onIntersect();
      }
    },
    [onIntersect, hasNextPage, isLoading]
  );

  useEffect(() => {
    const currentTarget = targetRef.current;
    if (!currentTarget) return;

    // Disconnect existing observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Initialize new observer
    observerRef.current = new IntersectionObserver(handleIntersect, {
      threshold,
      rootMargin,
    });

    observerRef.current.observe(currentTarget);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleIntersect, threshold, rootMargin]);

  return { targetRef };
}
export default useInfiniteScroll;
