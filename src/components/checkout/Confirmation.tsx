'use client';

import {Button} from '@astryxdesign/core/Button';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {Vault} from '@lucasmarkes/hairline/react';
import {stores} from '@/data/stores';
import {orderStore} from '@/lib/checkout';
import {formatLocalDate} from '@/lib/format';
import {PageHeader} from '../ui/PageHeader';
import {useIsReady, useStore} from '@/lib/useStore';
import {OrderLines} from './OrderLines';
import styles from './Checkout.module.css';

export function Confirmation() {
  const isReady = useIsReady();
  const order = useStore(orderStore);
  if (!isReady) return <PageHeader title="Your order" />;
  if (!order) {
    return (
      <>
        <PageHeader title="Your order" />
        <EmptyState headingLevel={2} title="No recent order" description="Orders placed on this device appear here." actions={<Button label="Browse games" href="/games/" variant="primary" />} />
      </>
    );
  }

  const store = stores.find(({id}) => id === order.method);

  return (
    <>
      <PageHeader title="Demo order placed">Thanks, {order.name}. You have not been charged and nothing will be sent.</PageHeader>
      <section className={styles.layout}>
        <section className={styles.fields}>
          <Vault className={styles.vault} label="A vault door" />
          <dl className={styles.facts}>
            <dt>Order number</dt>
            <dd>{order.reference}</dd>
            <dt>Placed</dt>
            <dd>{formatLocalDate(order.placedAt)}</dd>
            <dt>{store ? 'Pick up from' : 'Deliver to'}</dt>
            <dd>{store ? `${store.name}, ${store.address}` : order.destination}</dd>
          </dl>
          <p>
            <Button label="Keep shopping" href="/games/" size="lg" />
          </p>
        </section>
        <section className={styles.summary} aria-labelledby="summary-heading">
          <h2 id="summary-heading">What you ordered</h2>
          <OrderLines cart={order.cart} />
        </section>
      </section>
    </>
  );
}
