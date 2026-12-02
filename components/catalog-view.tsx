'use client';

import { useMemo, useState } from 'react';
import { SlidersHorizontal, Search as SearchIcon, RotateCcw, ChevronDown } from 'lucide-react';
import ProductCard from './product-card';
import { products as localProducts, brands, type Product } from '@/lib/catalog';

const collectionCategories: Record<string, string[]> = {
  daily: ['Lifestyle', 'Classics'],
  court: ['Basketball', 'Classics'],
  grid: ['Outdoor', 'Running'],
  classic: ['Classics'],
};
const defaultCategories = ['Lifestyle', 'Running', 'Basketball', 'Classics', 'Outdoor', 'Skate'];

export default function CatalogView({
  initialBrand, initialCategory, initialCollection, initialNewOnly, initialQuery, heading = 'THE ROTATION', items, brandOptions, categoryOptions,
}: {
  initialBrand?: string; initialCategory?: string; initialCollection?: string; initialNewOnly?: boolean; initialQuery?: string;
  heading?: string; items?: Product[]; brandOptions?: string[]; categoryOptions?: string[];
}) {
  const source = items || localProducts;
  const brandsList = brandOptions || brands;
  const categoriesList = categoryOptions || defaultCategories;
  const colorOptions = [...new Set(source.flatMap((product) => product.colors).filter((color) => color && color.toLowerCase() !== 'core / assorted'))];
  const hasAvailabilityData = source.some((product) => Boolean(product.stock && Object.keys(product.stock).length));
  const [brand, setBrand] = useState(initialBrand || 'All');
  const [category, setCategory] = useState(initialCategory || 'All');
  const [size, setSize] = useState('All');
  const [color, setColor] = useState('All');
  const [tag, setTag] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [sort, setSort] = useState('featured');
  const [query, setQuery] = useState(initialQuery || '');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const minimum = minPrice === '' ? 0 : Number(minPrice);
    const maximum = maxPrice === '' ? Number.POSITIVE_INFINITY : Number(maxPrice);
    const result = source.filter((product) =>
      (brand === 'All' || product.brand.toLowerCase() === brand.toLowerCase()) &&
      (category === 'All' || product.category === category) &&
      (size === 'All' || product.sizes.includes(size)) &&
      (color === 'All' || product.colors.includes(color)) &&
      (tag === 'All' || product.tag === tag) &&
      (availability === 'All' || (availability === 'in-stock' && Boolean(product.stock && product.sizes.some((item) => (product.stock?.[item] ?? 0) > 0))) || (availability === 'unavailable' && Boolean(product.stock && product.sizes.every((item) => (product.stock?.[item] ?? 0) <= 0)))) &&
      product.price >= minimum && product.price <= maximum &&
      (!initialNewOnly || product.tag === 'NEW') &&
      (!initialCollection || !collectionCategories[initialCollection] || collectionCategories[initialCollection].includes(product.category)) &&
      `${product.brand} ${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()),
    );
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [source, brand, category, size, color, tag, availability, minPrice, maxPrice, sort, query, initialCollection, initialNewOnly]);

  const visible = filtered;
  const grouped = categoriesList.map((name) => ({ name, products: visible.filter((product) => product.category === name) })).filter((group) => group.products.length > 0);
  const activeCount = [brand !== 'All', category !== 'All', size !== 'All', color !== 'All', tag !== 'All', availability !== 'All', minPrice !== '', maxPrice !== ''].filter(Boolean).length;

  function reset() {
    setBrand(initialBrand || 'All');
    setCategory(initialCategory || 'All');
    setSize('All');
    setColor('All');
    setTag('All');
    setAvailability('All');
    setSort('featured');
    setQuery(initialQuery || '');
    setMinPrice('');
    setMaxPrice('');
    
  }

  function FilterFields() {
    return <>
      <label className="catalog-filter-field"><span>01 / LABEL</span><select value={brand} onChange={(event) => { setBrand(event.target.value); }}><option value="All">All brands</option>{brandsList.map((name) => <option key={name}>{name}</option>)}</select><ChevronDown /></label>
      <label className="catalog-filter-field"><span>02 / CATEGORY</span><select value={category} onChange={(event) => { setCategory(event.target.value); }}><option value="All">All categories</option>{categoriesList.map((name) => <option key={name}>{name}</option>)}</select><ChevronDown /></label>
      <label className="catalog-filter-field"><span>03 / EU SIZE</span><select value={size} onChange={(event) => { setSize(event.target.value); }}><option value="All">All sizes</option>{['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'].map((value) => <option key={value}>{value}</option>)}</select><ChevronDown /></label>
      {colorOptions.length > 0 && <label className="catalog-filter-field"><span>04 / COLOUR</span><select value={color} onChange={(event) => { setColor(event.target.value); }}><option value="All">All colours</option>{colorOptions.map((value) => <option key={value}>{value}</option>)}</select><ChevronDown /></label>}
      <label className="catalog-filter-field"><span>05 / EDIT</span><select value={tag} onChange={(event) => { setTag(event.target.value); }}><option value="All">All edits</option>{source.some((product) => product.tag === 'NEW') && <option value="NEW">New arrivals</option>}{source.some((product) => product.tag === 'FEATURED') && <option value="FEATURED">Featured</option>}</select><ChevronDown /></label>
      {hasAvailabilityData && <label className="catalog-filter-field"><span>06 / AVAILABILITY</span><select value={availability} onChange={(event) => { setAvailability(event.target.value); }}><option value="All">All stock states</option><option value="in-stock">In stock</option><option value="unavailable">Unavailable</option></select><ChevronDown /></label>}
      <div className="catalog-price-filter"><span>04 / PRICE RANGE · NGN</span><div><label><small>MIN</small><input type="number" min="0" inputMode="numeric" value={minPrice} onChange={(event) => { setMinPrice(event.target.value); }} placeholder="0" /></label><label><small>MAX</small><input type="number" min="0" inputMode="numeric" value={maxPrice} onChange={(event) => { setMaxPrice(event.target.value); }} placeholder="No limit" /></label></div></div>
    </>;
  }

  return <section className="catalog-experience" aria-label="Sneaker catalogue">
    <div className="catalog-intro-strip"><span>KICKS AND CO. INDEX / {source.length.toString().padStart(3, '0')} SILHOUETTES</span><span>CURATED SNEAKERS · CONSIDERED CULTURE</span></div>
    <div className="catalog-command">
      <label className="search-field"><SearchIcon /><input value={query} onChange={(event) => { setQuery(event.target.value); }} placeholder="Search a model, label or movement" aria-label="Search products" /></label>
      <label className="catalog-sort"><span>SORT BY</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name A–Z</option></select></label>
      <button className={`filter-toggle ${filtersOpen ? 'is-open' : ''}`} onClick={() => setFiltersOpen((value) => !value)} aria-expanded={filtersOpen}><SlidersHorizontal size={16} /> FILTERS <span>{activeCount}</span></button>
    </div>

    <div className="catalog-layout catalog-layout-wide">
      {filtersOpen && <div className="catalog-inline-filters" aria-label="Catalogue filters"><div className="catalog-filter-heading"><span className="eyebrow">REFINE THE ROTATION</span><button onClick={reset}>RESET <RotateCcw size={12} /></button></div><div className="catalog-filter-fields"><FilterFields /></div><p className="catalog-filter-note">Filters reflect the product information available in this catalogue.</p></div>}
      <div className="catalog-results">
        <div className="catalog-category-rail"><button className={category === 'All' ? 'active' : ''} onClick={() => { setCategory('All'); }}>ALL FORMS</button>{categoriesList.map((name) => <button className={category === name ? 'active' : ''} key={name} onClick={() => { setCategory(name); }}>{name.toUpperCase()}</button>)}</div>
        <div className="catalog-results-head"><div><span className="eyebrow">THE SELECTION / {heading}</span><h2>{heading}</h2></div><p><strong>{filtered.length.toString().padStart(3, '0')}</strong> PAIRS <span>/</span> {visible.length} DISPLAYED</p></div>
        {filtered.length > 0 ? <>
          <div className="catalog-category-groups">{grouped.map((group) => <section className="catalog-category-group" key={group.name}><div className="catalog-group-heading"><div><span className="eyebrow">CATEGORY INDEX / {String(categoriesList.indexOf(group.name) + 1).padStart(2, '0')}</span><h3>{group.name.toUpperCase()}</h3></div><span>{group.products.length.toString().padStart(2, '0')} IN THIS VIEW</span></div><div className="product-grid catalog-product-grid">{group.products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>)}</div>
          <div className="catalog-load catalog-all-loaded"><span>ALL {filtered.length.toString().padStart(3, '0')} MATCHING PAIRS ARE DISPLAYED</span><span>END OF THE CURRENT ROTATION</span></div>
        </> : <div className="catalog-empty"><span>NO MATCHES / 000</span><h3>NOT IN THIS ROTATION.</h3><p>Try another model, label, size or price range. The right pair might be one turn away.</p><button onClick={reset}>RESET FILTERS <RotateCcw size={14} /></button></div>}
      </div>
    </div>
  </section>;
}
