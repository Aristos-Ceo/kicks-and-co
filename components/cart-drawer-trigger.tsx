'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ShoppingCart, X, Minus, Plus, Trash2, ArrowUpRight } from 'lucide-react';
import { money } from '@/lib/catalog';
import { readCart, writeCart, type CartLine } from '@/lib/client-store';
export default function CartDrawerTrigger({ active = false }: { active?: boolean }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  useEffect(() => {
    const read = () => setLines(readCart());
    read();
    window.addEventListener('storage', read);
    window.addEventListener('outform:store-updated', read);
    return () => { window.removeEventListener('storage', read); window.removeEventListener('outform:store-updated', read); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  const count = lines.reduce((total, line) => total + line.qty, 0);
  const subtotal = useMemo(() => lines.reduce((total, line) => total + line.product.price * line.qty, 0), [lines]);
  function change(index: number, delta: number) {
    const next = [...lines];
    const line = next[index];
    const max = Math.min(10, line.product.stock === undefined ? 10 : line.product.stock[line.size] ?? 0);
    const qty = line.qty + delta;
    if (qty < 1) return;
    if (qty > max) return;
    next[index] = { ...line, qty };
    writeCart(next);
  }
  function remove(index: number) { writeCart(lines.filter((_, itemIndex) => itemIndex !== index)); }
  return <>
    <button className={`cart-drawer-trigger${active ? ' is-active' : ''}`} type="button" aria-current={active ? 'page' : undefined} onClick={() => setOpen(true)} aria-label={`Open shopping bag, ${count} items`}><ShoppingCart/><i>{count}</i></button>
    <AnimatePresence>
      {open && <motion.div className="cart-drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .2 }} onClick={() => setOpen(false)}>
        <motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" initial={reduceMotion ? { x: 0 } : { x: '100%' }} animate={{ x: 0 }} exit={reduceMotion ? { x: 0 } : { x: '100%' }} transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 30 }} onClick={event => event.stopPropagation()}>
          <div className="cart-drawer-heading"><div><span className="eyebrow">KICKS AND CO. / YOUR SELECTION</span><h2>THE BAG <em>({count})</em></h2></div><button type="button" onClick={() => setOpen(false)} aria-label="Close shopping bag"><X/></button></div>
          {lines.length ? <><div className="cart-drawer-lines">{lines.map((line,index)=><article className="cart-drawer-line" key={`${line.product.id}-${line.size}`}><div className="cart-drawer-image"><Image src={line.product.image} alt={line.product.name} fill sizes="100px"/></div><div className="cart-drawer-info"><small>{line.product.brand}</small><b>{line.product.name}</b><span>{line.size}</span><strong>{money(line.product.price)}</strong><div className="cart-drawer-quantity"><button type="button" aria-label="Decrease quantity" disabled={line.qty<=1} onClick={()=>change(index,-1)}><Minus size={12}/></button><span>{line.qty}</span><button type="button" aria-label="Increase quantity" disabled={line.qty>=10||(line.product.stock!==undefined&&line.qty>=(line.product.stock[line.size]??0))} onClick={()=>change(index,1)}><Plus size={12}/></button><button type="button" className="cart-drawer-remove" aria-label="Remove item" onClick={()=>remove(index)}><Trash2 size={13}/></button></div></div></article>)}</div><div className="cart-drawer-bottom"><div className="cart-drawer-subtotal"><span>SUBTOTAL</span><b>{money(subtotal)}</b></div><p>Delivery is confirmed at demo checkout. No payment is collected.</p><Link className="button button-dark" href="/checkout" onClick={()=>setOpen(false)}>CONTINUE TO CHECKOUT <ArrowUpRight size={15}/></Link><Link className="cart-drawer-view" href="/cart" onClick={()=>setOpen(false)}>VIEW FULL BAG</Link></div></> : <div className="cart-drawer-empty"><span className="eyebrow">NOTHING IN THE BAG / 000</span><h3>YOUR ROTATION<br/><em>IS STILL WAITING.</em></h3><p>Discover something worth taking home.</p><Link className="button button-dark" href="/shop" onClick={()=>setOpen(false)}>SHOP SNEAKERS ↗</Link></div>}
        </motion.aside>
      </motion.div>}
    </AnimatePresence>
  </>;
}
