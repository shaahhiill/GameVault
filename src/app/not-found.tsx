import {Button} from '@astryxdesign/core/Button';
import {NotFoundFigure} from '@/components/ui/NotFoundFigure';
import {PageHeader} from '@/components/ui/PageHeader';

export const metadata = {title: 'Page not found'};

export default function NotFound() {
  return (
    <article className="container page">
      <PageHeader title="We can’t find that page">The address may have changed. The shop is still here.</PageHeader>
      <NotFoundFigure />
      <Button label="Browse games" variant="primary" size="lg" href="/games/" />
    </article>
  );
}
