import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Zap,
  MapPin,
  ShieldCheck,
  Truck,
  RefreshCw,
  ChevronRight,
  ChevronDown,
  Star,
  ZoomIn,
  CheckCircle2,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { FAQS, STORES } from '../data/siteContent';
import { useStore } from '../context/StoreContext';
import { formatINR, getDiscountPercent, getEstimatedDelivery } from '../utils/formatters';
import ProductCard from '../components/common/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    trackRecentlyViewed,
    recentlyViewedProducts,
  } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const [selectedImg, setSelectedImg] = useState(0);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'Standard');
  const [pincode, setPincode] = useState('');
  const [deliveryInfo, setDeliveryInfo] = useState(null);
  const [pincodeError, setPincodeError] = useState('');
  const [activeTab, setActiveTab] = useState('details');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [storeModalOpen, setStoreModalOpen] = useState(false);

  useEffect(() => {
    setSelectedImg(0);
    setSelectedSize(product.sizes?.[0] || 'Standard');
    setDeliveryInfo(null);
    setPincodeError('');
    trackRecentlyViewed(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const wishlisted = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const similarProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)
  ).slice(0, 4);

  const recentOthers = recentlyViewedProducts.filter((p) => p.id !== product.id).slice(0, 4);

  const handleImageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeError('Please enter a valid 6-digit Indian PIN code.');
      setDeliveryInfo(null);
      return;
    }
    setPincodeError('');
    setDeliveryInfo(getEstimatedDelivery(pincode.trim(), product.availability === 'Express Dispatch'));
  };

  const handleBuyNow = () => {
    addToCart(product, 1, selectedSize);
    navigate('/checkout');
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#7B6E66] mb-6">
          <Link to="/" className="hover:text-[#832729]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/shop/${product.category}`} className="hover:text-[#832729] capitalize">
            {product.productType}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#2B2420] font-medium truncate">{product.name}</span>
        </nav>

        {/* Product Primary Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Gallery & Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onMouseEnter={() => setZoomActive(true)}
              onMouseLeave={() => setZoomActive(false)}
              onMouseMove={handleImageMouseMove}
              className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-[#E9DFD1] cursor-zoom-in group"
            >
              <img
                src={product.images[selectedImg] || product.images[0]}
                alt={product.name}
                style={
                  zoomActive
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        transform: 'scale(1.85)',
                      }
                    : undefined
                }
                className="w-full h-full object-cover transition-transform duration-200 ease-out"
              />
              <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#E9DFD1] text-[11px] font-medium text-[#2B2420] inline-flex items-center gap-1.5 pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5 text-[#832729]" /> Hover to Zoom
              </span>
              {product.isNew && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#832729] text-white text-[11px] font-semibold uppercase tracking-wider">
                  New Arrival
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setSelectedImg(i)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-white ${
                    selectedImg === i ? 'border-[#832729] shadow-md' : 'border-[#E9DFD1] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Core Details & Purchase Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#832729] font-semibold uppercase tracking-wider mb-2">
                <Link to={`/collections/${product.collectionSlug}`} className="hover:underline">
                  {product.collection}
                </Link>
                <span>•</span>
                <span className="text-[#6E635D]">SKU: {product.sku}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2B2420] leading-tight">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#E9DFD1] text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF63] text-[#D4AF63]" />
                  {product.rating} • {product.reviewCount} Verified Reviews
                </span>
                <span className="text-xs font-semibold text-[#2D7A4E] bg-[#EDF7F1] px-3 py-1 rounded-full">
                  {product.availability}
                </span>
              </div>
            </div>

            {/* Pricing */}
            <div className="p-5 rounded-2xl bg-white border border-[#E9DFD1]">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-bold text-[#2B2420]">{formatINR(product.price)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-base text-[#9A8E85] line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8D6] text-[#832729] text-xs font-bold">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-[#6E635D] mt-1">
                MRP Inclusive of 3% GST • Transparent Price Breakup available below
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#4A3F39] leading-relaxed">{product.description}</p>

            {/* Key Metal & Diamond Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-2xl bg-white border border-[#E9DFD1]">
                <p className="text-[11px] text-[#7B6E66]">Metal</p>
                <p className="text-sm font-semibold text-[#2B2420] mt-0.5">{product.metal}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#E9DFD1]">
                <p className="text-[11px] text-[#7B6E66]">Gold Purity</p>
                <p className="text-sm font-semibold text-[#2B2420] mt-0.5">{product.purity} BIS</p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#E9DFD1]">
                <p className="text-[11px] text-[#7B6E66]">Gold Weight</p>
                <p className="text-sm font-semibold text-[#2B2420] mt-0.5">{product.goldWeight}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#E9DFD1]">
                <p className="text-[11px] text-[#7B6E66]">
                  {product.diamondClarity !== 'None' ? 'Diamond / Clarity' : 'Stone'}
                </p>
                <p className="text-sm font-semibold text-[#2B2420] mt-0.5 truncate">
                  {product.diamondClarity !== 'None'
                    ? `${product.diamondWeight.split(' ')[0]} ct • ${product.diamondClarity}`
                    : product.stoneType}
                </p>
              </div>
            </div>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2B2420]">
                    Select Size / Length
                  </span>
                  <Link to="/care-guide" className="text-xs text-[#832729] hover:underline">
                    Size & Fit Guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                        selectedSize === sz
                          ? 'bg-[#832729] text-white border-[#832729] shadow-xs'
                          : 'bg-white text-[#2B2420] border-[#D7C3A8] hover:border-[#832729]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => addToCart(product, 1, selectedSize)}
                className="flex-1 h-13 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex-1 h-13 rounded-full bg-[#231917] hover:bg-[#3A2B27] text-[#F3E8D6] font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <Zap className="w-4 h-4 text-[#D4AF63]" /> Buy Now
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Add to Wishlist"
                className={`h-13 px-5 rounded-full border flex items-center justify-center gap-2 text-sm font-medium transition-colors ${
                  wishlisted
                    ? 'bg-[#832729]/10 border-[#832729] text-[#832729]'
                    : 'bg-white border-[#D7C3A8] text-[#2B2420] hover:border-[#832729]'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
                <span className="sm:hidden">{wishlisted ? 'Wishlisted' : 'Wishlist'}</span>
              </button>
            </div>

            {/* PIN Code Delivery Checker & Find in Store */}
            <div className="p-5 rounded-2xl bg-white border border-[#E9DFD1] space-y-4">
              <form onSubmit={handleCheckPincode} className="space-y-2">
                <label htmlFor="pin-check" className="text-xs font-semibold uppercase tracking-wider text-[#2B2420] block">
                  Check Delivery & Store Availability
                </label>
                <div className="flex gap-2">
                  <input
                    id="pin-check"
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit PIN code (e.g. 400001)"
                    className="flex-1 h-10 px-4 rounded-full bg-[#FAF6F0] border border-[#E6DAC8] text-sm focus:outline-none focus:border-[#832729]"
                  />
                  <button
                    type="submit"
                    className="px-5 h-10 rounded-full bg-[#F3E8D6] hover:bg-[#E7D5B8] text-[#631B1D] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Check
                  </button>
                </div>
                {pincodeError && <p className="text-xs text-[#B3261E]">{pincodeError}</p>}
                {deliveryInfo && (
                  <div className="flex items-start gap-2.5 pt-1 text-xs text-[#2D7A4E]">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        Estimated Delivery by {deliveryInfo.dateLabel} ({deliveryInfo.dispatchType})
                      </p>
                      <p className="text-[#6E635D]">100% Insured complimentary doorstep delivery to {pincode}.</p>
                    </div>
                  </div>
                )}
              </form>

              <div className="pt-3 border-t border-[#F1E9DD] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStoreModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#832729] hover:underline"
                >
                  <MapPin className="w-4 h-4" /> Find in Store Near You
                </button>
                <Link to="/appointments" className="text-xs font-medium text-[#6E635D] hover:text-[#832729] underline">
                  Book Live Video Preview
                </Link>
              </div>
            </div>

            {/* Trust Mini Strip */}
            <div className="grid grid-cols-3 gap-3 text-center text-[11px] text-[#5B4F49]">
              <div className="p-3 rounded-2xl bg-[#FAF6F0] border border-[#EFE6D8] flex flex-col items-center gap-1">
                <ShieldCheck className="w-5 h-5 text-[#832729]" />
                <span>BIS 100% Certified</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF6F0] border border-[#EFE6D8] flex flex-col items-center gap-1">
                <Truck className="w-5 h-5 text-[#832729]" />
                <span>Free Insured Shipping</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF6F0] border border-[#EFE6D8] flex flex-col items-center gap-1">
                <RefreshCw className="w-5 h-5 text-[#832729]" />
                <span>15-Day Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs: Product Details, Price Breakup, Specifications, Certification, Shipping & Returns */}
        <section className="mt-14 bg-white rounded-3xl border border-[#E9DFD1] overflow-hidden">
          <div className="flex overflow-x-auto no-scrollbar border-b border-[#E9DFD1] bg-[#FAF6F0]">
            {[
              { id: 'details', label: 'Product Details & Info' },
              { id: 'breakup', label: 'Price Breakup' },
              { id: 'certification', label: 'Certification' },
              { id: 'shipping', label: 'Shipping & Returns' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#832729] text-[#832729] bg-white'
                    : 'border-transparent text-[#6E635D] hover:text-[#2B2420]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-10">
            {activeTab === 'details' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#2B2420] mb-3">
                    Product Information
                  </h3>
                  <p className="text-sm text-[#5B4F49] leading-relaxed mb-4">{product.description}</p>
                  <ul className="space-y-2 text-sm text-[#4A3F39]">
                    <li>• Collection: <strong className="text-[#2B2420]">{product.collection}</strong></li>
                    <li>• Occasion: <strong className="text-[#2B2420]">{product.occasion}</strong></li>
                    <li>• Design Aesthetic: <strong className="text-[#2B2420]">{product.design}</strong></li>
                    <li>• Crafted For: <strong className="text-[#2B2420]">{product.gender}</strong></li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#2B2420] mb-3">
                    Technical Specifications
                  </h3>
                  <dl className="divide-y divide-[#F1E9DD] text-sm">
                    {[
                      ['SKU Code', product.sku],
                      ['Metal & Tone', product.metal],
                      ['Gold Purity', `${product.purity} BIS Hallmarked`],
                      ['Net Gold Weight', product.goldWeight],
                      ['Gross Weight', product.grossWeight],
                      ['Stone Type', product.stoneType],
                      ['Diamond Weight', product.diamondWeight],
                      ['Diamond Clarity', product.diamondClarity],
                      ['Dimensions', product.dimensions],
                    ].map(([k, v]) => (
                      <div key={k} className="py-2.5 flex justify-between gap-4">
                        <dt className="text-[#7B6E66]">{k}</dt>
                        <dd className="font-medium text-[#2B2420] text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}

            {activeTab === 'breakup' && (
              <div className="max-w-2xl">
                <h3 className="font-serif text-2xl font-semibold text-[#2B2420] mb-2">
                  Complete Price Transparency
                </h3>
                <p className="text-sm text-[#6E635D] mb-6">
                  Kanika guarantees transparent component-wise billing on every gold, diamond, and gemstone creation.
                </p>
                <div className="divide-y divide-[#EFE6D8] border border-[#E9DFD1] rounded-2xl overflow-hidden text-sm">
                  <div className="px-5 py-3.5 flex justify-between bg-[#FAF6F0] font-semibold">
                    <span>Component</span>
                    <span>Value (INR)</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span className="text-[#5B4F49]">Gold Value ({product.purity} • {product.goldWeight})</span>
                    <span className="font-medium">{formatINR(product.priceBreakup.gold)}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span className="text-[#5B4F49]">Diamonds / Gemstones ({product.stoneType})</span>
                    <span className="font-medium">{formatINR(product.priceBreakup.stones)}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span className="text-[#5B4F49]">Karigar Making Charges</span>
                    <span className="font-medium">{formatINR(product.priceBreakup.making)}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span className="text-[#5B4F49]">GST (3%)</span>
                    <span className="font-medium">{formatINR(product.priceBreakup.gst)}</span>
                  </div>
                  <div className="px-5 py-4 flex justify-between bg-[#FAF6F0] font-bold text-base text-[#832729]">
                    <span>Final Selling Price</span>
                    <span>{formatINR(product.price)}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'certification' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1]">
                  <h4 className="font-serif text-xl font-semibold text-[#832729] mb-2">BIS HUID Hallmarking</h4>
                  <p className="text-sm text-[#5B4F49] leading-relaxed">
                    Every gold piece is laser-stamped with the BIS logo, fineness grade (916 / 750 / 585), and a traceable 6-character HUID code verifiable on the BIS Care app.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1]">
                  <h4 className="font-serif text-xl font-semibold text-[#832729] mb-2">IGI & GIA Diamond Grading</h4>
                  <p className="text-sm text-[#5B4F49] leading-relaxed">
                    All natural diamonds undergo independent laboratory authentication specifying cut, colour, clarity, and total carat weight.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1]">
                  <h4 className="font-serif text-xl font-semibold text-[#832729] mb-2">Lifetime Buyback & Exchange</h4>
                  <p className="text-sm text-[#5B4F49] leading-relaxed">
                    Upgrade or exchange your Kanika jewellery anytime across our boutiques at 100% prevailing gold rate and 90% diamond value.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-[#4A3F39] leading-relaxed">
                <div>
                  <h4 className="font-serif text-xl font-semibold text-[#2B2420] mb-2">Complimentary Insured Delivery</h4>
                  <p>
                    Orders are dispatched in tamper-evident sealed boxes via BlueDart / Sequel Vault logistics. Every parcel carries 100% transit insurance until signed with OTP verification.
                  </p>
                </div>
                <div>
                  <h4 className="font-serif text-xl font-semibold text-[#2B2420] mb-2">15-Day Hassle-Free Returns</h4>
                  <p>
                    Unworn jewellery with intact price tags and original certificates may be returned or exchanged within 15 days of receipt for a full refund.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Product FAQs */}
        <section className="mt-12 bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2420] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#EFE6D8]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between text-left gap-4"
                  >
                    <span className="font-medium text-sm sm:text-base text-[#2B2420]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#832729] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && <p className="text-sm text-[#6E635D] mt-2.5 leading-relaxed">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif text-3xl font-semibold text-[#2B2420] mb-6">Similar Creations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {similarProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed Products */}
        {recentOthers.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif text-3xl font-semibold text-[#2B2420] mb-6">Recently Viewed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recentOthers.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Find in Store Modal */}
      {storeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-[#E9DFD1]">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#2B2420]">Find in Store</h3>
                <p className="text-xs text-[#6E635D]">Available for trial & express pickup at these boutiques</p>
              </div>
              <button
                type="button"
                onClick={() => setStoreModalOpen(false)}
                className="p-2 text-[#2B2420] hover:text-[#832729]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-[#F1E9DD] my-3">
              {STORES.slice(0, 5).map((st) => (
                <div key={st.id} className="py-3.5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#2B2420]">{st.name}</p>
                    <p className="text-xs text-[#6E635D] mt-0.5">{st.address}</p>
                    <p className="text-[11px] text-[#2D7A4E] font-medium mt-1">In Stock Today • {st.hours}</p>
                  </div>
                  <Link
                    to="/appointments"
                    onClick={() => setStoreModalOpen(false)}
                    className="px-3.5 py-1.5 rounded-full bg-[#FAF6F0] border border-[#D7C3A8] text-xs font-semibold text-[#832729] shrink-0"
                  >
                    Reserve
                  </Link>
                </div>
              ))}
            </div>
            <Link
              to="/stores"
              onClick={() => setStoreModalOpen(false)}
              className="w-full h-11 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center"
            >
              View All Boutiques
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
