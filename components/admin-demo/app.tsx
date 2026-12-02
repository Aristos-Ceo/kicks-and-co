'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Boxes, ExternalLink, Layers, LayoutDashboard, Mail, Megaphone, MessageSquare, Menu, NotebookPen, Package, PanelLeftClose, PanelLeftOpen, Settings, ShoppingCart, Tags, Users, X, BookOpen } from 'lucide-react';
import { DemoProvider, useDemo } from './store';
import { Overview, OrderDetail, OrdersView, ProductForm, ProductsView } from './views-core';
import { ContentView, CustomersView, InventoryView, JournalView, MessagesView, NewsletterView, SettingsView, TaxonView } from './views-more';

const NAV = [
  { group: 'Store', items: [{ href: '/admin', label: 'Overview', Icon: LayoutDashboard }, { href: '/admin/products', label: 'Products', Icon: Package }, { href: '/admin/orders', label: 'Orders', Icon: ShoppingCart }, { href: '/admin/customers', label: 'Customers', Icon: Users }, { href: '/admin/inventory', label: 'Inventory', Icon: Boxes }] },
  { group: 'Catalogue', items: [{ href: '/admin/categories', label: 'Categories', Icon: Tags }, { href: '/admin/brands', label: 'Brands', Icon: Layers }, { href: '/admin/collections', label: 'Collections', Icon: BookOpen }] },
  { group: 'Marketing', items: [{ href: '/admin/content', label: 'Promotions', Icon: Megaphone }, { href: '/admin/journal', label: 'Journal', Icon: NotebookPen }, { href: '/admin/newsletter', label: 'Newsletter', Icon: Mail }, { href: '/admin/messages', label: 'Messages', Icon: MessageSquare }] },
  { group: 'System', items: [{ href: '/admin/settings', label: 'Settings', Icon: Settings }] },
];

function Route({ path }: { path: string }) {
  const parts = path.replace(/^\/admin\/?/, '').split('/').filter(Boolean);
  const [section, id] = parts;
  switch (section) {
    case undefined: return <Overview />;
    case 'products': return id === 'new' ? <ProductForm /> : id ? <ProductForm id={decodeURIComponent(id)} /> : <ProductsView />;
    case 'orders': return id ? <OrderDetail id={decodeURIComponent(id)} /> : <OrdersView />;
    case 'customers': return <CustomersView />;
    case 'inventory': return <InventoryView />;
    case 'categories': return <TaxonView kind="categories" />;
    case 'brands': return <TaxonView kind="brands" />;
    case 'collections': return <TaxonView kind="collections" />;
    case 'content': return <ContentView />;
    case 'journal': return <JournalView />;
    case 'newsletter': return <NewsletterView />;
    case 'messages': return <MessagesView />;
    case 'settings': return <SettingsView />;
    default: return <div className="ad-empty"><b>Page not found</b><span>That admin page does not exist.</span><Link className="ad-btn" href="/admin">Back to overview</Link></div>;
  }
}

function Shell() {
  const path = usePathname() || '/admin';
  const { toastMessage } = useDemo();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => { setOpen(false); window.scrollTo?.(0, 0); }, [path]);
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey); }, []);
  const active = (href: string) => (href === '/admin' ? path === '/admin' : path.startsWith(href));
  return (
    <div className={`ad-app ${collapsed ? 'is-collapsed' : ''} ${open ? 'is-open' : ''}`}>
      <a className="ad-skip" href="#ad-main">Skip to content</a>
      <header className="ad-topbar">
        <button type="button" className="ad-icon ad-menu" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu aria-hidden="true" /></button>
        <button type="button" className="ad-icon ad-collapse" onClick={() => setCollapsed((v) => !v)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-pressed={collapsed}>{collapsed ? <PanelLeftOpen aria-hidden="true" /> : <PanelLeftClose aria-hidden="true" />}</button>
        <Link href="/admin" className="ad-brand">Kicks<span>&amp;Co.</span><small>Control room</small></Link>
        <span className="ad-demo-badge" title="Changes are stored only in this browser">Demo workspace</span>
        <Link href="/" target="_blank" className="ad-btn ad-view-store">View storefront <ExternalLink aria-hidden="true" /></Link>
      </header>
      <div className="ad-body">
        <div className="ad-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
        <aside className="ad-side" aria-label="Admin navigation">
          <button type="button" className="ad-icon ad-close" onClick={() => setOpen(false)} aria-label="Close navigation"><X aria-hidden="true" /></button>
          <nav>{NAV.map((g) => <div key={g.group}><span>{g.group}</span>{g.items.map(({ href, label, Icon }) => <Link key={href} href={href} className={active(href) ? 'is-active' : ''} aria-current={active(href) ? 'page' : undefined} title={label}><Icon aria-hidden="true" /><em>{label}</em></Link>)}</div>)}</nav>
        </aside>
        <main id="ad-main" className="ad-main">
          <p className="ad-banner" role="note"><b>Demo workspace.</b> Data below is demonstration data seeded from the local catalogue. Changes are saved in this browser only and are not sent to a server. Connect Supabase to use the persistent admin.</p>
          <Route path={path} />
        </main>
      </div>
      <div className={`ad-toast ${toastMessage ? 'is-on' : ''}`} role="status" aria-live="polite">{toastMessage}</div>
    </div>
  );
}

export default function AdminDemoApp() { return <DemoProvider><Shell /></DemoProvider>; }
