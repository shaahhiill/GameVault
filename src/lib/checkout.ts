import type {Cart} from './cart';
import {parseCart} from './cart';
import {createStore} from './storage';

export type Method = 'delivery' | 'horizon' | 'summit';
export type Details = {name: string; email: string; phone: string; method: Method; address: string; city: string};
export type Errors = Partial<Record<keyof Details, string>>;

export const emptyDetails: Details = {name: '', email: '', phone: '', method: 'delivery', address: '', city: ''};

/** Each message says what to do, not only what went wrong. */
export function validateDetails(details: Details): Errors {
  const errors: Errors = {};
  const digits = details.phone.replace(/\D/g, '');

  if (details.name.trim().length < 2) errors.name = 'Enter your full name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(details.email.trim())) errors.email = 'Enter an email address like name@example.com';
  if (!/^[\d\s()+-]+$/.test(details.phone.trim()) || digits.length < 9 || digits.length > 15) errors.phone = 'Enter a phone number like 077 123 4567';
  if (details.method === 'delivery') {
    if (details.address.trim().length < 5) errors.address = 'Enter your street address';
    if (details.city.trim().length < 2) errors.city = 'Enter your town or city';
  }
  return errors;
}

export type Order = {reference: string; placedAt: string; name: string; method: Method; destination: string; cart: Cart};

const text = (value: unknown) => (typeof value === 'string' ? value : '');

export function parseOrder(raw: unknown): Order | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const order = raw as Record<string, unknown>;
  const cart = parseCart(order.cart);
  const method = order.method;
  if (!text(order.reference) || Object.keys(cart).length === 0) return null;
  if (method !== 'delivery' && method !== 'horizon' && method !== 'summit') return null;
  return {reference: text(order.reference), placedAt: text(order.placedAt), name: text(order.name), method, destination: text(order.destination), cart};
}

/** Email and phone are left out on purpose: nothing needs them after this step. */
export const orderStore = createStore<Order | null>('gamevault:last-order', null, parseOrder);

export function createOrder(details: Details, cart: Cart, now: Date, random: () => number = Math.random): Order {
  return {
    reference: `GV-${Math.floor(random() * 36 ** 6).toString(36).toUpperCase().padStart(6, '0')}`,
    placedAt: now.toISOString(),
    name: details.name.trim(),
    method: details.method,
    destination: details.method === 'delivery' ? `${details.address.trim()}, ${details.city.trim()}` : '',
    cart,
  };
}
