import { notFound } from 'next/navigation';
import { getProducts } from '@/app/actions/catalog';
import { ProductGrid } from '@/components/product-grid';
import { formatRupiah } from '@/lib/format';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  return { title: `Toko ${slug}` };
}

export default async function SellerStorePage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { page = '1' } = await searchParams;
  const pageNum = parseInt(page, 10);
  const limit = 12;

  // In a real implementation, this would query the seller profile from database
  // For now, we'll show a placeholder with products filtered by seller_slug
  const { products, total } = await getProducts({
    // This would need a seller filter in the actual query
    page: pageNum,
    limit,
  });

  const sellerProducts = products.filter((p) => p.seller_slug === slug);
  const totalPages = Math.ceil(sellerProducts.length / limit);

  if (sellerProducts.length === 0 && pageNum === 1) {
    // Still render the page with empty state
  }

  return (
    <main className="shell">
      <section className="page-header store-header">
        <div className="store-info">
          <div className="store-avatar">{slug.charAt(0).toUpperCase()}</div>
          <div>
            <h1>{slug}</h1>
            <p className="store-tagline">Penjual terpercaya di MrMarket</p>
            <div className="store-stats">
              <span>{sellerProducts.length} Produk</span>
              <span>{sellerProducts.reduce((sum, p) => sum + p.sales_count, 0)} Terjual</span>
            </div>
          </div>
        </div>
        <div className="store-actions">
          <button className="button button-primary">Ikuti Toko</button>
          <button className="button button-secondary">Hubungi</button>
        </div>
      </section>

      <section className="section store-products">
        <div className="section-head">
          <h2 className="section-title">Produk dari Toko Ini</h2>
        </div>
        {sellerProducts.length > 0 ? (
          <>
            <ProductGrid products={sellerProducts} />
            {totalPages > 1 && (
              <nav className="pagination" aria-label="Halaman">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <a
                    key={p}
                    href={`/penjual/${slug}?page=${p}`}
                    className={p === pageNum ? 'active' : ''}
                    aria-current={p === pageNum ? 'page' : undefined}
                  >
                    {p}
                  </a>
                ))}
              </nav>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🏪</div>
            <h2>Belum ada produk</h2>
            <p>Penjual ini belum menambahkan produk apapun.</p>
          </div>
        )}
      </section>
    </main>
  );
}