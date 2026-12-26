import type {Cart} from '@/lib/cart';
import {cartLines, cartTotal} from '@/lib/cart';
import {formatPrice} from '@/lib/format';
import {BagThumbnail} from '../cart/BagDrawer';
import styles from './Checkout.module.css';

export function OrderLines({cart}: {cart: Cart}) {
  return (
    <>
      <ul>
        {cartLines(cart).map(({product, quantity, total}) => (
          <li key={product.slug} className={styles.line}>
            <BagThumbnail image={product.image} isPhoto={product.category !== 'game'} />
            <p>
              <strong>{product.name}</strong>
              <br />
              Quantity {quantity}
            </p>
            <p className={styles.lineTotal}>{formatPrice(total)}</p>
          </li>
        ))}
      </ul>
      <p className={styles.total}>
        Total <strong>{formatPrice(cartTotal(cart))}</strong>
      </p>
    </>
  );
}
