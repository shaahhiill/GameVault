import type {Metadata} from 'next';
import {BreadcrumbItem, Breadcrumbs} from '@astryxdesign/core/Breadcrumbs';
import {notFound} from 'next/navigation';
import {AddToBag, SaveButton} from '@/components/product/ProductActions';
import {Price} from '@/components/product/Price';
import {ProductGrid} from '@/components/product/ProductCard';
import {imageUrl, Picture} from '@/components/ui/Picture';
import {products, type Product} from '@/data/products';
import {site} from '@/data/site';
import {bySlug, relatedTo, section} from '@/lib/catalogue';
import {formatDate} from '@/lib/format';
import {pageMetadata} from '@/lib/metadata';
import styles from './page.module.css';

type Props = {params: Promise<{slug: string}>};

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({slug}) => ({slug}));

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const product = bySlug.get((await params).slug);
  return product ? pageMetadata(product.name, product.summary, `/product/${product.slug}/`) : {};
}

function facts(product: Product): [string, string][] {
  switch (product.category) {
    case 'game':
      return [
        ['Platforms', product.platforms.join(', ')],
        ['Genre', product.genres.join(', ')],
        ['Released', product.released ? formatDate(product.released) : 'Date to be announced'],
      ];
    case 'console':
      return [['Brand', product.brand]];
    case 'part':
      return [['Brand', product.brand], ...product.specs];
  }
}

const structuredData = (product: Product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.summary,
  image: new URL(imageUrl(product.image), site.url).href,
  ...(product.category !== 'game' && {brand: {'@type': 'Brand', name: product.brand}}),
  ...(product.price !== null && {
    offers: {'@type': 'Offer', price: product.price, priceCurrency: 'LKR', url: new URL(`/product/${product.slug}/`, site.url).href},
  }),
});

export default async function ProductPage({params}: Props) {
  const product = bySlug.get((await params).slug);
  if (!product) notFound();
  const parent = section[product.category];
  const art = product.category === 'game' ? product.art : undefined;

  return (
    <article className="container page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData(product)).replaceAll('<', '\\u003c')}} />
      <Breadcrumbs>
        <BreadcrumbItem href={parent.href}>{parent.label}</BreadcrumbItem>
        <BreadcrumbItem isCurrent>{product.name}</BreadcrumbItem>
      </Breadcrumbs>

      <section className={styles.product} data-category={product.category}>
        <figure className={styles.media}>
          <Picture className={styles.image} image={product.image} alt={product.category === 'game' ? `Cover of ${product.name}` : product.name} sizes={product.category === 'game' ? '(min-width: 64rem) 380px, 75vw' : '(min-width: 64rem) 560px, 92vw'} isPriority />
        </figure>
        <section className={styles.body}>
          <h1>{product.name}</h1>
          <p className={styles.summary}>{product.summary}</p>
          <Price product={product} className={styles.price} />
          <footer className={styles.actions}>
            {product.price !== null && <AddToBag product={product} />}
            <SaveButton product={product} />
          </footer>
          <dl className={styles.facts}>
            {facts(product).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </section>

      {art && (
        <figure className={styles.art}>
          <Picture className={styles.artImage} image={art} alt={`Artwork from ${product.name}`} sizes="(min-width: 80rem) 1200px, 94vw" />
        </figure>
      )}

      <section className={styles.related}>
        <h2>{product.category === 'part' ? `More ${product.type.toLowerCase()}` : `More ${parent.label.toLowerCase()}`}</h2>
        <ProductGrid products={relatedTo(product, product.category === 'part' ? (product.type === 'Memory' ? 3 : 5) : 5)} />
      </section>
    </article>
  );
}
