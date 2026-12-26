import {Button} from '@astryxdesign/core/Button';
import Link from 'next/link';
import {partTypes} from '@/data/products';
import {stores} from '@/data/stores';
import {testimonials} from '@/data/testimonials';
import {consoles, games, parts} from '@/lib/catalogue';
import {formatPrice, plural} from '@/lib/format';
import {ProductCard} from '../product/ProductCard';
import {Picture} from '../ui/Picture';
import styles from './Sections.module.css';

export function BestSellers() {
  return (
    <section className={`container ${styles.section} ${styles.bestSellersSection}`}>
      <header className={styles.head}>
        <h2>Best sellers</h2>
        <Button label="All games" href="/games/" />
      </header>
      <ul className={styles.bestSellers}>
        {games
          .filter((game) => game.bestSeller)
          .map((game) => (
            <li key={game.slug}>
              <ProductCard product={game} />
            </li>
          ))}
        <li className={styles.more}>
          <Link href="/games/">See all {games.length} games</Link>
        </li>
      </ul>
    </section>
  );
}

export function Consoles() {
  const [lead, ...others] = [...consoles].sort((a, b) => Number(b.slug === 'playstation-5-pro') - Number(a.slug === 'playstation-5-pro'));
  if (!lead) return null;

  return (
    <section className={styles.band}>
      <section className={`container ${styles.consoles}`} aria-labelledby="consoles-heading">
        <header className={styles.consolesHead}>
          <h2 id="consoles-heading">Xbox, PlayStation and Nintendo</h2>
          <Button label="All consoles" href="/consoles/" />
        </header>
        <Link className={styles.lead} href={`/product/${lead.slug}/`}>
          <Picture className={styles.leadImage} image={lead.image} alt="" sizes="(min-width: 64rem) 560px, 92vw" />
          <h3>{lead.name}</h3>
          <p>{lead.summary}</p>
          <p>{formatPrice(lead.price ?? 0)}</p>
        </Link>
        <ul className={styles.others}>
          {others.map((item) => (
            <li key={item.slug}>
              <ProductCard product={item} />
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}

export function Parts() {
  return (
    <section className={`container ${styles.section} ${styles.parts}`}>
      <header>
        <h2>Build or upgrade a PC</h2>
        <p className={styles.partsLede}>{parts.length} parts from {new Set(parts.map((part) => part.brand)).size} makers.</p>
        <Button label="Open the PC builder" href="/pc-builder/" />
      </header>
      <ul>
        {partTypes.map((type) => {
          const items = parts.filter((part) => part.type === type);
          const lead = items[0];
          return (
            lead && (
              <li key={type}>
                <Link className={styles.part} href={`/pc-parts/?type=${encodeURIComponent(type)}`}>
                  <Picture className={styles.partImage} image={lead.image} alt="" sizes="96px" />
                  <h3>{type}</h3>
                  <p className={styles.partCount}>{plural(items.length, 'part')}</p>
                  <p className={styles.partPrice}>From {formatPrice(Math.min(...items.map((item) => item.price ?? Infinity)))}</p>
                </Link>
              </li>
            )
          );
        })}
      </ul>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className={`container ${styles.section}`}>
      <h2 className={styles.quotesHead}>What customers say</h2>
      <ul className={styles.quotes}>
        {testimonials.map(({title, quote, name}) => (
          <li key={name}>
            <figure className={styles.quote}>
              <blockquote>
                <h3>{title}</h3>
                <p>{quote}</p>
              </blockquote>
              <figcaption>{name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Stores() {
  return (
    <section className={`container ${styles.section} ${styles.last}`}>
      <header className={styles.head}>
        <h2>Two stores in Colombo</h2>
        <Button label="Maps and hours" href="/stores/" />
      </header>
      <ul className={styles.stores}>
        {stores.map((store) => (
          <li key={store.id}>
            <Link className={styles.store} href={`/stores/#${store.id}`}>
              <Picture className={styles.storeImage} image={store.image} alt={`The front of ${store.name}`} sizes="(min-width: 64rem) 700px, 92vw" />
              <h3>{store.name}</h3>
              <p className="muted">{store.address}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
