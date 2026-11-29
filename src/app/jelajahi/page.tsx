import { getProducts } from '@/app/actions/catalog';
import { ProductGrid } from '@/components/product-grid';
import { SearchFilters } from '@/components/search-filters';
import { Search } from 'lucide-react';
import { notFound } from 'next/navigation';

interface PageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    subcategory?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function ExplorePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parseInt(params.page ?? '1', 10);
  const limit = 20;

  try {
    const { products, total } = await getProducts({
      q: params.q,
      category: params.category,
      subcategory: params.subcategory,
      minPrice: params.minPrice ? parseInt(params.minPrice, 10) : undefined,
      maxPrice: params.maxPrice ? parseInt(params.maxPrice, 10) : undefined,
      sort: params.sort as any,
      page,
      limit,
    });

    const totalPages = Math.ceil(total / limit);

    return (
      <main className="shell">
        <section className="page-header">
          <h1>Jelajahi Produk</h1>
          <p>Temukan aset digital yang Anda butuhkan dari ribuan kreator.</p>
        </section>
        <div className="explore-layout">
          <aside className="filters-sidebar">
            <SearchFilters
              initialParams={{
                q: params.q,
                category: params.category,
                subcategory: params.subcategory,
                minPrice: params.minPrice,
                maxPrice: params.maxPrice,
                sort: params.sort,
              }}
            />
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
                        href={`/jelajahi?${new URLSearchParams({ ...params, page: String(p) }).toString()}`}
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
                <div className="empty-icon"><Search aria-hidden="true" /></div>
                <h2>Tidak ada produk ditemukan</h2>
                <p>Coba ubah filter atau kata kunci pencarian Anda.</p>
                <a href="/jelajahi" className="button button-secondary">Reset filter</a>
              </div>
            )}
          </section>
        </div>
      </main>
    );
  } catch (error) {
    console.error('Explore page error:', error);
    return (
      <main className="shell">
        <section className="page-header">
          <h1>Jelajahi Produk</h1>
        </section>
        <div className="error-state">
          <h2>Gagal memuat produk</h2>
          <p>Pastikan Supabase telah dikonfigurasi dengan benar.</p>
          <pre>{error instanceof Error ? error.message : String(error)}</pre>
        </div>
      </main>
    );
  }
}