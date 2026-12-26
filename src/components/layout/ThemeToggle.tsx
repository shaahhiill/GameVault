'use client';

import {useSyncExternalStore} from 'react';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Moon, Sun} from 'lucide-react';
import {themeStore} from '@/lib/theme-mode';
import styles from './ThemeToggle.module.css';

const query = '(prefers-color-scheme: dark)';
const subscribeToDevice = (listener: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
};

/** Flips between light and dark. The footer control goes back to the device setting. */
export function ThemeToggle() {
  const mode = useSyncExternalStore(themeStore.subscribe, themeStore.get, themeStore.getServer);
  const deviceIsDark = useSyncExternalStore(
    subscribeToDevice,
    () => window.matchMedia(query).matches,
    () => false,
  );
  const isDark = mode === 'system' ? deviceIsDark : mode === 'dark';

  return (
    <IconButton
      variant="ghost"
      label={isDark ? 'Use light theme' : 'Use dark theme'}
      onClick={() => themeStore.set(isDark ? 'light' : 'dark')}
      icon={
        <>
          <Moon className={styles.moon} size={20} strokeWidth={1.75} aria-hidden />
          <Sun className={styles.sun} size={20} strokeWidth={1.75} aria-hidden />
        </>
      }
    />
  );
}
