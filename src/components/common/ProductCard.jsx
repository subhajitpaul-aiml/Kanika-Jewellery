import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR, getDiscountPercent } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const [hovered, setHovered] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const discountPct = getDiscountPercent(product.price, product.originalPrice);
  const hasSecondImage = product.images && product.images.length > 1;
  const activeImage = hovered && hasSecondImage ? product.images[1] : product.images[0];

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group bg-white rounded-2xl border border-[#EDE3D5] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_14px_34px_rgba(43,36,32,0.08)] hover:border-[#D7C3A8]"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-[#FAF6F0] overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={activeImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.isNew && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#832729] text-white text-[10px] font-semibold uppercase tracking-wider shadow-xs">
              New Arrival
            </span>
          )}
          {product.isBestseller && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8D6] border border-[#D4AF63]/60 text-[#6B4A14] text-[10px] font-semibold uppercase tracking-wider">
              Bestseller
            </span>
          )}
          {discountPct > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-[#832729] text-[10px] font-bold tracking-wide shadow-xs">
              {discountPct}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-all ${
            wishlisted
              ? 'bg-[#832729] text-white'
              : 'bg-white/90 text-[#2B2420] hover:bg-white hover:text-[#832729]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick Action Bar */}
        <div
          className={`absolute inset-x-3 bottom-3 flex items-center gap-2 transition-all duration-300 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none lg:group-hover:opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="flex-1 h-9 rounded-full bg-white/95 hover:bg-white text-[#2B2420] text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md backdrop-blur-xs transition-colors"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="flex-1 h-9 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#7B6E66] mb-1">
            <span className="uppercase tracking-wider font-medium">
              {product.purity} {product.metal}
            </span>
            <span className="inline-flex items-center gap-0.5 font-medium text-[#2B2420]">
              <Star className="w-3 h-3 fill-[#D4AF63] text-[#D4AF63]" />
              {product.rating}
              <span className="text-[#9B8E85]">({product.reviewCount})</span>
            </span>
          </div>
          <Link
            to={`/product/${product.slug}`}
            className="font-serif text-[17px] leading-snug font-semibold text-[#2B2420] hover:text-[#832729] transition-colors line-clamp-2"
          >
            {product.name}
          </Link>
        </div>

        <div className="pt-1 flex items-end justify-between gap-2 border-t border-[#F4EDE3]">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-base font-bold text-[#2B2420]">{formatINR(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-[#9A8E85] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="lg:hidden px-3 py-1.5 rounded-full bg-[#FAF6F0] border border-[#E6DAC8] text-[11px] font-semibold text-[#832729]"
          >
            + Bag
          </button>
        </div>
      </div>
    </article>
  );
}
