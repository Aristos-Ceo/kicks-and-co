'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

type RotationProduct = {
  brand: string;
  name: string;
  price: string;
  image: string;
  tag: string;
  slug: string;
};

export default function RotationShowcase({ products }: { products: RotationProduct[] }) {
  const [active, setActive] = useState(0);
  const selected = products[active];

  if (!products.length) return null;

  return (
    <div className="rotation-showcase">
      <div className="rotation-showcase-top">
        <span>THE NINE-PAIR EDIT / KICKS AND CO. 001</span>
        <span>SELECT A FORM TO EXPLORE</span>
      </div>

      <div className="rotation-stage">
        <div className="rotation-stage-mark rotation-mark-left">FORM<br />FOLLOWS<br />FEELING.</div>
        <div className="rotation-stage-mark rotation-mark-right">OBJECTS<br />IN MOTION<br />/ 009</div>

        <div className="rotation-orbit rotation-orbit-one" />
        <div className="rotation-orbit rotation-orbit-two" />

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.slug}
            className="rotation-main-product"
            initial={{ opacity: 0, scale: .84, y: 25, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: .92, y: -15 }}
            transition={{ duration: .55, ease: [.22, 1, .36, 1] }}
          >
            <Image
              src={selected.image}
              alt={`${selected.brand} ${selected.name}`}
              fill
              priority
              sizes="(max-width: 700px) 90vw, 65vw"
            />
          </motion.div>
        </AnimatePresence>

        <div className="rotation-center-caption">
          <span>{String(active + 1).padStart(2, '0')} / 09</span>
          <span>{selected.tag}</span>
        </div>

        <div className="rotation-orbit-selectors">
          {products.map((product, index) => (
            <button
              key={product.slug}
              type="button"
              className={`rotation-selector ${active === index ? 'is-active' : ''}`}
              style={{ '--orbit-angle': `${(index * 360) / products.length}deg` } as React.CSSProperties}
              onClick={() => setActive(index)}
              aria-label={`Show ${product.brand} ${product.name}`}
              aria-pressed={active === index}
            >
              <span className="rotation-selector-image">
                <Image src={product.image} alt="" fill sizes="90px" />
              </span>
              <span className="rotation-selector-number">{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rotation-product-meta">
        <div>
          <span className="eyebrow">{selected.brand} / CURRENTLY SELECTED</span>
          <h3>{selected.name}</h3>
          <p>{selected.tag} — A DISTINCT FORM IN THE CURRENT ROTATION.</p>
        </div>
        <div className="rotation-product-action">
          <strong>{selected.price}</strong>
          <Link href={`/products/${selected.slug}`}>
            DISCOVER THIS PAIR <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      <div className="rotation-mobile-selectors">
        {products.map((product, index) => (
          <button
            key={product.slug}
            type="button"
            onClick={() => setActive(index)}
            className={active === index ? 'is-active' : ''}
            aria-pressed={active === index}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            {product.brand}
          </button>
        ))}
      </div>
    </div>
  );
}
