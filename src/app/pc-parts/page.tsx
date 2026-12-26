import {PartCatalogue} from '@/components/product/Catalogue';
import {PageHeader} from '@/components/ui/PageHeader';
import {pageMetadata} from '@/lib/metadata';

export const metadata = pageMetadata('PC parts', 'Processors, graphics cards, motherboards, memory and storage for building or upgrading a gaming PC.', '/pc-parts/');

export default function PartsPage() {
  return (
    <article className="container page">
      <PageHeader title="PC parts">Processors, graphics cards, motherboards, memory and storage.</PageHeader>
      <PartCatalogue />
    </article>
  );
}
