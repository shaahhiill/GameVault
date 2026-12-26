'use client';

import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {IconButton} from '@astryxdesign/core/IconButton';
import {VStack} from '@astryxdesign/core/VStack';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import type {Game} from '@/data/products';
import {priceLabel} from '../product/Price';
import {Picture} from '../ui/Picture';
import styles from './ShieldHero.module.css';

export type HeroGame = Pick<Game, 'slug' | 'name'> & {game: Game; image: string};

/** Game artwork seen through the shield from the GameVault logo. */
export function ShieldHero({games}: {games: HeroGame[]}) {
  const [selected, setSelected] = useState(0);
  const count = games.length;
  const move = (step: number) => setSelected((current) => (current + step + count) % count);
  const current = games[selected] ?? games[0];
  if (!current) return null;

  // Distance from the selected game, going the short way round: -2, -1, 0, 1, 2.
  const offsetOf = (index: number) => {
    const distance = (index - selected + count) % count;
    return distance > count / 2 ? distance - count : distance;
  };

  return (
    <section className={styles.hero}>
      <HStack className={`container ${styles.layout}`}>
        <VStack className={styles.copy}>
          <h1 className={styles.title}>Games, consoles and PC parts in Colombo</h1>
          <p className={styles.lede}>Order online, or pick up from Union Place or Horton Place.</p>
          <HStack className={styles.actions}>
            <Button label="Shop games" variant="primary" size="lg" href="/games/" />
            <Button label="See consoles" size="lg" href="/consoles/" />
          </HStack>
        </VStack>

        <section className={styles.showcase} aria-label="Selected games">
          <ul className={styles.stage}>
            {games.map((item, index) => {
              const offset = offsetOf(index);
              return (
                <li key={item.slug} className={styles.shield} data-offset={offset} aria-hidden={offset !== 0}>
                  <figure className={styles.art} onClick={offset === 0 ? undefined : () => setSelected(index)}>
                    <Picture className={styles.image} image={item.image} alt={offset === 0 ? `Artwork from ${item.name}` : ''} sizes="(min-width: 64rem) 420px, 62vw" isPriority={index === 0} />
                  </figure>
                </li>
              );
            })}
          </ul>
          <HStack className={styles.controls} vAlign="center">
            <IconButton label="Previous game" icon={<ChevronLeft size={20} aria-hidden />} onClick={() => move(-1)} />
            <VStack className={styles.caption} aria-live="polite">
              <strong>{current.name}</strong>
              <p className="muted">{priceLabel(current.game)}</p>
            </VStack>
            <IconButton label="Next game" icon={<ChevronRight size={20} aria-hidden />} onClick={() => move(1)} />
            <HStack className={styles.view}>
              <Button label="View game" aria-label={`View game: ${current.name}`} href={`/product/${current.slug}/`} />
            </HStack>
          </HStack>
        </section>
      </HStack>
    </section>
  );
}
