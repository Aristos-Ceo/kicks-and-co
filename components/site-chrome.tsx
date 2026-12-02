'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingCart, X, UserRound, House, Store, Footprints, Zap, Trophy, Star, Mountain, Layers } from 'lucide-react';
import NewsletterForm from './newsletter-form';
import { Cut } from './campaign/ui';

type CartLine = { qty?: number };
type WishlistItem = { id?: string };

function readCounts() {
  try {
    const cart = JSON.parse(localStorage.getItem('outform-cart') || '[]') as CartLine[];
    const wishlist = JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as WishlistItem[];
    return {
      cart: cart.reduce((sum, line) => sum + (Number(line.qty) || 0), 0),
      wish: wishlist.length,
    };
  } catch {
    return { cart: 0, wish: 0 };
  }
}

export function MobileDock() {
  const pathname = usePathname();
  const [counts, setCounts] = useState({ cart: 0, wish: 0 });

  useEffect(() => {
    const update = () => setCounts(readCounts());
    update();
    window.addEventListener('storage', update);
    window.addEventListener('outform:store-updated', update);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('outform:store-updated', update);
    };
  }, []);

  const links = [
    { href: '/', label: 'HOME', icon: House },
    { href: '/shop', label: 'SHOP', icon: Store },
    { href: '/search', label: 'SEARCH', icon: Search },
    { href: '/wishlist', label: 'SAVED', icon: Heart, count: counts.wish },
    { href: '/account/profile', label: 'PROFILE', icon: UserRound },
  ];

  return (
    <nav className="mobile-dock" aria-label="Quick shopping navigation">
      {links.map((item) => {
        const Icon = item.icon;
        const active = item.href === '/' ? pathname === '/' : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={active ? 'is-active' : ''}>
            <span className="mobile-dock-icon">
              <Icon />
              {typeof item.count === 'number' && item.count > 0 && <i>{item.count}</i>}
            </span>
            <small>{item.label}</small>
          </Link>
        );
      })}
    </nav>
  );
}

const primaryLinks = [
  { href: '/', label: 'HOME' },
  { href: '/shop', label: 'SHOP' },
  { href: '/new-arrivals', label: 'NEW ARRIVALS' },
  { href: '/categories', label: 'CATEGORIES' },
  { href: '/brands', label: 'BRANDS' },
  { href: '/collections', label: 'COLLECTIONS' },
];

export function SiteHeader({ variant = 'default' }: { variant?: 'default' | 'campaign' | 'campaign-light' }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [counts, setCounts] = useState({ cart: 0, wish: 0 });

  useEffect(() => {
    const update = () => setCounts(readCounts());
    update();
    window.addEventListener('storage', update);
    window.addEventListener('outform:store-updated', update);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('outform:store-updated', update);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {(() => { const header = (<header className={variant === 'campaign-light' ? 'header of-nav of-nav-light' : 'header of-nav'}>
        <Link href="/" className="wordmark" aria-label="Kicks and Co. home">
          <Image src="/brand/kicks-mark.svg" alt="" width={29} height={29} priority />
          <span className="wordmark-copy">Kicks and Co.</span>
        </Link>
        <nav aria-label="Main navigation">
          {primaryLinks.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={active ? 'is-active' : ''}>{item.label}</Link>;
          })}
        </nav>
        <div className="header-actions">
          <Link href="/search" className="of-search-pill"><Search aria-hidden="true" /> Search</Link>
          <Link href="/account" aria-label="Your account"><UserRound /></Link>
          <Link href="/wishlist" aria-label={`Wishlist, ${counts.wish} saved`}><Heart /><i>{counts.wish}</i></Link>
          <Link href="/cart" aria-label={`Shopping cart, ${counts.cart} items`}><ShoppingCart /><i>{counts.cart}</i></Link>
          <button className="menu-trigger" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>); return variant !== 'default' ? header : <div className="of-nav-band">{header}</div>; })()}
      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Main menu">
          <div className="mobile-menu-head"><span>KICKS AND CO. / MENU</span><button className="close-menu" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
          {primaryLinks.map((item, index) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}><small>0{index + 1}</small>{item.label}<span>↗</span></Link>)}
          <div className="mobile-menu-utility"><Link href="/account" onClick={() => setOpen(false)}>ACCOUNT ↗</Link><Link href="/wishlist" onClick={() => setOpen(false)}>SAVED PAIRS ↗</Link></div>
        </div>
      )}
      <MobileDock />
    </>
  );
}

const SOCIALS = [
  { name: 'Instagram', url: process.env.NEXT_PUBLIC_INSTAGRAM_URL, path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5zM17.2 6.3a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z' },
  { name: 'Telegram', url: process.env.NEXT_PUBLIC_TELEGRAM_URL, path: 'M21 4 3 11l5 2 2 6 3-4 5 4 3-15zM8.5 13l9-6-6.5 7z' },
  { name: 'X (Twitter)', url: process.env.NEXT_PUBLIC_TWITTER_URL, path: 'M4 4l7.2 9.6L4.4 20h2l5.6-5.2L16.4 20H20l-7.6-10.2L18.8 4h-2l-5.2 4.8L7.6 4z' },
];
const FOOT_CATEGORIES = [
  { name: 'Lifestyle', slug: 'lifestyle', Icon: Footprints },
  { name: 'Running', slug: 'running', Icon: Zap },
  { name: 'Basketball', slug: 'basketball', Icon: Trophy },
  { name: 'Classics', slug: 'classics', Icon: Star },
  { name: 'Outdoor', slug: 'outdoor', Icon: Mountain },
  { name: 'Skate', slug: 'skate', Icon: Layers },
];

export function SiteFooter() {
  const socials = SOCIALS.filter((item) => Boolean(item.url));
  return (
    <>
      <section className="of-foot-promo" aria-label="Trail-ready footwear">
        <div className="of-foot-panel" aria-hidden="true" />
        <div className="of-foot-shoe"><Cut image="/assets/Products/HOKA/8%20(2).jpg" alt="Yellow trail running shoe with a patterned outsole" sizes="(max-width:700px) 80vw, 40vw" /></div>
        <div className="of-foot-promo-copy">
          <span>TRAIL-READY</span>
          <h2 className="of-foot-promo-h">Built for the long way round.</h2>
          <p>New season trail, outdoor and everyday-adventure pairs from Salomon, HOKA, ASICS and more.</p>
          <Link href="/categories/outdoor" className="of-foot-cta">Shop outdoor</Link>
        </div>
      </section>
      <footer className="of-footer">
        <div className="of-foot-grid">
          <div className="of-foot-brand">
            <Link className="of-foot-logo" href="/"><Image src="/brand/kicks-mark.svg" alt="" width={30} height={30} /><span>Kicks and Co.</span></Link>
            <p>Curated sneakers. Considered culture. A different perspective on your everyday rotation.</p>
            <nav className="of-foot-cats" aria-label="Shop by category">
              {FOOT_CATEGORIES.map(({ name, slug, Icon }) => <Link key={slug} href={`/categories/${slug}`} aria-label={name} title={name}><Icon aria-hidden="true" /></Link>)}
            </nav>
            {socials.length > 0 && <div className="of-foot-social">{socials.map((item) => <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.path} fill="currentColor" /></svg></a>)}</div>}
          </div>
          <div className="of-foot-col"><b>Discover</b><small>Find your next form.</small><Link href="/shop">Shop all</Link><Link href="/new-arrivals">New arrivals</Link><Link href="/categories">Categories</Link><Link href="/brands">Brands</Link><Link href="/collections">Collections</Link></div>
          <div className="of-foot-col"><b>Help &amp; support</b><small>We are here to help.</small><Link href="/about">About Kicks and Co.</Link><Link href="/contact">Contact</Link><Link href="/shipping">Shipping</Link><Link href="/returns">Returns</Link><Link href="/size-guide">Size guide</Link><Link href="/faq">FAQs</Link></div>
          <div className="of-foot-col"><b>Your account</b><small>Orders, saves and bag.</small><Link href="/account/login">Sign in</Link><Link href="/account/register">Create account</Link><Link href="/wishlist">Wishlist</Link><Link href="/cart">Shopping cart</Link></div>
          <div className="of-foot-col of-foot-news">
            <b>The occasional note</b><small>New releases and considered edits. No noise.</small>
            <NewsletterForm />
            <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
          </div>
        </div>
        <div className="of-foot-bottom"><span>© 2026 Kicks and Co. Independent sneaker culture.</span><span>Find your next form ↗</span></div>
      </footer>
    </>
  );
}
