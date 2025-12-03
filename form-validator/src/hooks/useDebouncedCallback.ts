import { useRef, useCallback } from "react";

export function useDebouncedCallback<T extends (...args: any[]) => any>(fn: T, delay = 300) {
  const timer = useRef<number | null>(null);

  return useCallback((...args: Parameters<T>) => {
    if (timer.current) {
      window.clearTimeout(timer.current);
    }
    timer.current = window.setTimeout(() => {
      fn(...args);
    }, delay);
  }, [fn, delay]) as (...args: Parameters<T>) => void;
}
