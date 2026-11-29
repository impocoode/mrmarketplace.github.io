import { createSupabaseServerClient } from '@/lib/supabase/server';
import { productQuerySchema, type ProductQuery, type ProductCard, type Category } from '@/lib/schemas/catalog';

async function getSupabase() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) throw new Error('Supabase tidak dikonfigurasi. Setel NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY.');
  return supabase;
}

export async function getCategories(): Promise<Category[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .is('parent_id', null)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getProducts(query: ProductQuery): Promise<{ products: ProductCard[]; total: number }> {
  const supabase = await getSupabase();
  const parsed = productQuerySchema.parse(query);
  const { q, category, subcategory, minPrice, maxPrice, sort, page, limit } = parsed;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let dbQuery = supabase
    .from('products')
    .select('*, seller:profiles!seller_id(full_name, slug), category:categories!category_id(name, slug)', { count: 'exact' })
    .eq('status', 'published')
    .eq('is_active', true);

  if (q) dbQuery = dbQuery.ilike('name', `%${q}%`);
  if (category) dbQuery = dbQuery.eq('category_id', category);
  if (subcategory) dbQuery = dbQuery.eq('subcategory_id', subcategory);
  if (minPrice !== undefined) dbQuery = dbQuery.gte('price', minPrice);
  if (maxPrice !== undefined) dbQuery = dbQuery.lte('price', maxPrice);

  const sortMap: Record<string, { column: string; ascending: boolean }> = {
    newest: { column: 'created_at', ascending: false },
    popular: { column: 'sales_count', ascending: false },
    price_asc: { column: 'price', ascending: true },
    price_desc: { column: 'price', ascending: false },
    rating: { column: 'rating_avg', ascending: false },
  };
  const { column, ascending } = sortMap[sort ?? 'newest'];
  dbQuery = dbQuery.order(column, { ascending }).range(from, to);

  const { data, error, count } = await dbQuery;
  if (error) throw error;

  const products: ProductCard[] = (data ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    discount_price: p.discount_price,
    thumbnail_url: p.thumbnail_url,
    seller_id: p.seller_id,
    seller_name: p.seller?.full_name ?? 'Toko',
    seller_slug: p.seller?.slug ?? '',
    category_name: p.category?.name ?? '',
    category_slug: p.category?.slug ?? '',
    rating_avg: p.rating_avg,
    reviews_count: p.reviews_count,
    sales_count: p.sales_count,
    is_featured: p.is_featured,
    created_at: p.created_at,
  }));

  return { products, total: count ?? 0 };
}

export async function getProductBySlug(slug: string): Promise<ProductCard | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select('*, seller:profiles!seller_id(full_name, slug), category:categories!category_id(name, slug)')
    .eq('slug', slug)
    .eq('status', 'published')
    .eq('is_active', true)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: data.price,
    discount_price: data.discount_price,
    thumbnail_url: data.thumbnail_url,
    seller_id: data.seller_id,
    seller_name: data.seller?.full_name ?? 'Toko',
    seller_slug: data.seller?.slug ?? '',
    category_name: data.category?.name ?? '',
    category_slug: data.category?.slug ?? '',
    rating_avg: data.rating_avg,
    reviews_count: data.reviews_count,
    sales_count: data.sales_count,
    is_featured: data.is_featured,
    created_at: data.created_at,
  };
}

export async function getFeaturedProducts(limit = 8): Promise<ProductCard[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select('*, seller:profiles!seller_id(full_name, slug), category:categories!category_id(name, slug)')
    .eq('status', 'published')
    .eq('is_active', true)
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    discount_price: p.discount_price,
    thumbnail_url: p.thumbnail_url,
    seller_id: p.seller_id,
    seller_name: p.seller?.full_name ?? 'Toko',
    seller_slug: p.seller?.slug ?? '',
    category_name: p.category?.name ?? '',
    category_slug: p.category?.slug ?? '',
    rating_avg: p.rating_avg,
    reviews_count: p.reviews_count,
    sales_count: p.sales_count,
    is_featured: p.is_featured,
    created_at: p.created_at,
  }));
}

export async function getTrendingProducts(limit = 8): Promise<ProductCard[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select('*, seller:profiles!seller_id(full_name, slug), category:categories!category_id(name, slug)')
    .eq('status', 'published')
    .eq('is_active', true)
    .order('sales_count', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    discount_price: p.discount_price,
    thumbnail_url: p.thumbnail_url,
    seller_id: p.seller_id,
    seller_name: p.seller?.full_name ?? 'Toko',
    seller_slug: p.seller?.slug ?? '',
    category_name: p.category?.name ?? '',
    category_slug: p.category?.slug ?? '',
    rating_avg: p.rating_avg,
    reviews_count: p.reviews_count,
    sales_count: p.sales_count,
    is_featured: p.is_featured,
    created_at: p.created_at,
  }));
}

export async function getRecentProducts(limit = 8): Promise<ProductCard[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select('*, seller:profiles!seller_id(full_name, slug), category:categories!category_id(name, slug)')
    .eq('status', 'published')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    discount_price: p.discount_price,
    thumbnail_url: p.thumbnail_url,
    seller_id: p.seller_id,
    seller_name: p.seller?.full_name ?? 'Toko',
    seller_slug: p.seller?.slug ?? '',
    category_name: p.category?.name ?? '',
    category_slug: p.category?.slug ?? '',
    rating_avg: p.rating_avg,
    reviews_count: p.reviews_count,
    sales_count: p.sales_count,
    is_featured: p.is_featured,
    created_at: p.created_at,
  }));
}