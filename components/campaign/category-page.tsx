import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { brandSlug, pickBySlug } from '@/lib/campaign';
import CategoryHeroShop from './category-shop';
import MarineInfographic from './marine-infographic';
import CyanLanding from './cyan-landing';
import VerticalBand from './vertical-band';
import SplitPromo from './split-promo';
import CategoryPosters from './category-posters';

type Props = { items: Product[]; categoryOptions: string[]; brandOptions: string[]; initialCategory?: string; kicker: string; intro: string };

const first = (items: Product[], slugs: string[], fallback: Product) => pickBySlug(items, slugs)[0] || fallback;

/** Category page = 3.1 hero + shop, then the 3.2–3.5 campaign sections, all fed by the real catalogue. */
export default function CategoryPageView({ items, categoryOptions, brandOptions, initialCategory, kicker, intro }: Props) {
  const fallback = items[0];
  const infographic = first(items, ['jordan-air-jordan-4-retro'], fallback);
  const featured = first(items, ['nike-air-max-90'], fallback);
  const cards = pickBySlug(items, ['jordan-air-jordan-1-high-og', 'new-balance-9060', 'asics-gel-kayano-14']);
  const rows = [
    { label: 'Basketball', href: '/categories/basketball', color: '#f26a1b', ink: '#ffffff', product: first(items, ['jordan-air-jordan-1-high-og'], fallback) },
    { label: 'Urban', href: '/categories/lifestyle', color: '#b3122b', ink: '#ffffff', product: first(items, ['nike-blazer-mid-77'], fallback) },
    { label: 'Running', href: '/categories/running', color: '#1f5cf0', ink: '#ffffff', product: first(items, ['nike-pegasus-41'], fallback) },
    { label: 'Jordan', href: '/brands/jordan', color: '#e9ff1a', ink: '#111111', product: first(items, ['jordan-air-jordan-11-retro'], fallback) },
  ];
  const left = pickBySlug(items, ['hoka-speedgoat-6', 'hoka-gaviota-5', 'hoka-arahi-7']);
  const right = pickBySlug(items, ['nike-pegasus-41', 'asics-gel-nimbus-10-1', 'puma-deviate-nitro-3']);
  const makers = [...new Set(items.filter((p) => !initialCategory || p.category === initialCategory).map((p) => p.brand))].slice(0, 6);

  return (
    <>
      <CategoryHeroShop items={items} categoryOptions={categoryOptions} initialCategory={initialCategory} kicker={kicker} intro={intro} />
      <MarineInfographic product={infographic} />
      <CyanLanding items={items} featured={featured} cards={cards} brandOptions={brandOptions} />
      <VerticalBand rows={rows} />
      <SplitPromo left={left} right={right} ctaHref="/categories/running" />
      <CategoryPosters items={items} />
      <nav className="of-cat-next" aria-label="Keep exploring">
        <span>Keep exploring</span>
        {categoryOptions.filter((name) => name !== initialCategory).map((name) => <Link key={name} href={`/categories/${name.toLowerCase()}`}>{name}</Link>)}
        {makers.map((brand) => <Link key={brand} href={`/brands/${brandSlug(brand)}`}>{brand}</Link>)}
      </nav>
    </>
  );
}
