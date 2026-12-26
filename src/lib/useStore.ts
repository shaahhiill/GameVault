import {useSyncExternalStore} from 'react';
import type {Store} from '@/lib/storage';

export const useStore = <T,>(store: Store<T>): T => useSyncExternalStore(store.subscribe, store.get, store.getServer);

const never = () => () => {};

/** False in the static HTML, true once saved data can be read. Avoids showing an empty bag for a moment. */
export const useIsReady = () => useSyncExternalStore(never, () => true, () => false);
