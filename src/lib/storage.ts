/**
 * A small localStorage-backed store for useSyncExternalStore.
 * Every read is validated, because saved data can be old, edited or missing.
 */
export type Store<T> = {
  get: () => T;
  getServer: () => T;
  set: (next: T) => void;
  subscribe: (listener: () => void) => () => void;
};

export function createStore<T>(key: string, fallback: T, parse: (raw: unknown) => T): Store<T> {
  const listeners = new Set<() => void>();
  let cache: T | undefined;

  const read = (): T => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : parse(JSON.parse(raw));
    } catch {
      return fallback;
    }
  };

  const notify = () => listeners.forEach((listener) => listener());

  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) {
      cache = read();
      notify();
    }
  };

  return {
    get: () => (cache === undefined ? (cache = read()) : cache),
    getServer: () => fallback,
    set: (next) => {
      cache = next;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Private mode or full storage: the change still applies to this visit.
      }
      notify();
    },
    subscribe: (listener) => {
      if (listeners.size === 0) window.addEventListener('storage', onStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener('storage', onStorage);
      };
    },
  };
}
