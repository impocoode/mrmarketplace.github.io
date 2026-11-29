import { getProducts } from '@/app/actions/catalog';
import { ProductGrid } from '@/components/product-grid';
import { SearchFilters } from '@/components/search-filters';
import { Search } from 'lucide-react';

interface PageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const q = params.q ?? '';
  const page = parseInt(params.page ?? '1', 10);
  const limit = 20;

  const { products, total } = await getProducts({
    q,
    category: params.category,
    sort: params.sort as any,
    page,
    limit,
  });

  const totalPages = Math.ceil(total / limit);

  return (
    <main className="shell">
      <section className="page-header">
        <h1>Hasil Pencarian</h1>
        {q && <p>Menampilkan hasil untuk <strong>"{q}"</strong></p>}
      </section>

      <div className="explore-layout">
        <aside className="filters-sidebar">
          <SearchFilters initialParams={params} />
        </aside>

        <section className="results-section">
          <div className="results-header">
            <p className="results-count">{total} produk ditemukan</p>
          </div>
          {products.length > 0 ? (
            <>
              <ProductGrid products={products} />
              {totalPages > 1 && (
                <nav className="pagination" aria-label="Halaman">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <a
                      key={p}
                      href={`/cari?${new URLSearchParams({ ...params, page: String(p) }).toString()}`}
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
              <h2>Tidak ada hasil</h2>
              <p>Coba kata kunci lain atau periksa ejaan Anda.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}