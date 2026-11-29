import { notFound } from 'next/navigation';
import { getProductBySlug, getRecentProducts } from '@/app/actions/catalog';
import { ProductDetail } from '@/components/product-detail';
import { ProductGrid } from '@/components/product-grid';
import { formatRupiah } from '@/lib/format';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Produk tidak ditemukan' };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: product.thumbnail_url ? [product.thumbnail_url] : [],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const [product, recentProducts] = await Promise.all([
    getProductBySlug(slug),
    getRecentProducts(4),
  ]);

  if (!product) notFound();

  return (
    <main className="shell">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Beranda</a></li>
          <li><a href="/jelajahi">Jelajahi</a></li>
          <li><a href={`/kategori/${product.category_slug}`}>{product.category_name}</a></li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <ProductDetail product={product} />

      {recentProducts.length > 0 && (
        <section className="section related-products">
          <div className="section-head">
            <h2 className="section-title">Produk Terkait</h2>
          </div>
          <ProductGrid products={recentProducts} />
        </section>
      )}
    </main>
  );
}