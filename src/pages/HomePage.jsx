import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Award,
  Leaf,
  FileCheck2,
  ShieldCheck,
  MapPin,
  Calendar,
  MessageCircle,
  BookOpen,
  RefreshCw,
  Gift,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { COLLECTIONS, PRODUCTS, SHOP_CATEGORIES } from '../data/catalog';
import {
  BRAND_ASSURANCE,
  GENDER_CARDS,
  GIFT_CARDS,
  HERO_SLIDES,
  KANIKA_WORLD,
  TRENDING_ITEMS,
} from '../data/siteContent';
import SectionHeading from '../components/common/SectionHeading';
import ProductCard from '../components/common/ProductCard';

const ASSURANCE_ICONS = {
  craft: Award,
  ethical: Leaf,
  transparent: FileCheck2,
  certified: ShieldCheck,
};

const CUSTOMER_EXPERIENCE = [
  {
    title: 'Find a Store',
    description: 'Discover our luxury boutiques across 8+ Indian cities with in-store bridal lounges.',
    cta: 'Locate Boutique',
    href: '/stores',
    icon: MapPin,
  },
  {
    title: 'Book an Appointment',
    description: 'Reserve a private 1-on-1 bridal consultation or live video styling session.',
    cta: 'Schedule Visit',
    href: '/appointments',
    icon: Calendar,
  },
  {
    title: 'Talk to an Expert',
    description: 'Consult certified gemologists for solitaire grading, sizing, and custom orders.',
    cta: 'Connect Now',
    href: '/contact',
    icon: MessageCircle,
  },
  {
    title: 'Jewellery Care Guide',
    description: 'Essential rituals to preserve the brilliance of 22KT gold, diamonds, and polki.',
    cta: 'Read Guide',
    href: '/care-guide',
    icon: BookOpen,
  },
];

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  const bestSellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 8);

  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <div className="bg-[#FDFBF7]">
      {/* SECTION 1: HERO BANNER CAROUSEL */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full overflow-hidden bg-[#1D1512]"
      >
        <div className="relative h-[470px] sm:h-[540px] lg:h-[620px] max-w-[1600px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0.4, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#19110E]/85 via-[#19110E]/45 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#19110E]/70 via-transparent to-transparent sm:hidden" />
            </motion.div>
          </AnimatePresence>

          {/* Hero Content Overlay */}
          <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-end sm:items-center pb-14 sm:pb-0">
            <motion.div
              key={currentSlide.id + '-copy'}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-xl text-white"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-[#D4AF63]/40 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3E8D6] mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF63]" /> {currentSlide.badge}
              </span>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF63] mb-2">
                {currentSlide.eyebrow}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight text-white">
                {currentSlide.title}
              </h1>
              <p className="text-sm sm:text-base text-[#EAE0D4] mt-3 sm:mt-4 leading-relaxed max-w-lg">
                {currentSlide.subtitle}
              </p>
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to={currentSlide.ctaHref}
                  className="px-7 py-3.5 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 shadow-lg transition-all"
                >
                  {currentSlide.ctaText} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={currentSlide.secondaryHref}
                  className="px-6 py-3.5 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/35 text-white text-xs sm:text-sm font-medium uppercase tracking-wider transition-all"
                >
                  {currentSlide.secondaryText}
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Prev / Next Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous banner"
            className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-[#832729] text-white backdrop-blur-md border border-white/20 items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next banner"
            className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-[#832729] text-white backdrop-blur-md border border-white/20 items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === slideIdx ? 'w-8 bg-[#D4AF63]' : 'w-2 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED COLLECTIONS */}
      <section className="py-14 lg:py-20 px-4 lg:px-8 max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="Signature Ateliers"
          title="Featured Collections"
          subtitle="Distinctive design worlds crafted in hallmarked gold, natural diamonds, and heirloom polki."
          actionText="View All Jewellery"
          actionHref="/shop"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COLLECTIONS.slice(0, 3).map((col) => (
            <Link
              key={col.slug}
              to={`/collections/${col.slug}`}
              className="group relative rounded-3xl overflow-hidden bg-white border border-[#E9DFD1] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/11] overflow-hidden relative">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-[#832729]">
                  {col.accent}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#B68938] font-semibold">
                    {col.tagline}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2420] mt-1">
                    {col.name}
                  </h3>
                  <p className="text-sm text-[#6E635D] mt-2 leading-relaxed">{col.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#832729] group-hover:gap-3 transition-all">
                  Explore Now <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 3: SHOP BY CATEGORY */}
      <section className="py-14 lg:py-20 bg-white border-y border-[#EFE6D8]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Curated For Every Moment"
            title="Shop By Category"
            subtitle="Explore iconic silhouettes thoughtfully organized by jewellery form."
            actionText="Explore All Categories"
            actionHref="/shop"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-5">
            {SHOP_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop/${cat.id}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#E9DFD1] group-hover:border-[#832729] group-hover:shadow-lg transition-all duration-300">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#2B2420] group-hover:text-[#832729] mt-3 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-[#7B6E66] mt-0.5">{cat.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: TRENDING NOW */}
      <section className="py-14 lg:py-20 px-4 lg:px-8 max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="In The Spotlight"
          title="Trending Now"
          subtitle="Sought-after silhouettes beloved by modern brides, collectors, and everyday connoisseurs."
          align="left"
          actionText="Shop Trending"
          actionHref="/shop?sort=best-sellers"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRENDING_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1412]/85 via-[#1C1412]/20 to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F3E8D6] text-[#631B1D] text-[10px] font-bold uppercase tracking-wider">
                {item.tag}
              </span>
              <div className="absolute inset-x-5 bottom-5 text-white">
                <h3 className="font-serif text-2xl font-semibold">{item.title}</h3>
                <p className="text-xs text-[#E3D8CC] mt-1">{item.subtitle}</p>
                <span className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-[#D4AF63] group-hover:gap-2.5 transition-all">
                  Discover <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5: KANIKA WORLD (TANISHQ WORLD INSPIRED) */}
      <section className="py-14 lg:py-20 bg-[#F7F1E7] border-y border-[#E9DFD1]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Kanika World"
            title="A Jewel for Every Chapter"
            subtitle="Step into dedicated worlds tailored to weddings, timeless gold, radiant diamonds, and daily elegance."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {KANIKA_WORLD.map((card) => (
              <Link
                key={card.title}
                to={card.href}
                className="group bg-white rounded-3xl overflow-hidden border border-[#E9DFD1] hover:border-[#B68938] hover:shadow-xl transition-all flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between text-center">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#2B2420] group-hover:text-[#832729] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#6E635D] mt-1.5 leading-relaxed">{card.subtitle}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#832729]">
                    {card.cta} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: NEW ARRIVALS */}
      <section className="py-14 lg:py-20 px-4 lg:px-8 max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="Fresh From Our Atelier"
          title="New Arrivals"
          subtitle="Newly unveiled designs combining heritage techniques with contemporary proportions."
          align="left"
          actionText="View All New Arrivals"
          actionHref="/shop?sort=new-arrivals"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 7: BEST SELLERS */}
      <section className="py-14 lg:py-20 bg-white border-y border-[#EFE6D8]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Iconic Favourites"
            title="Best Sellers"
            subtitle="Our highest-rated pieces cherished by patrons across India."
            align="left"
            actionText="View All Best Sellers"
            actionHref="/shop?sort=best-sellers"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: JEWELLERY STYLING SECTION */}
      <section className="py-14 lg:py-20 px-4 lg:px-8 max-w-[1440px] mx-auto">
        <div className="rounded-3xl overflow-hidden bg-[#2B201D] text-white grid grid-cols-1 lg:grid-cols-12 shadow-xl">
          <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[420px]">
            <img
              src="/images/world-daily.jpg"
              alt="Jewellery Styling Editorial"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#2B201D]/60 hidden lg:block" />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center gap-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF63]">
              The Styling Journal
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-tight">
              The Art of Layering Gold & Diamonds
            </h2>
            <p className="text-sm sm:text-base text-[#D6C9BC] leading-relaxed">
              Pair delicate 18KT medallion chains with everyday diamond studs for tailored workwear, or layer sculptural temple harams over raw handloom silk for evening celebrations.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/collections/aanya-daily"
                className="px-6 py-3 rounded-full bg-[#B68938] hover:bg-[#C99B45] text-[#1D1512] font-semibold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                Explore Daily Edit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/collections/noor-diamond"
                className="px-6 py-3 rounded-full border border-[#D4AF63]/50 hover:bg-white/10 text-white font-medium text-xs sm:text-sm uppercase tracking-wider transition-colors"
              >
                Explore Evening Edit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: SHOP BY GENDER */}
      <section className="py-14 lg:py-20 bg-[#F7F1E7] border-y border-[#E9DFD1]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Crafted For Everyone"
            title="Shop By Gender"
            subtitle="Thoughtfully proportioned jewellery for Women, Men, and Little Ones."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GENDER_CARDS.map((g) => (
              <Link
                key={g.title}
                to={g.href}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={g.image}
                  alt={g.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D1512]/85 via-[#1D1512]/25 to-transparent" />
                <div className="absolute inset-x-6 bottom-6 text-white">
                  <h3 className="font-serif text-3xl font-semibold">{g.title}</h3>
                  <p className="text-xs sm:text-sm text-[#E5D9CC] mt-1">{g.subtitle}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF63]">
                    Shop Now <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: GIFT COLLECTION */}
      <section className="py-14 lg:py-20 px-4 lg:px-8 max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="Precious Gestures"
          title="The Gift Collection"
          subtitle="Presented in our signature maroon velvet box with complimentary gift messaging."
          actionText="Explore All Gifts"
          actionHref="/shop?occasion=Gifting"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GIFT_CARDS.map((gift) => (
            <Link
              key={gift.title}
              to={gift.href}
              className="group bg-white rounded-3xl border border-[#E9DFD1] overflow-hidden hover:border-[#832729] hover:shadow-lg transition-all flex flex-col"
            >
              <div className="aspect-square overflow-hidden bg-[#FAF6F0] relative">
                <img
                  src={gift.image}
                  alt={gift.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#832729] shadow-xs">
                  <Gift className="w-4 h-4" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl font-semibold text-[#2B2420] group-hover:text-[#832729]">
                  {gift.title}
                </h3>
                <p className="text-xs text-[#6E635D] mt-1">{gift.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 11: BRAND ASSURANCE */}
      <section className="py-14 lg:py-20 bg-white border-y border-[#EFE6D8]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="The Kanika Promise"
            title="Craftsmanship & Trust, Guaranteed"
            subtitle="Every creation carries four enduring pillars of purity, provenance, and transparency."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_ASSURANCE.map((item) => {
              const Icon = ASSURANCE_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className="p-7 rounded-3xl bg-[#FAF6F0] border border-[#E9DFD1] text-center flex flex-col items-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#832729] text-[#F3E8D6] flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-7 h-7 stroke-[1.6]" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#2B2420]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#6E635D] mt-2 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12: GOLD EXCHANGE PROGRAMME */}
      <section className="py-14 lg:py-20 px-4 lg:px-8 max-w-[1440px] mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#832729] via-[#711F21] to-[#4A1416] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xl">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center gap-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F3E8D6]">
              <RefreshCw className="w-4 h-4 text-[#D4AF63]" /> Kanika Gold Exchange Programme
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight">
              Upgrade Your Old Gold at 100% Current Value
            </h2>
            <p className="text-sm sm:text-base text-[#F1E6DB] leading-relaxed max-w-xl">
              Bring heirloom or unworn gold jewellery from any jeweller in India. Our non-destructive German XRF Karatmeter evaluates purity transparently right before your eyes — with zero deduction on 22KT hallmarked gold.
            </p>
            <div className="grid grid-cols-3 gap-4 py-2 max-w-lg">
              <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                <p className="font-serif text-2xl font-bold text-[#D4AF63]">0%</p>
                <p className="text-[11px] text-[#F1E6DB]">Melting Loss on 22KT</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                <p className="font-serif text-2xl font-bold text-[#D4AF63]">100%</p>
                <p className="text-[11px] text-[#F1E6DB]">Live Bullion Value</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                <p className="font-serif text-2xl font-bold text-[#D4AF63]">5 Min</p>
                <p className="text-[11px] text-[#F1E6DB]">XRF Purity Assay</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/gold-exchange"
                className="px-7 py-3.5 rounded-full bg-[#F3E8D6] hover:bg-white text-[#631B1D] font-semibold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                Learn More & Calculate Value <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/stores"
                className="px-6 py-3.5 rounded-full border border-white/35 hover:bg-white/10 text-white text-xs sm:text-sm font-medium uppercase tracking-wider transition-colors"
              >
                Find Nearest Store
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px]">
            <img
              src="/images/hero-festive.jpg"
              alt="Kanika Gold Exchange Programme"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 13: CUSTOMER EXPERIENCE */}
      <section className="py-14 lg:py-20 bg-[#F7F1E7] border-t border-[#E9DFD1]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="At Your Service"
            title="The Kanika Concierge Experience"
            subtitle="Personalized guidance online and across our flagship Indian boutiques."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CUSTOMER_EXPERIENCE.map((cx) => {
              const Icon = cx.icon;
              return (
                <Link
                  key={cx.title}
                  to={cx.href}
                  className="group p-6 rounded-3xl bg-white border border-[#E9DFD1] hover:border-[#832729] hover:shadow-lg transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1] text-[#832729] flex items-center justify-center mb-4 group-hover:bg-[#832729] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#2B2420]">{cx.title}</h3>
                    <p className="text-xs sm:text-sm text-[#6E635D] mt-2 leading-relaxed">{cx.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#832729] group-hover:gap-2.5 transition-all">
                    {cx.cta} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
