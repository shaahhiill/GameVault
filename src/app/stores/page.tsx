import {Button} from '@astryxdesign/core/Button';
import {PageHeader} from '@/components/ui/PageHeader';
import {Picture} from '@/components/ui/Picture';
import {site} from '@/data/site';
import {stores} from '@/data/stores';
import {pageMetadata} from '@/lib/metadata';
import styles from './page.module.css';

export const metadata = pageMetadata('Stores', 'GameVault Horizon at Union Place and GameVault Summit at Horton Place, Colombo. Opening hours and maps.', '/stores/');

export default function StoresPage() {
  return (
    <article className="container page">
      <PageHeader title="Two stores in Colombo">Come in to browse, ask a question or pick up an order.</PageHeader>
      {stores.map((store) => (
        <section key={store.id} id={store.id} className={styles.store} aria-labelledby={`${store.id}-name`}>
          <Picture className={styles.photo} image={store.image} alt={`The front of ${store.name}`} sizes="(min-width: 64rem) 700px, 92vw" isPriority={store.id === 'horizon'} />
          <section className={styles.body}>
            <h2 id={`${store.id}-name`}>{store.name}</h2>
            <p className={styles.about}>{store.about}</p>
            <address className={styles.address}>{store.address}</address>
            <dl className={styles.hours}>
              <dt>Monday to Friday</dt>
              <dd>{store.weekdays}</dd>
              <dt>Saturday</dt>
              <dd>{store.saturday}</dd>
              <dt>Sunday</dt>
              <dd>Closed</dd>
            </dl>
            <Button label="Call the store" aria-label={`Call the store: ${store.name}`} href={`tel:${site.phone.replaceAll(' ', '')}`} />
          </section>
          <iframe className={styles.map} src={store.map} title={`Map of ${store.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>
      ))}
    </article>
  );
}
