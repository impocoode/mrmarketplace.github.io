import { notFound } from 'next/navigation';
import { getCategoryBySlug, getProducts, getCategories } from '@/app/actions/catalog';
import { ProductGrid } from '@/components/product-grid';
import { SearchFilters } from '@/components/search-filters';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    subcategory?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: 'Kategori tidak ditemukan' };
  return { title: category.name };
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const paramsObj = await searchParams;
  const page = parseInt(paramsObj.page ?? '1', 10);
  const limit = 20;

  const [category, categories, { products, total }] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
    getProducts({
      category: slug,
      subcategory: paramsObj.subcategory,
      minPrice: paramsObj.minPrice ? parseInt(paramsObj.minPrice, 10) : undefined,
      maxPrice: paramsObj.maxPrice ? parseInt(paramsObj.maxPrice, 10) : undefined,
      sort: paramsObj.sort as any,
      page,
      limit,
    }),
  ]);

  if (!category) notFound();

  const totalPages = Math.ceil(total / limit);
  const subcategories = categories.filter((c) => c.parent_id === category.id);

  return (
    <main className="shell">
      <section className="page-header category-header">
        <div>
          {category.image_url ? (
            <img src={category.image_url} alt="" className="category-banner" />
          ) : (
            <div className="category-banner placeholder" aria-hidden="true" />
          )}
          <div className="category-info">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li><a href="/">Beranda</a></li>
                <li><a href="/jelajahi">Jelajahi</a></li>
                <li aria-current="page">{category.name}</li>
              </ol>
            </nav>
            <h1>{category.name}</h1>
            {category.description && <p>{category.description}</p>}
          </div>
        </div>
      </section>

      <div className="explore-layout">
        <aside className="filters-sidebar">
          <SearchFilters
            initialParams={{
              category: slug,
              subcategory: paramsObj.subcategory,
              minPrice: paramsObj.minPrice,
              maxPrice: paramsObj.maxPrice,
              sort: paramsObj.sort,
            }}
          />
          {subcategories.length > 0 && (
            <div className="subcategories-filter">
              <h3>Subkategori</h3>
              <ul>
                <li>
                  <a href={`/kategori/${slug}`} className={!paramsObj.subcategory ? 'active' : ''}>
                    Semua
                  </a>
                </li>
                {subcategories.map((sub) => (
                  <li key={sub.id}>
                    <a
                      href={`/kategori/${slug}?subcategory=${sub.slug}`}
                      className={paramsObj.subcategory === sub.slug ? 'active' : ''}
                    >
                      {sub.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <section className="results-section">
          <div className="results-header">
            <p className="results-count">Menampilkan {products.length} dari {total} produk</p>
          </div>
          {products.length > 0 ? (
            <>
              <ProductGrid products={products} />
              {totalPages > 1 && (
                <nav className="pagination" aria-label="Halaman">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <a
                      key={p}
                      href={`/kategori/${slug}?${new URLSearchParams({ ...paramsObj, page: String(p) }).toString()}`}
                      className={p === page ? 'active' : ''}
                      aria-current={p === page ? 'page' : undefined}
                    >
                      {p}
                    </a>
                  ))}
                </nav>
              )}
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <h2>Belum ada produk di kategori ini</h2>
              <p>Produk akan muncul di sini setelah penjual menambahkannya.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}