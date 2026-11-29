'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface SearchFiltersProps {
  initialParams: {
    q?: string;
    category?: string;
    subcategory?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  };
}

export function SearchFilters({ initialParams }: SearchFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [localParams, setLocalParams] = useState(initialParams);

  useEffect(() => {
    setLocalParams(initialParams);
  }, [initialParams]);

  const updateParam = (key: string, value: string | undefined) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete('page');
    router.push(`/jelajahi?${params.toString()}`);
  };

  const clearAll = () => {
    router.push('/jelajahi');
  };

  const hasFilters = Object.values(localParams).some((v) => v && v !== 'newest');

  return (
    <aside className="filters-panel" aria-label="Filter pencarian">
      <div className="filters-header">
        <h2>Filter</h2>
        {hasFilters && (
          <button type="button" className="clear-filters" onClick={clearAll}>
            <X className="icon" /> Hapus semua
          </button>
        )}
      </div>

      <div className="filter-group">
        <label htmlFor="search-q">Kata kunci</label>
        <input
          id="search-q"
          type="search"
          value={localParams.q ?? ''}
          onChange={(e) => updateParam('q', e.target.value || undefined)}
          placeholder="Cari produk..."
        />
      </div>

      <div className="filter-group">
        <label>Kategori</label>
        <select
          value={localParams.category ?? ''}
          onChange={(e) => updateParam('category', e.target.value || undefined)}
        >
          <option value="">Semua kategori</option>
          <option value="templates">Template Website</option>
          <option value="ui-kits">UI Kits & Desain</option>
          <option value="assets">Digital Assets</option>
          <option value="ebooks">E-book & Dokumen</option>
          <option value="software">Software & Lisensi</option>
          <option value="creative">File Kreatif</option>
          <option value="services">Layanan Digital</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Harga</label>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={localParams.minPrice ?? ''}
            onChange={(e) => updateParam('minPrice', e.target.value || undefined)}
            min="0"
            step="1000"
          />
          <span>–</span>
          <input
            type="number"
            placeholder="Max"
            value={localParams.maxPrice ?? ''}
            onChange={(e) => updateParam('maxPrice', e.target.value || undefined)}
            min="0"
            step="1000"
          />
        </div>
      </div>

      <div className="filter-group">
        <label>Urutkan</label>
        <select
          value={localParams.sort ?? 'newest'}
          onChange={(e) => updateParam('sort', e.target.value || undefined)}
        >
          <option value="newest">Terbaru</option>
          <option value="popular">Terpopuler</option>
          <option value="price_asc">Harga: Termurah</option>
          <option value="price_desc">Harga: Termahal</option>
          <option value="rating">Rating Tertinggi</option>
        </select>
      </div>
    </aside>
  );
}

