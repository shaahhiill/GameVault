import {CheckoutForm} from '@/components/checkout/CheckoutForm';
import {PageHeader} from '@/components/ui/PageHeader';
import {pageMetadata} from '@/lib/metadata';

export const metadata = {...pageMetadata('Checkout', 'Choose delivery or store pickup.', '/checkout/'), robots: {index: false}};

export default function CheckoutPage() {
  return (
    <article className="container page">
      <PageHeader title="Checkout" />
      <CheckoutForm />
    </article>
  );
}
