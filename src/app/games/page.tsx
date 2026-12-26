import {GameCatalogue} from '@/components/product/Catalogue';
import {PageHeader} from '@/components/ui/PageHeader';
import {pageMetadata} from '@/lib/metadata';

export const metadata = pageMetadata('Games', 'Games for PlayStation, Xbox, Nintendo Switch and PC. Filter by genre and platform.', '/games/');

export default function GamesPage() {
  return (
    <article className="container page">
      <PageHeader title="Games">For PlayStation, Xbox, Nintendo Switch and PC.</PageHeader>
      <GameCatalogue />
    </article>
  );
}
