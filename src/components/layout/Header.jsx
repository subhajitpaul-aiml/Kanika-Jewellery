import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Clock,
  TrendingUp,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_CATEGORIES, PRODUCTS, SHOP_CATEGORIES } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';

const ANNOUNCEMENTS = [
  'Festive Celebration: Flat 15% Off Making Charges on 22KT Gold | Code: FESTIVE10',
  'Complimentary 100% Insured Pan-India Express Delivery on Every Order',
  'Flat ₹500 Off on Your First Fine Jewellery Order | Use Code: KANIKA500',
  '100% Value on Old Gold Exchange via German XRF Karatmeter Testing',
];

const POPULAR_SEARCHES = [
  'Kundan Polki Choker',
  'Solitaire Ring',
  'Diamond Mangalsutra',
  '22KT Temple Jhumkas',
  'Rose Gold Bracelet',
  'Gold Coin 5g',
];

export default function Header() {
  const navigate = useNavigate();
  const {
    cartCount,
    wishlist,
    user,
    recentSearches,
    addSearchTerm,
    clearSearchHistory,
  } = useStore();

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [activeMega, setActiveMega] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const searchContainerRef = useRef(null);
  const megaTimeoutRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMegaEnter = (id) => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    setActiveMega(id);
  };

  const handleMegaLeave = () => {
    megaTimeoutRef.current = setTimeout(() => {
      setActiveMega(null);
    }, 120);
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const liveMatches = trimmedQuery
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.productType.toLowerCase().includes(trimmedQuery) ||
          p.collection.toLowerCase().includes(trimmedQuery) ||
          p.metal.toLowerCase().includes(trimmedQuery) ||
          p.stoneType.toLowerCase().includes(trimmedQuery)
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e, customTerm = null) => {
    if (e) e.preventDefault();
    const term = (customTerm ?? searchQuery).trim();
    if (!term) {
      navigate('/search');
      setSearchOpen(false);
      return;
    }
    addSearchTerm(term);
    setSearchOpen(false);
    setMobileMenuOpen(false);
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const activeCategoryObj = NAV_CATEGORIES.find((c) => c.id === activeMega);

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Top Announcement Bar */}
      <div className="bg-[#832729] text-[#FDFBF7] text-[11px] sm:text-xs tracking-wide py-2 px-4">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="hidden lg:flex items-center gap-4 text-white/85">
            <Link to="/stores" className="hover:text-[#F3E8D6] transition-colors flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Boutiques</span>
            </Link>
            <span className="opacity-30">|</span>
            <Link to="/appointments" className="hover:text-[#F3E8D6] transition-colors flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              <span>Book Video Styling</span>
            </Link>
          </div>

          <div className="flex-1 text-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={announcementIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="font-medium truncate"
              >
                {ANNOUNCEMENTS[announcementIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-white/85">
            <Link to="/track-order" className="hover:text-[#F3E8D6] transition-colors">
              Track Order
            </Link>
            <span className="opacity-30">|</span>
            <Link to="/gold-exchange" className="hover:text-[#F3E8D6] transition-colors">
              Gold Exchange
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div
        className={`border-b border-[#E9DFD1] bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-3 lg:gap-6">
          {/* Left: Mobile Menu + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-[#2B2420] hover:text-[#832729] transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-[#832729] flex items-center justify-center text-[#F3E8D6] shadow-sm group-hover:bg-[#631B1D] transition-colors">
                <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M16 4L24 12L16 28L8 12L16 4Z" />
                  <path d="M8 12H24" />
                  <circle cx="16" cy="14" r="2" fill="currentColor" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl lg:text-[28px] font-semibold tracking-[0.14em] text-[#832729]">
                  KANIKA
                </span>
                <span className="text-[9px] lg:text-[10px] tracking-[0.28em] uppercase text-[#B68938] font-medium mt-0.5">
                  Fine Jewellery
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Search Bar */}
          <div ref={searchContainerRef} className="hidden md:block flex-1 max-w-xl relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-[#832729] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search for Gold Jewellery, Diamond Rings, Kundan Chokers..."
                aria-label="Search jewellery"
                className="w-full h-11 pl-11 pr-20 rounded-full bg-[#FAF6F0] border border-[#E6DAC8] text-sm text-[#2B2420] placeholder:text-[#8E8178] focus:outline-none focus:border-[#832729] focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-12 top-1/2 -translate-y-1/2 p-1 text-[#8E8178] hover:text-[#2B2420]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-[#832729] text-white text-xs font-medium hover:bg-[#631B1D] transition-colors"
              >
                Search
              </button>
            </form>

            {/* Live Search Suggestions Dropdown */}
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#E9DFD1] rounded-2xl shadow-2xl overflow-hidden z-50"
                >
                  {trimmedQuery ? (
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#6E635D]">
                          Matching Jewels ({liveMatches.length})
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handleSearchSubmit(e)}
                          className="text-xs font-medium text-[#832729] hover:underline flex items-center gap-1"
                        >
                          View All Results <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                      {liveMatches.length > 0 ? (
                        <div className="divide-y divide-[#F3ECE2]">
                          {liveMatches.map((item) => (
                            <Link
                              key={item.id}
                              to={`/product/${item.slug}`}
                              onClick={() => {
                                addSearchTerm(searchQuery);
                                setSearchOpen(false);
                              }}
                              className="flex items-center gap-3 py-2.5 px-2 rounded-xl hover:bg-[#FAF6F0] transition-colors"
                            >
                              <img
                                src={item.images[0]}
                                alt={item.name}
                                className="w-12 h-12 rounded-lg object-cover border border-[#E9DFD1]"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[#2B2420] truncate">{item.name}</p>
                                <p className="text-xs text-[#6E635D]">
                                  {item.purity} {item.metal} • {item.collection}
                                </p>
                              </div>
                              <span className="text-sm font-semibold text-[#832729]">
                                {formatINR(item.price)}
                              </span>
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <div className="py-6 text-center">
                          <p className="text-sm text-[#6E635D]">
                            No direct matches for &ldquo;{searchQuery}&rdquo;.
                          </p>
                          <button
                            type="button"
                            onClick={(e) => handleSearchSubmit(e)}
                            className="mt-2 text-xs font-medium text-[#832729] underline"
                          >
                            Search full catalog
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#6E635D] flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#B68938]" /> Recent Searches
                          </span>
                          {recentSearches.length > 0 && (
                            <button
                              type="button"
                              onClick={clearSearchHistory}
                              className="text-[11px] text-[#832729] hover:underline"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                        {recentSearches.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {recentSearches.map((term) => (
                              <button
                                key={term}
                                type="button"
                                onClick={() => handleSearchSubmit(null, term)}
                                className="px-3 py-1.5 rounded-full bg-[#FAF6F0] hover:bg-[#F3E8D6] text-xs text-[#2B2420] transition-colors"
                              >
                                {term}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-[#8E8178]">No recent searches yet.</p>
                        )}
                      </div>

                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#6E635D] flex items-center gap-1.5 mb-2.5">
                          <TrendingUp className="w-3.5 h-3.5 text-[#832729]" /> Popular Searches
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {POPULAR_SEARCHES.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => handleSearchSubmit(null, term)}
                              className="px-3 py-1.5 rounded-full border border-[#E9DFD1] hover:border-[#832729] hover:text-[#832729] text-xs text-[#2B2420] transition-colors"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4">
            <button
              type="button"
              onClick={() => navigate('/search')}
              aria-label="Search"
              className="md:hidden p-2 text-[#2B2420] hover:text-[#832729]"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/stores"
              className="hidden sm:flex flex-col items-center justify-center px-1.5 py-1 text-[#2B2420] hover:text-[#832729] transition-colors group"
              title="Store Locator"
            >
              <MapPin className="w-5 h-5 stroke-[1.7]" />
              <span className="hidden xl:block text-[10px] font-medium mt-0.5">Stores</span>
            </Link>

            <Link
              to="/wishlist"
              className="relative flex flex-col items-center justify-center px-1.5 py-1 text-[#2B2420] hover:text-[#832729] transition-colors"
              title="Wishlist"
            >
              <div className="relative">
                <Heart className="w-5 h-5 stroke-[1.7]" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#832729] text-white text-[10px] font-semibold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </div>
              <span className="hidden xl:block text-[10px] font-medium mt-0.5">Wishlist</span>
            </Link>

            <Link
              to={user ? '/account' : '/login'}
              className="flex flex-col items-center justify-center px-1.5 py-1 text-[#2B2420] hover:text-[#832729] transition-colors"
              title={user ? user.name : 'Account / Login'}
            >
              <User className="w-5 h-5 stroke-[1.7]" />
              <span className="hidden xl:block text-[10px] font-medium mt-0.5 max-w-[68px] truncate">
                {user ? user.name.split(' ')[0] : 'Account'}
              </span>
            </Link>

            <Link
              to="/cart"
              className="relative flex flex-col items-center justify-center px-1.5 py-1 text-[#2B2420] hover:text-[#832729] transition-colors"
              title="Shopping Bag"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 stroke-[1.7]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#B68938] text-white text-[10px] font-semibold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden xl:block text-[10px] font-medium mt-0.5">Bag</span>
            </Link>
          </div>
        </div>

        {/* Desktop 15-Category Navigation Bar + Mega Menu Container */}
        <div
          className="hidden lg:block border-t border-[#F1E9DD] relative"
          onMouseLeave={handleMegaLeave}
        >
          <nav className="max-w-[1440px] mx-auto px-6 flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
            {NAV_CATEGORIES.map((cat) => {
              const isActive = activeMega === cat.id;
              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => handleMegaEnter(cat.id)}
                  className="shrink-0"
                >
                  <Link
                    to={cat.href}
                    onClick={() => setActiveMega(null)}
                    className={`relative block py-3 px-2 text-[12.5px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                      isActive ? 'text-[#832729]' : 'text-[#2B2420] hover:text-[#832729]'
                    }`}
                  >
                    {cat.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#832729]"
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Mega Menu Dropdown */}
          <AnimatePresence>
            {activeCategoryObj && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.16 }}
                onMouseEnter={() => handleMegaEnter(activeCategoryObj.id)}
                className="absolute left-0 right-0 top-full bg-white border-t border-b border-[#E9DFD1] shadow-2xl z-50"
              >
                <div className="max-w-[1440px] mx-auto px-8 py-7 grid grid-cols-12 gap-8">
                  {/* Link Columns */}
                  <div className="col-span-7 grid grid-cols-3 gap-6">
                    {activeCategoryObj.columns.map((col) => (
                      <div key={col.title}>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#832729] mb-3 pb-1.5 border-b border-[#F1E9DD]">
                          {col.title}
                        </h4>
                        <ul className="space-y-2">
                          {col.links.map((lnk) => (
                            <li key={lnk.label}>
                              <Link
                                to={lnk.href}
                                onClick={() => setActiveMega(null)}
                                className="text-sm text-[#4A3F39] hover:text-[#832729] hover:translate-x-1 transition-all inline-flex items-center gap-1"
                              >
                                {lnk.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {/* Category Visual Pills inside Mega Menu if columns < 3 */}
                    {activeCategoryObj.columns.length < 3 && (
                      <div className="col-span-1">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#832729] mb-3 pb-1.5 border-b border-[#F1E9DD]">
                          Quick Visual Browse
                        </h4>
                        <div className="grid grid-cols-2 gap-2.5">
                          {SHOP_CATEGORIES.slice(0, 4).map((sc) => (
                            <Link
                              key={sc.id}
                              to={`/shop/${sc.id}`}
                              onClick={() => setActiveMega(null)}
                              className="group flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#FAF6F0]"
                            >
                              <img
                                src={sc.image}
                                alt={sc.name}
                                className="w-9 h-9 rounded-md object-cover border border-[#E9DFD1]"
                              />
                              <span className="text-xs font-medium text-[#2B2420] group-hover:text-[#832729]">
                                {sc.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Promotional Banner & Category Visual */}
                  <div className="col-span-5">
                    <Link
                      to={activeCategoryObj.promoHref}
                      onClick={() => setActiveMega(null)}
                      className="group flex items-center gap-5 p-4 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1] hover:border-[#B68938] transition-all"
                    >
                      <div className="w-36 h-36 rounded-xl overflow-hidden shrink-0 border border-[#E9DFD1]">
                        <img
                          src={activeCategoryObj.featuredImage}
                          alt={activeCategoryObj.promoTitle}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-1">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-[#B68938] mb-1.5">
                          <Sparkles className="w-3 h-3" /> Curated Highlight
                        </span>
                        <h5 className="font-serif text-2xl font-semibold text-[#2B2420] leading-snug">
                          {activeCategoryObj.promoTitle}
                        </h5>
                        <p className="text-xs text-[#6E635D] mt-1.5 leading-relaxed">
                          {activeCategoryObj.promoSubtitle}
                        </p>
                        <span className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-[#832729] group-hover:gap-2.5 transition-all">
                          Explore Now <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 bottom-0 w-[86%] max-w-sm bg-[#FDFBF7] z-50 flex flex-col shadow-2xl lg:hidden"
            >
              <div className="p-4 border-b border-[#E9DFD1] flex items-center justify-between bg-white">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#832729]"
                >
                  KANIKA
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-[#2B2420] hover:text-[#832729]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search inside Drawer */}
              <div className="p-4 border-b border-[#E9DFD1] bg-white">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="w-4 h-4 text-[#832729] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search rings, necklaces, gold..."
                    className="w-full h-10 pl-10 pr-4 rounded-full bg-[#FAF6F0] border border-[#E6DAC8] text-sm focus:outline-none focus:border-[#832729]"
                  />
                </form>
              </div>

              {/* Scrollable Categories */}
              <div className="flex-1 overflow-y-auto divide-y divide-[#EFE7DA]">
                {NAV_CATEGORIES.map((cat) => {
                  const isOpen = expandedMobileCat === cat.id;
                  return (
                    <div key={cat.id} className="bg-white/70">
                      <div className="flex items-center justify-between px-4 py-3.5">
                        <Link
                          to={cat.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-sm font-medium text-[#2B2420]"
                        >
                          {cat.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setExpandedMobileCat(isOpen ? null : cat.id)}
                          aria-label={`Toggle ${cat.label}`}
                          className="p-1 text-[#6E635D]"
                        >
                          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </button>
                      </div>
                      {isOpen && (
                        <div className="px-5 pb-4 space-y-3 bg-[#FAF6F0]">
                          {cat.columns.map((col) => (
                            <div key={col.title}>
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#832729] mb-1.5">
                                {col.title}
                              </p>
                              <ul className="space-y-1.5">
                                {col.links.map((lnk) => (
                                  <li key={lnk.label}>
                                    <Link
                                      to={lnk.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className="block text-xs text-[#4A3F39] py-0.5"
                                    >
                                      {lnk.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Drawer Footer Shortcuts */}
              <div className="p-4 border-t border-[#E9DFD1] bg-white grid grid-cols-2 gap-2.5 text-xs">
                <Link
                  to="/stores"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[#E9DFD1] font-medium text-[#2B2420]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#832729]" /> Store Locator
                </Link>
                <Link
                  to="/appointments"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#832729] font-medium text-white"
                >
                  Book Styling
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
