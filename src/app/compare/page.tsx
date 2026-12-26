import {Comparison} from '@/components/compare/Comparison';
import {PageHeader} from '@/components/ui/PageHeader';
import {pageMetadata} from '@/lib/metadata';

export const metadata = {...pageMetadata('Compare', 'Consoles and PC parts side by side, with their differences marked.', '/compare/'), robots: {index: false}};

export default function ComparePage() {
  return (
    <article className="container page">
      <PageHeader title="Compare">Up to four consoles or PC parts of the same kind, side by side.</PageHeader>
      <Comparison />
    </article>
  );
}
