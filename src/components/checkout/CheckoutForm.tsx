'use client';

import {useRef, useState, type FormEvent} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {RadioList, RadioListItem} from '@astryxdesign/core/RadioList';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Basket} from '@lucasmarkes/hairline/react';
import {useRouter} from 'next/navigation';
import {stores} from '@/data/stores';
import {cartStore} from '@/lib/cart';
import {createOrder, emptyDetails, orderStore, validateDetails, type Details, type Method} from '@/lib/checkout';
import {useIsReady, useStore} from '@/lib/useStore';
import {OrderLines} from './OrderLines';
import styles from './Checkout.module.css';

export function CheckoutForm() {
  const router = useRouter();
  const isReady = useIsReady();
  const cart = useStore(cartStore);
  const form = useRef<HTMLFormElement>(null);
  const [details, setDetails] = useState(emptyDetails);
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const [isPlaced, setIsPlaced] = useState(false);

  if (!isReady || isPlaced) return null;
  if (Object.keys(cart).length === 0) {
    return (
      <EmptyState
        headingLevel={2}
        icon={<Basket className={styles.figure} />}
        title="Your bag is empty"
        description="Add something to your bag, then come back to check out."
        actions={<Button label="Browse games" href="/games/" variant="primary" />}
      />
    );
  }

  // Errors wait for the first attempt, then update as each field is corrected.
  const errors = wasSubmitted ? validateDetails(details) : {};
  const field = (key: keyof Details) => ({
    value: details[key],
    onChange: (value: string) => setDetails((current) => ({...current, [key]: value})),
    status: errors[key] ? ({type: 'error', message: errors[key]} as const) : undefined,
    htmlName: key,
    width: '100%',
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setWasSubmitted(true);
    const [firstError] = Object.keys(validateDetails(details));
    if (firstError) {
      form.current?.querySelector<HTMLInputElement>(`[name="${firstError}"]`)?.focus();
      return;
    }
    orderStore.set(createOrder(details, cart, new Date()));
    setIsPlaced(true);
    cartStore.set({});
    router.push('/checkout/confirmed/');
  };

  return (
    <form ref={form} className={styles.layout} onSubmit={submit} noValidate>
      <section className={styles.fields}>
        <fieldset className={styles.group}>
          <legend>Your details</legend>
          <TextInput label="Full name" autoComplete="name" isRequired {...field('name')} />
          <TextInput label="Email" type="email" autoComplete="email" isRequired {...field('email')} />
          <TextInput label="Phone" type="tel" autoComplete="tel" isRequired {...field('phone')} />
        </fieldset>
        <fieldset className={styles.group}>
          <legend>Delivery or pickup</legend>
          <RadioList label="How would you like to get your order?" isLabelHidden value={details.method} onChange={(value: string) => setDetails((current) => ({...current, method: value as Method}))} width="100%">
            <RadioListItem value="delivery" label="Deliver to my address" />
            {stores.map((store) => (
              <RadioListItem key={store.id} value={store.id} label={`Pick up from ${store.name}`} description={store.address} />
            ))}
          </RadioList>
          {details.method === 'delivery' && (
            <>
              <TextInput label="Street address" autoComplete="street-address" isRequired {...field('address')} />
              <TextInput label="Town or city" autoComplete="address-level2" isRequired {...field('city')} />
            </>
          )}
        </fieldset>
      </section>
      <section className={styles.summary} aria-labelledby="summary-heading">
        <h2 id="summary-heading">Your order</h2>
        <OrderLines cart={cart} />
        <p className={styles.notice}>This is a demonstration shop. You will not be charged and nothing will be sent.</p>
        <Button label="Place demo order" variant="primary" size="lg" type="submit" width="100%" />
      </section>
    </form>
  );
}
