
import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
  RotateCcw,
  Gem
} from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/products';

export default function Products() {
  const [params, setParams] = useSearchParams();

  const [filters, setFilters] = useState({
    category: params.get('category') || 'All pieces',
    quality: 'Any quality',
    min: '',
    max: '',
  });

  const [mobileFilters, setMobileFilters] = useState(false);

  const search = (params.get('search') || '').toLowerCase();

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: 'All pieces',
      quality: 'Any quality',
      min: '',
      max: '',
    });
    setParams({});
  };

  const list = useMemo(() => {
    let a = products.filter(
      (p) =>
        (filters.category === 'All pieces' ||
          p.category === filters.category) &&
        (filters.quality === 'Any quality' ||
          p.quality.toLowerCase().includes(filters.quality.toLowerCase())) &&
        p.price >= Number(filters.min || 0) &&
        p.price <= Number(filters.max || Infinity) &&
        (!search ||
          `${p.name} ${p.category}`.toLowerCase().includes(search)) &&
        (!params.get('featured') || p.featured)
    );

    if (params.get('sort') === 'price-low') {
      a.sort((x, y) => x.price - y.price);
    }

    if (params.get('sort') === 'price-high') {
      a.sort((x, y) => y.price - x.price);
    }

    if (params.get('sort') === 'newest') {
      a.sort((x, y) => y.createdAt.localeCompare(x.createdAt));
    }

    return a;
  }, [filters, params, search]);

  const FilterContent = () => (
    <div className="space-y-9">

      <div>
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-serif text-2xl text-[#3A152B]">
            Categories
          </h3>
          <Gem size={19} className="text-[#B59461]" />
        </div>

        <div className="space-y-1">
          <button
            onClick={() => updateFilter('category', 'All pieces')}
            className={`w-full flex justify-between items-center py-3 px-3 text-sm transition-all ${
              filters.category === 'All pieces'
                ? 'bg-[#4E1E3A] text-white'
                : 'text-[#6D5961] hover:bg-[#EAE0D6]'
            }`}
          >
            All Pieces
            <span className="text-xs">✦</span>
          </button>

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => updateFilter('category', category)}
              className={`w-full flex justify-between items-center py-3 px-3 text-sm transition-all ${
                filters.category === category
                  ? 'bg-[#4E1E3A] text-white'
                  : 'text-[#6D5961] hover:bg-[#EAE0D6]'
              }`}
            >
              {category}
              {filters.category === category && (
                <span className="text-[#D9BE91]">✦</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#D9BE91]/40 pt-7">
        <h3 className="font-serif text-2xl text-[#3A152B] mb-5">
          Material
        </h3>

        <div className="space-y-4">
          {['Any quality', 'Gold', 'Pearl', 'Crystal', 'Steel'].map(
            (quality) => (
              <label
                key={quality}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="quality"
                  checked={filters.quality === quality}
                  onChange={() => updateFilter('quality', quality)}
                  className="accent-[#4E1E3A] w-4 h-4"
                />
                <span
                  className={`text-sm transition-colors ${
                    filters.quality === quality
                      ? 'text-[#4E1E3A] font-semibold'
                      : 'text-[#806D73] group-hover:text-[#4E1E3A]'
                  }`}
                >
                  {quality}
                </span>
              </label>
            )
          )}
        </div>
      </div>

      <div className="border-t border-[#D9BE91]/40 pt-7">
        <h3 className="font-serif text-2xl text-[#3A152B] mb-5">
          Price Range
        </h3>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min $"
            value={filters.min}
            onChange={(e) => updateFilter('min', e.target.value)}
            className="w-full min-w-0 bg-white border border-[#E0D4C8] px-3 py-3 text-sm outline-none focus:border-[#B59461]"
          />

          <span className="text-[#B59461]">—</span>

          <input
            type="number"
            min="0"
            placeholder="Max $"
            value={filters.max}
            onChange={(e) => updateFilter('max', e.target.value)}
            className="w-full min-w-0 bg-white border border-[#E0D4C8] px-3 py-3 text-sm outline-none focus:border-[#B59461]"
          />
        </div>
      </div>

      <button
        onClick={clearFilters}
        className="flex items-center justify-center gap-2 w-full border border-[#B59461] text-[#4E1E3A] py-4 text-xs uppercase tracking-[0.17em] font-semibold hover:bg-[#4E1E3A] hover:text-white transition-all"
      >
        <RotateCcw size={15} />
        Reset Filters
      </button>
    </div>
  );

  return (
    <main className="bg-[#F5EFE8] min-h-screen text-[#3A152B]">

      {/* HERO */}
      <section className="relative bg-[#3A152B] overflow-hidden px-6 md:px-12 py-20 md:py-28">

        <div className="absolute -right-24 -top-36 w-[450px] h-[450px] rounded-full border border-[#D9BE91]/15" />
        <div className="absolute -right-12 -top-24 w-[320px] h-[320px] rounded-full border border-[#D9BE91]/20" />
        <div className="absolute right-20 bottom-0 w-40 h-40 rounded-full bg-[#B59461]/10 blur-3xl" />

        <div className="relative max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="w-10 h-px bg-[#B59461]" />
              <span className="text-[#D9BE91] text-xs uppercase tracking-[0.4em] font-semibold">
                The ELORIA Collection
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <div>
                <h1 className="font-serif text-6xl md:text-8xl lg:text-[105px] leading-[0.95] text-[#FFF9F2]">
                  Discover
                  <br />
                  <span className="italic text-[#D9BE91]">
                    your elegance.
                  </span>
                </h1>

                <p className="text-[#F5EFE8]/65 text-base md:text-lg mt-8 max-w-xl leading-8">
                  Explore jewelry designed to make every moment
                  feel a little more extraordinary.
                </p>
              </div>

              <div className="hidden lg:flex items-center gap-5 pb-3">
                <div className="w-14 h-14 rounded-full border border-[#B59461]/50 flex items-center justify-center">
                  <Sparkles className="text-[#D9BE91]" size={25} />
                </div>
                <div>
                  <p className="font-serif text-2xl text-[#FFF9F2]">
                    Timeless beauty
                  </p>
                  <p className="text-[#D9BE91]/70 text-xs tracking-[0.15em] mt-1 uppercase">
                    Curated for you
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* COLLECTION CONTENT */}
      <section className="max-w-[1500px] mx-auto px-5 md:px-10 py-12 md:py-16">

        {/* COLLECTION TOP BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-8 border-b border-[#D9BE91]/40 mb-10">

          <div>
            <span className="text-[#B59461] text-[10px] uppercase tracking-[0.3em] font-bold">
              Explore & Discover
            </span>
            <h2 className="font-serif text-3xl md:text-4xl mt-2">
              {filters.category === 'All pieces'
                ? 'All Jewelry'
                : filters.category}
            </h2>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">

            <span className="text-sm text-[#806D73]">
              <strong className="text-[#4E1E3A]">{list.length}</strong>
              {' '}pieces found
            </span>

            <button
              onClick={() => setMobileFilters(true)}
              className="lg:hidden flex items-center gap-2 border border-[#B59461]/60 px-4 py-3 text-xs uppercase tracking-wider font-semibold"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>

            <div className="relative">
              <select
                aria-label="Sort products"
                value={params.get('sort') || 'featured'}
                onChange={(e) => {
                  const next = new URLSearchParams(params);
                  next.set('sort', e.target.value);
                  setParams(next);
                }}
                className="appearance-none bg-white border border-[#E0D4C8] pl-4 pr-10 py-3 text-xs text-[#4E1E3A] outline-none focus:border-[#B59461] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#B59461]"
              />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[250px_minmax(0,1fr)] gap-10">

          {/* DESKTOP FILTERS */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 bg-[#F0E8DF] border border-[#E2D6CA] p-6">
              <div className="flex items-center justify-between mb-8 pb-5 border-b border-[#D9BE91]/50">
                <h3 className="font-serif text-2xl flex items-center gap-3">
                  <SlidersHorizontal size={19} className="text-[#B59461]" />
                  Refine
                </h3>
                <span className="text-[10px] tracking-widest text-[#B59461]">
                  FILTERS
                </span>
              </div>

              <FilterContent />
            </div>
          </aside>

          {/* PRODUCTS */}
          <div className="min-w-0">
            {search && (
              <div className="mb-7 flex items-center justify-between bg-white border border-[#EAE0D6] p-4">
                <p className="text-sm text-[#806D73]">
                  Search results for{' '}
                  <strong className="text-[#4E1E3A]">
                    “{params.get('search')}”
                  </strong>
                </p>
                <button
                  onClick={() => {
                    const next = new URLSearchParams(params);
                    next.delete('search');
                    setParams(next);
                  }}
                  className="text-[#B59461] hover:text-[#4E1E3A]"
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              </div>
            )}

            {list.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-2 xl:grid-cols-3 gap-x-4 md:gap-x-7 gap-y-10 md:gap-y-14"
              >
                {list.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="bg-white border border-[#EAE0D6] py-24 px-6 text-center">
                <div className="w-20 h-20 rounded-full bg-[#F5EFE8] flex items-center justify-center mx-auto mb-7">
                  <Gem size={32} strokeWidth={1.2} className="text-[#B59461]" />
                </div>

                <span className="text-[#B59461] uppercase tracking-[0.3em] text-[10px] font-bold">
                  A little pause
                </span>

                <h3 className="font-serif text-4xl mt-4">
                  No pieces found.
                </h3>

                <p className="text-[#806D73] text-sm leading-7 max-w-sm mx-auto mt-4">
                  Try a different category or adjust your price range
                  to discover something beautiful.
                </p>

                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-3 mt-8 bg-[#4E1E3A] text-white px-8 py-4 text-xs uppercase tracking-[0.17em] font-semibold hover:bg-[#B59461] transition-all"
                >
                  Clear all filters
                  <ArrowUpRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MOBILE FILTER DRAWER */}
      {mobileFilters && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <button
            aria-label="Close filters"
            onClick={() => setMobileFilters(false)}
            className="absolute inset-0 bg-[#24101D]/65"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3 }}
            className="absolute right-0 top-0 h-full w-[88%] max-w-[390px] overflow-y-auto bg-[#F5EFE8] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D9BE91]/50 pb-6 mb-8">
              <h3 className="font-serif text-3xl">Filters</h3>
              <button
                onClick={() => setMobileFilters(false)}
                aria-label="Close filters"
                className="w-10 h-10 flex items-center justify-center border border-[#D9BE91]/60"
              >
                <X size={19} />
              </button>
            </div>

            <FilterContent />

            <button
              onClick={() => setMobileFilters(false)}
              className="w-full mt-8 bg-[#4E1E3A] text-white py-4 text-xs uppercase tracking-[0.2em] font-semibold"
            >
              Show {list.length} Pieces
            </button>
          </motion.div>
        </div>
      )}

      {/* BOTTOM BRAND STRIP */}
      <section className="bg-[#EAE0D6] py-12 px-6 mt-10">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-5">
          <div className="flex items-center gap-3">
            <Gem size={22} className="text-[#B59461]" />
            <span className="font-serif text-2xl tracking-[0.15em] text-[#4E1E3A]">
              ELORIA
            </span>
          </div>

          <p className="text-[#806D73] text-xs uppercase tracking-[0.2em]">
            Pieces to treasure. Moments to remember.
          </p>

          <Link
            to="/about"
            className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#4E1E3A] hover:text-[#B59461] transition-colors"
          >
            Our Story
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

    </main>
  );
}
