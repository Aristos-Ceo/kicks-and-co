'use client';

import { useEffect, useState } from 'react';
import type { Product } from '@/lib/catalog';
import ProductCard from './product-card';

export default function RecentlyViewed({ products }: { products: Product[] }) {
  const [recent, setRecent] = useState<Product[]>([]);
  useEffect(() => {
    try {
      const slugs = JSON.parse(localStorage.getItem('outform-recently-viewed') || '[]') as string[];
      setRecent(slugs.map((slug) => products.find((product) => product.slug === slug)).filter((product): product is Product => Boolean(product)).slice(0, 4));
    } catch {
      setRecent([]);
    }
  }, [products]);

  if (!recent.length) return null;
  return <section className="recently-viewed-section"><div className="related-heading"><div><span className="eyebrow">YOUR BROWSING TRAIL / KICKS AND CO.</span><h2>RECENTLY <em>VIEWED.</em></h2></div></div><div className="product-grid">{recent.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>;
}
