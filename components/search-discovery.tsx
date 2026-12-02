'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Search } from 'lucide-react';
type Option = { name: string; slug: string };
export default function SearchDiscovery({ initialQuery = '', brands, categories }: { initialQuery?: string; brands: Option[]; categories: Option[] }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try { const saved = JSON.parse(localStorage.getItem('outform-recent-searches') || '[]'); if (Array.isArray(saved)) setRecent(saved.filter((value): value is string => typeof value === 'string').slice(0, 6)); }
    catch { setRecent([]); }
  }, []);
  function search(value = query) {
    const term = value.trim();
    if (!term) return;
    const next = [term, ...recent.filter(item => item.toLowerCase() !== term.toLowerCase())].slice(0, 6);
    setRecent(next);
    try { localStorage.setItem('outform-recent-searches', JSON.stringify(next)); } catch { /* private browsing may block storage */ }
    router.push(`/search?q=${encodeURIComponent(term)}`);
  }
  const popular = ['Air Max', 'Samba', 'Running', 'Salomon', 'Jordan'];
  return <section className="search-masthead"><span className="eyebrow">THE KICKS AND CO. FINDER / 001</span><h1>FIND THE <em>FORM.</em></h1><p>Search by silhouette, label or the way you move. Your next pair is somewhere in the rotation.</p><form className="search-discovery-form" onSubmit={event => { event.preventDefault(); search(); }}><Search/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Try a model, brand or movement" aria-label="Search the Kicks and Co. catalogue"/>{query && <button type="button" className="search-clear" onClick={() => { setQuery(''); router.push('/search'); }}>CLEAR</button>}<button type="submit">SEARCH THE ROTATION <ArrowUpRight size={16}/></button></form><div className="search-discovery-groups"><div className="search-suggestions"><span>POPULAR SEARCHES</span>{popular.map(value=><button type="button" onClick={()=>{setQuery(value);search(value)}} key={value}>{value}</button>)}</div>{recent.length>0&&<div className="search-suggestions search-recent"><span>RECENT SEARCHES</span>{recent.map(value=><button type="button" onClick={()=>{setQuery(value);search(value)}} key={value}>{value}</button>)}</div>}<div className="search-discovery-links"><div><span>EXPLORE LABELS</span>{brands.slice(0,6).map(brand=><Link href={`/brands/${brand.slug}`} key={brand.slug}>{brand.name} ↗</Link>)}</div><div><span>EXPLORE MOVEMENT</span>{categories.map(category=><Link href={`/categories/${category.slug}`} key={category.slug}>{category.name} ↗</Link>)}</div></div></div></section>;
}
