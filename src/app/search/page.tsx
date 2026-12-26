import {SearchResults} from '@/components/product/SearchResults';
import {PageHeader} from '@/components/ui/PageHeader';
import {pageMetadata} from '@/lib/metadata';

export const metadata = {...pageMetadata('Search', 'Search games, consoles and PC parts.', '/search/'), robots: {index: false}};

export default function SearchPage() {
  return (
    <article className="container page">
      <PageHeader title="Search" />
      <SearchResults />
    </article>
  );
}
