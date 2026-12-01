import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Search,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import ProductCard from '../components/common/ProductCard';

const PRICE_BUCKETS = [
  { id: 'under-10000', label: 'Under ₹10,000', test: (p) => p < 10000 },
  { id: '10000-25000', label: '₹10,000 – ₹25,000', test: (p) => p >= 10000 && p <= 25000 },
  { id: '25000-50000', label: '₹25,000 – ₹50,000', test: (p) => p > 25000 && p <= 50000 },
  { id: '50000-100000', label: '₹50,000 – ₹1,00,000', test: (p) => p > 50000 && p <= 100000 },
  { id: 'above-100000', label: 'Above ₹1,00,000', test: (p) => p > 100000 },
];

const FILTER_GROUPS = [
  { key: 'metal', label: 'Metal', options: ['Yellow Gold', 'Rose Gold', 'White Gold'] },
  { key: 'purity', label: 'Purity', options: ['14KT', '18KT', '22KT', '24KT'] },
  {
    key: 'productType',
    label: 'Product Type',
    options: ['Earrings', 'Rings', 'Necklaces', 'Bangles', 'Bracelets', 'Pendants', 'Mangalsutra', 'Chains', 'Coins'],
  },
  { key: 'gender', label: 'Gender', options: ['Women', 'Men', 'Kids'] },
  { key: 'occasion', label: 'Occasion', options: ['Wedding', 'Festive', 'Daily Wear', 'Office Wear', 'Party', 'Gifting'] },
  {
    key: 'collection',
    label: 'Collection',
    options: ['Aarohi Bridal', 'Noor Diamond', 'Veda Temple', 'Aanya Daily', 'Swarna Heritage', 'Tara Solitaire'],
  },
  { key: 'diamondClarity', label: 'Diamond Clarity', options: ['VVS1-EF', 'VS-GH', 'SI-IJ'] },
  { key: 'stoneType', label: 'Stone Type', options: ['Diamond', 'Kundan Polki', 'Emerald', 'Ruby', 'Pearl', 'Plain Gold'] },
  { key: 'design', label: 'Design', options: ['Traditional', 'Contemporary', 'Minimalist', 'Floral', 'Temple'] },
  { key: 'availability', label: 'Availability', options: ['In Stock', 'Express Dispatch', 'Made to Order'] },
];

const SORT_OPTIONS = [
  { value: 'best-matches', label: 'Best Matches' },
  { value: 'best-sellers', label: 'Best Sellers' },
  { value: 'new-arrivals', label: 'New Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const CATEGORY_MAP = {
  earrings: 'Earrings',
  rings: 'Rings',
  pendants: 'Pendants',
  mangalsutra: 'Mangalsutra',
  necklaces: 'Necklaces',
  bangles: 'Bangles',
  bracelets: 'Bracelets',
  chains: 'Chains',
  coins: 'Coins',
};

function FilterAccordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#EFE6D8] py-3.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2420]"
      >
        <span>{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-[#832729]" /> : <ChevronDown className="w-4 h-4 text-[#6E635D]" />}
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

export default function ProductListingPage() {
  const { category, collection } = useParams();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const isSearchPage = location.pathname.startsWith('/search');

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchParams.get('q') || '');

  const [filters, setFilters] = useState({
    price: [],
    metal: [],
    purity: [],
    productType: [],
    gender: [],
    occasion: [],
    collection: [],
    diamondClarity: [],
    stoneType: [],
    design: [],
    availability: [],
  });
  const [sortBy, setSortBy] = useState('best-matches');

  // Sync URL params / route params into filters cleanly
  useEffect(() => {
    const next = {
      price: [],
      metal: [],
      purity: [],
      productType: [],
      gender: [],
      occasion: [],
      collection: [],
      diamondClarity: [],
      stoneType: [],
      design: [],
      availability: [],
    };

    if (category && CATEGORY_MAP[category]) {
      next.productType = [CATEGORY_MAP[category]];
    }
    if (category === 'diamond') {
      next.stoneType = ['Diamond'];
    }
    if (category === 'gold') {
      next.purity = ['22KT', '24KT'];
    }
    if (collection) {
      const colObj = COLLECTIONS.find((c) => c.slug === collection);
      if (colObj) next.collection = [colObj.name];
    }

    const qPrice = searchParams.get('price');
    const qMetal = searchParams.get('metal');
    const qPurity = searchParams.get('purity');
    const qGender = searchParams.get('gender');
    const qOccasion = searchParams.get('occasion');
    const qCollection = searchParams.get('collection');
    const qClarity = searchParams.get('clarity');
    const qStone = searchParams.get('stone');
    const qDesign = searchParams.get('design');
    const qSort = searchParams.get('sort');
    const qTerm = searchParams.get('q');

    if (qPrice) next.price = [qPrice];
    if (qMetal) next.metal = [qMetal];
    if (qPurity) next.purity = [qPurity];
    if (qGender) next.gender = [qGender];
    if (qOccasion) next.occasion = [qOccasion];
    if (qCollection) next.collection = [qCollection];
    if (qClarity) next.diamondClarity = [qClarity];
    if (qStone) next.stoneType = [qStone];
    if (qDesign) next.design = [qDesign];
    if (qSort) setSortBy(qSort);
    else setSortBy('best-matches');

    setLocalSearch(qTerm || '');
    setFilters(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [category, collection, searchParams]);

  const toggleFilterValue = (groupKey, value) => {
    setFilters((prev) => {
      const current = prev[groupKey] || [];
      const exists = current.includes(value);
      return {
        ...prev,
        [groupKey]: exists ? current.filter((v) => v !== value) : [...current, value],
      };
    });
  };

  const resetAllFilters = () => {
    setFilters({
      price: [],
      metal: [],
      purity: [],
      productType: [],
      gender: [],
      occasion: [],
      collection: [],
      diamondClarity: [],
      stoneType: [],
      design: [],
      availability: [],
    });
    setLocalSearch('');
    setSortBy('best-matches');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const activeCollectionObj = collection ? COLLECTIONS.find((c) => c.slug === collection) : null;

  const filteredProducts = useMemo(() => {
    const q = localSearch.trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.productType} ${p.collection} ${p.metal} ${p.purity} ${p.stoneType} ${p.occasion} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (filters.price.length > 0) {
        const matchPrice = filters.price.some((bucketId) => {
          const b = PRICE_BUCKETS.find((pb) => pb.id === bucketId);
          return b ? b.test(p.price) : true;
        });
        if (!matchPrice) return false;
      }

      for (const group of FILTER_GROUPS) {
        const selected = filters[group.key];
        if (selected && selected.length > 0) {
          if (!selected.includes(p[group.key])) return false;
        }
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'new-arrivals') {
      list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    } else if (sortBy === 'best-sellers') {
      list = [...list].sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller) || b.reviewCount - a.reviewCount);
    } else {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [filters, sortBy, localSearch]);

  const activeFilterChips = [];
  filters.price.forEach((pid) => {
    const pb = PRICE_BUCKETS.find((b) => b.id === pid);
    if (pb) activeFilterChips.push({ key: 'price', value: pid, label: pb.label });
  });
  FILTER_GROUPS.forEach((g) => {
    (filters[g.key] || []).forEach((val) => {
      activeFilterChips.push({ key: g.key, value: val, label: val });
    });
  });

  const pageHeading = activeCollectionObj
    ? activeCollectionObj.name
    : isSearchPage
      ? localSearch
        ? `Search Results for "${localSearch}"`
        : 'Search Fine Jewellery'
      : category === 'gold'
        ? '22KT & 24KT Gold Jewellery'
        : category === 'diamond'
          ? 'IGI Certified Diamond Jewellery'
          : category && CATEGORY_MAP[category]
            ? CATEGORY_MAP[category]
            : 'All Fine Jewellery';

  const filterSidebarContent = (
    <div className="space-y-1">
      <div className="flex items-center justify-between pb-3 border-b border-[#E9DFD1]">
        <span className="font-serif text-xl font-semibold text-[#2B2420]">Filters</span>
        {activeFilterChips.length > 0 && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs font-semibold text-[#832729] hover:underline inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Reset All
          </button>
        )}
      </div>

      {/* Price Filter */}
      <FilterAccordion title="Price" defaultOpen>
        {PRICE_BUCKETS.map((pb) => {
          const checked = filters.price.includes(pb.id);
          return (
            <label key={pb.id} className="flex items-center gap-2.5 text-sm text-[#4A3F39] cursor-pointer hover:text-[#832729]">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleFilterValue('price', pb.id)}
                className="w-4 h-4 accent-[#832729] rounded"
              />
              <span>{pb.label}</span>
            </label>
          );
        })}
      </FilterAccordion>

      {/* Remaining Filter Groups */}
      {FILTER_GROUPS.map((group, idx) => (
        <FilterAccordion key={group.key} title={group.label} defaultOpen={idx < 3}>
          {group.options.map((opt) => {
            const checked = (filters[group.key] || []).includes(opt);
            return (
              <label
                key={opt}
                className="flex items-center gap-2.5 text-sm text-[#4A3F39] cursor-pointer hover:text-[#832729]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleFilterValue(group.key, opt)}
                  className="w-4 h-4 accent-[#832729] rounded"
                />
                <span>{opt}</span>
              </label>
            );
          })}
        </FilterAccordion>
      ))}
    </div>
  );

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Collection Hero Strip when viewing a collection */}
      {activeCollectionObj && (
        <div className="bg-[#231917] text-white border-b border-[#3B2C28]">
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#D4AF63] font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> {activeCollectionObj.accent}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold">{activeCollectionObj.name}</h1>
              <p className="text-sm text-[#D6C9BC] max-w-xl leading-relaxed">{activeCollectionObj.description}</p>
            </div>
            <div className="md:col-span-5">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-white/15">
                <img
                  src={activeCollectionObj.image}
                  alt={activeCollectionObj.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#7B6E66] mb-4">
          <Link to="/" className="hover:text-[#832729]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-[#832729]">Jewellery</Link>
          {(category || collection || isSearchPage) && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#2B2420] font-medium">{pageHeading}</span>
            </>
          )}
        </nav>

        {/* Heading + Inline Search + Sort Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E9DFD1]">
          <div>
            {!activeCollectionObj && (
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2B2420]">
                {pageHeading}
              </h1>
            )}
            <p className="text-sm text-[#6E635D] mt-1">
              Showing <span className="font-semibold text-[#2B2420]">{filteredProducts.length}</span> of{' '}
              {PRODUCTS.length} certified creations
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Quick keyword filter on listing/search */}
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-[#832729] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Refine by keyword..."
                className="h-10 pl-10 pr-4 w-full sm:w-56 rounded-full bg-white border border-[#DFD3C3] text-xs sm:text-sm focus:outline-none focus:border-[#832729]"
              />
            </div>

            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden h-10 px-4 rounded-full bg-white border border-[#DFD3C3] text-xs font-semibold text-[#2B2420] inline-flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#832729]" />
              Filters {activeFilterChips.length > 0 && `(${activeFilterChips.length})`}
            </button>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs font-medium text-[#6E635D] hidden sm:inline">
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 px-4 rounded-full bg-white border border-[#DFD3C3] text-xs sm:text-sm font-medium text-[#2B2420] focus:outline-none focus:border-[#832729]"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {(activeFilterChips.length > 0 || localSearch) && (
          <div className="flex flex-wrap items-center gap-2 py-4">
            {localSearch && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E8D6] text-[#631B1D] text-xs font-medium">
                Keyword: &ldquo;{localSearch}&rdquo;
                <button type="button" onClick={() => setLocalSearch('')} aria-label="Clear keyword">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            {activeFilterChips.map((chip) => (
              <button
                key={`${chip.key}-${chip.value}`}
                type="button"
                onClick={() => toggleFilterValue(chip.key, chip.value)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D7C3A8] text-xs font-medium text-[#2B2420] hover:border-[#832729]"
              >
                {chip.label}
                <X className="w-3.5 h-3.5 text-[#832729]" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-semibold text-[#832729] hover:underline ml-1"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Main Content Grid: Sidebar + Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-white rounded-3xl border border-[#E9DFD1] p-5 max-h-[calc(100vh-8rem)] overflow-y-auto">
              {filterSidebarContent}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-[#E9DFD1] p-12 text-center max-w-xl mx-auto my-8">
                <div className="w-16 h-16 rounded-full bg-[#FAF6F0] text-[#832729] flex items-center justify-center mx-auto mb-4">
                  <Search className="w-7 h-7" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">
                  No Matching Jewellery Found
                </h2>
                <p className="text-sm text-[#6E635D] mt-2 leading-relaxed">
                  We couldn&apos;t find any designs matching your exact combination of filters or search keywords. Try clearing one or more filters.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-6 py-2.5 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#631B1D]"
                  >
                    Reset All Filters
                  </button>
                  <Link
                    to="/shop"
                    className="px-6 py-2.5 rounded-full border border-[#D7C3A8] text-xs font-semibold uppercase tracking-wider text-[#2B2420] hover:border-[#832729]"
                  >
                    Browse All Jewellery
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-[86%] max-w-sm bg-white z-50 flex flex-col shadow-2xl lg:hidden"
            >
              <div className="p-4 border-b border-[#E9DFD1] flex items-center justify-between">
                <span className="font-serif text-xl font-semibold text-[#2B2420]">Filter Jewellery</span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="p-2 text-[#2B2420]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{filterSidebarContent}</div>
              <div className="p-4 border-t border-[#E9DFD1] flex gap-3">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="flex-1 h-11 rounded-full border border-[#D7C3A8] text-xs font-semibold text-[#2B2420]"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 h-11 rounded-full bg-[#832729] text-white text-xs font-semibold"
                >
                  Show {filteredProducts.length} Items
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
