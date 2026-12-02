'use client';

import HomeHero from './home-hero';
import HomeCampaigns from './campaign/home-campaigns';
import { HomeProductUI } from './campaign/home-features';
import { HomeCategoryList, HomeDrops, HomeBrandIntro, HomeNewsletter } from './campaign/home-sections';
import { products as defaultCatalog, type Product } from '@/lib/catalog';
import { SiteFooter, SiteHeader } from './site-chrome';

/** Homepage: hero → category list → featured pair → campaigns → latest drops → brand intro → newsletter. */
export default function Storefront({ catalog = defaultCatalog }: { catalog?: Product[] }) {
  return (
    <>
      <SiteHeader variant="campaign" />
      <main className="outform-home kc-home">
        <HomeHero catalog={catalog} />
        <HomeCategoryList items={catalog} />
        <HomeProductUI items={catalog} />
        <HomeCampaigns items={catalog} />
        <HomeDrops items={catalog} />
        <HomeBrandIntro items={catalog} />
        <HomeNewsletter />
      </main>
      <SiteFooter />
    </>
  );
}
