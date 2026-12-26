import {Confirmation} from '@/components/checkout/Confirmation';
import {pageMetadata} from '@/lib/metadata';

export const metadata = {...pageMetadata('Order placed', 'Your demo order.', '/checkout/confirmed/'), robots: {index: false}};

export default function ConfirmedPage() {
  return (
    <article className="container page">
      <Confirmation />
    </article>
  );
}
