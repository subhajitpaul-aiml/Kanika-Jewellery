import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingBag, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';
import { formatINR, getDiscountPercent } from '../../utils/formatters';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedImage(0);
      setSelectedSize(quickViewProduct.sizes?.[0] || 'Standard');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const wishlisted = isInWishlist(quickViewProduct.id);
  const discount = getDiscountPercent(quickViewProduct.price, quickViewProduct.originalPrice);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto z-10"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 border border-[#E9DFD1] flex items-center justify-center text-[#2B2420] hover:text-[#832729]"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left Image Gallery */}
          <div className="bg-[#FAF6F0] p-6 flex flex-col gap-3">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-[#EDE3D5]">
              <img
                src={quickViewProduct.images[selectedImage] || quickViewProduct.images[0]}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            {quickViewProduct.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto">
                {quickViewProduct.images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImage === i ? 'border-[#832729]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Info */}
          <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#832729] font-semibold uppercase tracking-wider">
                <span>{quickViewProduct.collection}</span>
                <span>•</span>
                <span>SKU: {quickViewProduct.sku}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2420] leading-tight">
                {quickViewProduct.name}
              </h2>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-xs font-medium bg-[#FAF6F0] px-2.5 py-1 rounded-full border border-[#E9DFD1]">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF63] text-[#D4AF63]" />
                  {quickViewProduct.rating} ({quickViewProduct.reviewCount} reviews)
                </span>
                <span className="text-xs text-[#2D7A4E] font-medium">{quickViewProduct.availability}</span>
              </div>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-2xl font-bold text-[#2B2420]">{formatINR(quickViewProduct.price)}</span>
                {quickViewProduct.originalPrice && (
                  <>
                    <span className="text-sm text-[#9A8E85] line-through">
                      {formatINR(quickViewProduct.originalPrice)}
                    </span>
                    <span className="text-xs font-semibold text-[#832729]">Save {discount}%</span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-[#6E635D]">Inclusive of all taxes (GST included)</p>

              <p className="text-sm text-[#4E433D] leading-relaxed">{quickViewProduct.description}</p>

              <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#EDE3D5]">
                  <span className="text-[#7B6E66] block">Purity & Metal</span>
                  <span className="font-semibold text-[#2B2420]">
                    {quickViewProduct.purity} {quickViewProduct.metal}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#EDE3D5]">
                  <span className="text-[#7B6E66] block">Gold Weight</span>
                  <span className="font-semibold text-[#2B2420]">{quickViewProduct.goldWeight}</span>
                </div>
              </div>

              {quickViewProduct.sizes?.length > 0 && (
                <div className="pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#6E635D] block mb-2">
                    Select Size
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          selectedSize === sz
                            ? 'bg-[#832729] text-white border-[#832729]'
                            : 'bg-white text-[#2B2420] border-[#D7C3A8] hover:border-[#832729]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 pt-2 border-t border-[#EFE7DA]">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, 1, selectedSize);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 h-12 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id, quickViewProduct.name)}
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${
                    wishlisted
                      ? 'bg-[#832729] text-white border-[#832729]'
                      : 'border-[#D7C3A8] text-[#2B2420] hover:border-[#832729] hover:text-[#832729]'
                  }`}
                  aria-label="Toggle Wishlist"
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="inline-flex items-center gap-1.5 text-[#5F544D]">
                  <ShieldCheck className="w-4 h-4 text-[#B68938]" /> BIS Hallmarked & Insured Delivery
                </span>
                <Link
                  to={`/product/${quickViewProduct.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="font-semibold text-[#832729] hover:underline inline-flex items-center gap-1"
                >
                  Full Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
