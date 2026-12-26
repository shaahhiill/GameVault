import {CompareLink} from '@/components/product/ProductActions';
import {ProductGrid} from '@/components/product/ProductCard';
import {PageHeader} from '@/components/ui/PageHeader';
import {consoles} from '@/lib/catalogue';
import {pageMetadata} from '@/lib/metadata';

export const metadata = pageMetadata('Consoles', 'Xbox Series X and S, PlayStation 5 and 5 Pro, and Nintendo Switch, with prices in rupees.', '/consoles/');

export default function ConsolesPage() {
  return (
    <article className="container page">
      <PageHeader title="Consoles">Xbox, PlayStation and Nintendo. Every console comes with the manufacturer’s warranty.</PageHeader>
      <p className="end">
        <CompareLink />
      </p>
      <h2 className="visually-hidden">All consoles</h2>
      <ProductGrid products={consoles} note={(product) => product.summary} priorityCount={2} />
    </article>
  );
}
