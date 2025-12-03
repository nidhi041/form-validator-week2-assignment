export function throttle<T extends (...args: any[]) => void>(fn: T, limit = 500) {
  let last = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - last >= limit) {
      fn(...args);
      last = now;
    }
  };
}
