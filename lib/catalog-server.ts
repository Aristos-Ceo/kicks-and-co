import { products as localProducts, type Product, brands as localBrands, brandIntroductions as localBrandCopy, collections as localCollections, categoryIntroductions as localCategoryCopy } from '@/lib/catalog';
import { createSupabaseServerClient } from '@/lib/supabase/server';

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null ? value as Record<string, unknown> : null;
}

function relationName(value: unknown): string | undefined {
  const relation = Array.isArray(value) ? value[0] : value;
  const record = asRecord(relation);
  return typeof record?.name === 'string' ? record.name : undefined;
}

export async function getCatalogProducts(): Promise<Product[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return localProducts;
  const { data, error } = await supabase.from('products').select('*,brand:brands(name),category:categories(name),inventory(size,quantity)').eq('active', true).order('created_at', { ascending: false }).limit(300);
  if (error || !data?.length) return localProducts;

  const databaseProducts = (data as unknown as Record<string, unknown>[]).map((row) => {
    const fallback = localProducts.find((product) => product.slug === row.slug);
    const brand = relationName(row.brand) || fallback?.brand || 'KICKS AND CO.';
    const category = relationName(row.category) || fallback?.category || 'Lifestyle';
    const image = typeof row.image_path === 'string' && row.image_path.startsWith('/') ? row.image_path : fallback?.image || '/assets/Editorial campaign feature/1.jpg';
    const suppliedSizes = Array.isArray(row.sizes) ? row.sizes.filter((size): size is string => typeof size === 'string') : [];
    const sizes = suppliedSizes.length ? suppliedSizes : fallback?.sizes || ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'];
    const stockRows = Array.isArray(row.inventory) ? row.inventory.map(asRecord).filter((item): item is Record<string, unknown> => item !== null) : [];
    const stock = stockRows.length ? Object.fromEntries(stockRows.map((item) => [String(item.size), Number(item.quantity) || 0])) : undefined;
    const createdAt = typeof row.created_at === 'string' ? row.created_at : undefined;
    const isRecent = createdAt ? Date.now() - new Date(createdAt).getTime() < 30 * 24 * 60 * 60 * 1000 : false;
    const name = String(row.name || fallback?.name || 'Selected sneaker');
    const product: Product = {
      id: String(row.id),
      slug: String(row.slug),
      brand,
      name,
      price: Number(row.price) || 0,
      category,
      tag: fallback?.tag || (isRecent ? 'NEW' : 'CURATED'),
      image,
      description: String(row.description || fallback?.description || `${name} — a selected silhouette in the Kicks and Co. rotation.`),
      styleNotes: fallback?.styleNotes || 'An everyday rotation piece; keep the proportions considered and let the silhouette lead.',
      rotationNotes: fallback?.rotationNotes || `THE ROTATION NOTE — Build the look around ${name}, keep the palette intentional and make the pair your own.`,
      details: fallback?.details || [`BRAND / ${brand.toUpperCase()}`, `CATEGORY / ${category.toUpperCase()}`],
      colors: fallback?.colors || ['Core / assorted'],
      sizes,
      stock,
    };
    return product;
  });
  const databaseSlugs = new Set(databaseProducts.map((product) => product.slug));
  // The supplied 100-product catalogue remains browsable while a live database is being populated.
  return [...databaseProducts, ...localProducts.filter((product) => !databaseSlugs.has(product.slug))];
}

export async function getCatalogProductBySlug(slug: string) {
  const all = await getCatalogProducts();
  return all.find((product) => product.slug === slug) || null;
}

export type BrandRecord = { name: string; slug: string; description: string };
export type CollectionRecord = { name: string; slug: string; description: string };
export type CategoryRecord = { name: string; slug: string };

export async function getBrandRecords(): Promise<BrandRecord[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return localBrands.map((name) => ({ name, slug: name.toLowerCase().replaceAll(' ', '-'), description: localBrandCopy[name] }));
  const { data, error } = await supabase.from('brands').select('name,slug').order('name');
  if (error || !data?.length) return localBrands.map((name) => ({ name, slug: name.toLowerCase().replaceAll(' ', '-'), description: localBrandCopy[name] }));
  return data.map((row) => ({ name: row.name, slug: row.slug, description: localBrandCopy[row.name] || `${row.name} brings a distinct design language to the Kicks and Co. rotation. Explore the label's selected forms and points of view.` }));
}

export async function getCollectionRecords(): Promise<CollectionRecord[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return localCollections.map((item) => ({ ...item }));
  const { data, error } = await supabase.from('collections').select('name,slug,description').eq('active', true).order('name');
  if (error || !data?.length) return localCollections.map((item) => ({ ...item }));
  return data.map((row) => ({ name: row.name, slug: row.slug, description: row.description || 'A considered selection from the Kicks and Co. index.' }));
}

export async function getCategoryRecords(): Promise<CategoryRecord[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return Object.entries(localCategoryCopy).map(([name]) => ({ name, slug: name.toLowerCase() }));
  const { data, error } = await supabase.from('categories').select('name,slug').order('name');
  if (error || !data?.length) return Object.entries(localCategoryCopy).map(([name]) => ({ name, slug: name.toLowerCase() }));
  return data;
}
