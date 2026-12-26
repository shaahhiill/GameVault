'use client';

import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Drawer, DrawerHeader} from '@astryxdesign/core/Drawer';
import {HStack} from '@astryxdesign/core/HStack';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Heart, Menu, Search, ShoppingBag} from 'lucide-react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {navigation, site} from '@/data/site';
import {cartCount, cartStore} from '@/lib/cart';
import {plural} from '@/lib/format';
import {useBagDrawer} from '../cart/BagDrawer';
import {BrandMark} from '../ui/BrandMark';
import {useStore} from '@/lib/useStore';
import {SearchForm} from './SearchForm';
import {ThemeToggle} from './ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  const pathname = usePathname();
  const openBag = useBagDrawer();
  const count = cartCount(useStore(cartStore));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = (className: string | undefined) =>
    navigation.map(({label, href}) => (
      <li key={href}>
        <Link className={className} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setIsMenuOpen(false)}>
          {label}
        </Link>
      </li>
    ));

  return (
    <header className={styles.header}>
      <HStack className={`container ${styles.bar}`} vAlign="center">
        <HStack className={styles.menuButton}>
          <IconButton variant="ghost" label="Open menu" icon={<Menu size={22} aria-hidden />} onClick={() => setIsMenuOpen(true)} />
        </HStack>
        <Link className={styles.brand} href="/">
          <BrandMark className={styles.mark} />
          {site.name}
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <ul>{links(styles.link)}</ul>
        </nav>
        <HStack className={styles.search}>
          <SearchForm />
        </HStack>
        <HStack className={styles.actions} vAlign="center">
          <HStack className={styles.searchButton}>
            <IconButton variant="ghost" label="Search" href="/search/" icon={<Search size={20} aria-hidden />} />
          </HStack>
          <HStack className={styles.wide}>
            <IconButton variant="ghost" label="Saved items" href="/saved/" icon={<Heart size={20} aria-hidden />} />
          </HStack>
          <ThemeToggle />
          <Button variant="ghost" label={`Open bag, ${plural(count, 'item')}`} icon={<ShoppingBag size={20} aria-hidden />} onClick={openBag}>
            <output className={styles.count}>{count}</output>
          </Button>
        </HStack>
      </HStack>

      <Drawer isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} label="Menu" side="start" width={320}>
        <Layout
          header={<DrawerHeader title="Menu" onOpenChange={setIsMenuOpen} hasDivider />}
          content={
            <LayoutContent>
              <nav aria-label="Menu">
                <ul>
                  {links(styles.menuLink)}
                  <li>
                    <Link className={styles.menuLink} href="/saved/" aria-current={pathname === '/saved/' ? 'page' : undefined} onClick={() => setIsMenuOpen(false)}>
                      Saved items
                    </Link>
                  </li>
                </ul>
              </nav>
            </LayoutContent>
          }
        />
      </Drawer>
    </header>
  );
}
