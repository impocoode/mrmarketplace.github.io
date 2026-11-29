import { getCategories } from '@/app/actions/catalog';
import Link from 'next/link';

export default async function CategoriesPage() {
  const categories = await getCategories();
  const topCategories = categories.filter((c) => !c.parent_id);

  return (
    <main className="shell">
      <section className="page-header">
        <h1>Kategori Produk</h1>
        <p>Jelajahi ribuan produk digital terorganisir dalam kategori.</p>
      </section>

      <section className="section">
        <div className="categories-grid">
          {topCategories.map((category) => (
            <Link key={category.id} href={`/kategori/${category.slug}`} className="category-card-large">
              {category.image_url ? (
                <img src={category.image_url} alt="" className="category-image" />
              ) : (
                <div className="category-image placeholder" aria-hidden="true" />
              )}
              <div className="category-overlay">
                <h3>{category.name}</h3>
                <p>Lihat produk</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Semua Kategori</h2>
        <div className="category-list">
          {categories.map((category) => (
            <Link key={category.id} href={`/kategori/${category.slug}`} className="category-list-item">
              <span className="category-name">{category.name}</span>
              {category.parent_id && <span className="parent-label">Subkategori</span>}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}