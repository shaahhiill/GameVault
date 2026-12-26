'use client';

import {useEffect, useSyncExternalStore, type ReactNode} from 'react';
import {LayerProvider} from '@astryxdesign/core/Layer';
import {LinkProvider} from '@astryxdesign/core/Link';
import {Theme} from '@astryxdesign/core/theme';
import NextLink from 'next/link';
import {BagProvider} from '../cart/BagDrawer';
import {applyThemeMode, themeStore} from '@/lib/theme-mode';
import {gamevaultTheme} from '@/theme/gamevault.js';

export function Providers({children}: {children: ReactNode}) {
  const mode = useSyncExternalStore(themeStore.subscribe, themeStore.get, themeStore.getServer);
  useEffect(() => applyThemeMode(mode), [mode]);

  return (
    <Theme theme={gamevaultTheme} mode={mode}>
      <LinkProvider component={NextLink}>
        <LayerProvider>
          <BagProvider>{children}</BagProvider>
        </LayerProvider>
      </LinkProvider>
    </Theme>
  );
}
