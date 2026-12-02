'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { syncGuestWishlistAction } from '@/app/actions/wishlist';
import type { Product } from '@/lib/catalog';

export default function WishlistSync({ userId }: { userId: string }) {
  const router = useRouter();
  useEffect(() => {
    let active = true;
    try {
      const products = JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as Product[];
      const ids = [...new Set(products.map((product) => product.id).filter((id) => typeof id === 'string'))].sort();
      if (!ids.length) return;
      const signature = `outform-wishlist-sync:${userId}:${ids.join(',')}`;
      if (sessionStorage.getItem(signature)) return;
      sessionStorage.setItem(signature, '1');
      void syncGuestWishlistAction(ids).then((result) => {
        if (active && result.count > 0) router.refresh();
      }).catch(() => {
        sessionStorage.removeItem(signature);
      });
    } catch {
      return () => { active = false; };
    }
    return () => { active = false; };
  }, [router, userId]);
  return null;
}
