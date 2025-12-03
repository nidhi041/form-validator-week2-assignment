// small polyfills / extensions - safe and guarded
export function applyPolyfills() {
  if (!Array.prototype.hasOwnProperty('unique')) {
    // @ts-ignore - extending prototype intentionally
    Array.prototype.unique = function<T>(): T[] {
      return Array.from(new Set(this));
    };
  }
}
