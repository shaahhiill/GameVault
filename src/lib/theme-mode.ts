import {createStore} from './storage';

export const themeModes = ['system', 'light', 'dark'] as const;
export type ThemeMode = (typeof themeModes)[number];

const KEY = 'gamevault:theme';

export const themeStore = createStore<ThemeMode>(KEY, 'system', (raw) =>
  themeModes.includes(raw as ThemeMode) ? (raw as ThemeMode) : 'system',
);

/** Runs in <head> before the first paint, so a saved choice never flashes. */
export const themeScript = `try{var m=JSON.parse(localStorage.getItem(${JSON.stringify(KEY)}));if(m==='light'||m==='dark')document.documentElement.dataset.mode=m}catch(e){}`;

export function applyThemeMode(mode: ThemeMode) {
  if (mode === 'system') delete document.documentElement.dataset.mode;
  else document.documentElement.dataset.mode = mode;
}
