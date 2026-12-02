import { SiteHeader, SiteFooter } from './site-chrome';
import PageTransition from './page-transition';
import ScrollEffects from './scroll-effects';

export default function PageShell({ children, headerVariant = 'default' }: { children: React.ReactNode; headerVariant?: 'default' | 'campaign' | 'campaign-light' }) {
  return <><SiteHeader variant={headerVariant} /><ScrollEffects scope="store" /><main className={`inner-main${headerVariant !== 'default' ? ' of-main-campaign' : ''}`}><PageTransition>{children}</PageTransition></main><SiteFooter /></>;
}
