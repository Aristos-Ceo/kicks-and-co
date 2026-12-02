'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollEffects({ scope }: { scope: 'home' | 'store' }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const revealSelector = scope === 'home'
      ? '.current-edit-section, .product-anatomy-section, .culture-stats, .campaign-feature-main'
      : '.shop-masthead-final, .category-index-head, .brand-index-masthead, .collection-index-masthead, .product-detail-experience, .size-guide-hero';
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(revealSelector).forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 18 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.68,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('.editorial-image img, .collection-image img, .campaign-feature-main > img').forEach((image) => {
        gsap.to(image, {
          yPercent: -3,
          ease: 'none',
          scrollTrigger: { trigger: image.parentElement || image, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
      });
    });
    return () => context.revert();
  }, [scope]);
  return null;
}
