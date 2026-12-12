import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../../components/ProductCard';
import { Reveal } from '../../components/Reveal';
import {
  categoryLabels,
  products,
  type ProductCategory,
} from '../../data/products';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price · low to high' },
  { value: 'price-desc', label: 'Price · high to low' },
  { value: 'rating', label: 'Best rated' },
];

const categoryFilters: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'beans', label: categoryLabels.beans },
  { value: 'pantry', label: categoryLabels.pantry },
  { value: 'collections', label: categoryLabels.collections },
];

export function Shop() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [sort, setSort] = useState<SortKey>('featured');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.grade.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
    const sorted = [...filtered];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return sorted;
  }, [query, category, sort]);

  const hasFilters = query !== '' || category !== 'all' || sort !== 'featured';

  return (
    <div className="bg-cream">
      {/* ─── Page header ─────────────────────────────────── */}
      <section className="border-b hairline pb-14 pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="eyebrow animate-fade-up text-gold">The Collection</p>
          <h1 className="animate-fade-up animation-delay-150 mt-5 max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight text-cocoa lg:text-7xl">
            Shop the <span className="italic text-truffle">harvest</span>
          </h1>
          <p className="animate-fade-up animation-delay-300 mt-6 max-w-xl text-base leading-relaxed text-cocoa/60">
            Six essentials, one standard: the finest Bourbon vanilla of the SAVA region, graded by
            hand and shipped at its aromatic peak.
          </p>
        </div>
      </section>

      {/* ─── Toolbar ─────────────────────────────────────── */}
      <section className="sticky top-20 z-30 border-b hairline bg-cream/90 py-4 backdrop-blur-xl lg:top-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cocoa/40"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search vanilla…"
                  aria-label="Search products"
                  className="h-11 w-full min-w-0 rounded-full border hairline bg-ivory pl-10 pr-10 text-sm text-cocoa outline-none transition-all duration-300 placeholder:text-cocoa/40 focus:border-gold sm:w-64"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-cocoa/40 transition-colors hover:text-cocoa"
                    aria-label="Clear search"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <div
                className="flex flex-wrap gap-1 rounded-full border hairline bg-ivory p-1"
                role="group"
                aria-label="Filter by category"
              >
                {categoryFilters.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setCategory(c.value)}
                    className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-300 ${
                      category === c.value
                        ? 'bg-cocoa text-ivory'
                        : 'text-cocoa/60 hover:text-cocoa'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <SlidersHorizontal size={15} className="text-cocoa/40" />
              <label className="text-[13px] text-cocoa/50" htmlFor="shop-sort">
                Sort
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-11 cursor-pointer rounded-full border hairline bg-ivory px-4 pr-8 text-[13px] text-cocoa outline-none transition-colors duration-300 focus:border-gold"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Grid ────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-cocoa/40" aria-live="polite">
          {visible.length} product{visible.length === 1 ? '' : 's'}
        </p>

        {visible.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl text-cocoa">Nothing in the vault matches.</p>
            <p className="mt-3 text-sm text-cocoa/55">
              Try a different search, or browse the full collection.
            </p>
            <button
              onClick={() => {
                setQuery('');
                setCategory('all');
                setSort('featured');
              }}
              className="mt-8 inline-flex h-12 items-center rounded-full bg-cocoa px-8 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-truffle"
            >
              {hasFilters ? 'Reset filters' : 'View collection'}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 3) * 0.1}>
                <ProductCard product={product} priority={i < 3} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
