'use client';

import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {themeModes, themeStore, type ThemeMode} from '@/lib/theme-mode';
import {useStore} from '@/lib/useStore';

const labels: Record<ThemeMode, string> = {system: 'Device', light: 'Light', dark: 'Dark'};

export function ThemeControl() {
  return (
    <SegmentedControl label="Theme" value={useStore(themeStore)} onChange={(mode) => themeStore.set(mode as ThemeMode)}>
      {themeModes.map((mode) => (
        <SegmentedControlItem key={mode} value={mode} label={labels[mode]} />
      ))}
    </SegmentedControl>
  );
}
