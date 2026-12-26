import type {MetadataRoute} from 'next';
import {products} from '@/data/products';
import {navigation, site} from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...navigation.map(({href}) => href), ...products.map(({slug}) => `/product/${slug}/`)];
  return paths.map((path) => ({url: new URL(path, site.url).href}));
}
