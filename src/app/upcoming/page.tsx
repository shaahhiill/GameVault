import {Button} from '@astryxdesign/core/Button';
import {ProductGrid} from '@/components/product/ProductCard';
import {SaveButton} from '@/components/product/ProductActions';
import {PageHeader} from '@/components/ui/PageHeader';
import {Picture} from '@/components/ui/Picture';
import {games, sortProducts, upcoming} from '@/lib/catalogue';
import {formatDate} from '@/lib/format';
import {pageMetadata} from '@/lib/metadata';
import styles from './page.module.css';

export const metadata = pageMetadata('Upcoming games', 'Games on the way, and the newest releases you can order now.', '/upcoming/');

const latest = sortProducts(games, 'newest').slice(0, 10);

export default function UpcomingPage() {
  return (
    <article className="container page">
      <PageHeader title="Upcoming games">Save a game now and find it again when it goes on sale.</PageHeader>
      <ul>
        {upcoming.map((game) => (
          <li key={game.slug} className={styles.feature}>
            <Picture className={styles.cover} image={game.image} alt={`Cover of ${game.name}`} sizes="(min-width: 40rem) 320px, 70vw" isPriority />
            <section className={styles.body}>
              <h2>{game.name}</h2>
              <p>{game.summary}</p>
              <dl className={styles.facts}>
                <dt>Release</dt>
                <dd>{game.released ? formatDate(game.released) : 'Date to be announced'}</dd>
                <dt>Platform</dt>
                <dd>{game.platforms.join(', ')}</dd>
              </dl>
              <footer className={styles.actions}>
                <SaveButton product={game} />
                <Button label="View game" aria-label={`View game: ${game.name}`} variant="ghost" size="lg" href={`/product/${game.slug}/`} />
              </footer>
            </section>
          </li>
        ))}
      </ul>
      <section className={styles.latest}>
        <h2>Newest releases</h2>
        <ProductGrid products={latest} note={(product) => (product.category === 'game' && product.released ? formatDate(product.released) : '')} />
      </section>
    </article>
  );
}
