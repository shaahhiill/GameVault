import {PcBuilder} from '@/components/builder/PcBuilder';
import {PageHeader} from '@/components/ui/PageHeader';
import {pageMetadata} from '@/lib/metadata';

export const metadata = pageMetadata('PC builder', 'Choose a processor, motherboard, memory, graphics card and storage, and see which parts fit together and what they cost.', '/pc-builder/');

export default function PcBuilderPage() {
  return (
    <article className="container page">
      <PageHeader title="PC builder">Choose five parts and see whether they fit together. Your build is kept on this device.</PageHeader>
      <PcBuilder />
    </article>
  );
}
