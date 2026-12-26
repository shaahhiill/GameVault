import {SavedItems} from '@/components/product/SavedItems';
import {PageHeader} from '@/components/ui/PageHeader';
import {pageMetadata} from '@/lib/metadata';

export const metadata = {...pageMetadata('Saved items', 'Products you have saved on this device.', '/saved/'), robots: {index: false}};

export default function SavedPage() {
  return (
    <article className="container page">
      <PageHeader title="Saved items">Kept on this device only.</PageHeader>
      <SavedItems />
    </article>
  );
}
