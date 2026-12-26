import Link from 'next/link';
import {navigation, site} from '@/data/site';
import {stores} from '@/data/stores';
import {ThemeControl} from './ThemeControl';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <section className={`container ${styles.top}`} aria-label="Site information">
        <address className={styles.contact}>
          <a href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </address>
        <nav aria-label="Footer">
          <ul className={styles.links}>
            {[...navigation, {label: 'Compare', href: '/compare/'}, {label: 'Saved items', href: '/saved/'}, {label: 'Search', href: '/search/'}, ...site.social].map(({label, href}) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className={styles.stores}>
          {stores.map((store) => (
            <li key={store.id}>
              <strong>{store.name}</strong>
              <br />
              {store.address}
            </li>
          ))}
        </ul>
      </section>
      <section className={`container ${styles.bottom}`} aria-label="Theme and notes">
        <p>This is a demonstration shop. No payment is taken and no order is sent. Game artwork belongs to its publishers.</p>
        <ThemeControl />
      </section>
    </footer>
  );
}
