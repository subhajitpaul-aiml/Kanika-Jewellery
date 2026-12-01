import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';
import { PRODUCTS } from '../data/catalog';
import ProductCard from '../components/common/ProductCard';

export default function WishlistPage() {
  const { wishlistProducts, toggleWishlist, moveWishlistToCart } = useStore();
  const recommendations = PRODUCTS.filter((p) => !wishlistProducts.some((w) => w.id === p.id)).slice(0, 4);

  return (
    <div className="bg-[#FDFBF7] min-h-[75vh] py-10 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#E9DFD1] mb-8">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2B2420]">
              My Wishlist ({wishlistProducts.length})
            </h1>
            <p className="text-sm text-[#6E635D] mt-1">
              Your saved treasures, ready whenever you are.
            </p>
          </div>
          <Link to="/shop" className="text-xs font-semibold uppercase tracking-wider text-[#832729] hover:underline">
            Explore More Jewellery
          </Link>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E9DFD1] p-12 text-center max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-full bg-[#FAF6F0] text-[#832729] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-7 h-7" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">Your Wishlist is Empty</h2>
            <p className="text-sm text-[#6E635D] mt-2">
              Tap the heart icon on any piece to curate your personal fine jewellery edit.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block px-7 py-3 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-xs font-semibold uppercase tracking-wider"
            >
              Browse Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-[#E9DFD1] overflow-hidden flex flex-col"
              >
                <Link to={`/product/${product.slug}`} className="aspect-square bg-[#FAF6F0] overflow-hidden relative">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(product.id, product.name);
                    }}
                    aria-label="Remove from wishlist"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 text-[#6E635D] hover:text-[#832729] flex items-center justify-center shadow-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </Link>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#7B6E66]">
                      {product.purity} {product.metal}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="font-serif text-lg font-semibold text-[#2B2420] hover:text-[#832729] line-clamp-2 mt-0.5"
                    >
                      {product.name}
                    </Link>
                    <p className="text-base font-bold text-[#2B2420] mt-2">{formatINR(product.price)}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => moveWishlistToCart(product)}
                    className="w-full h-10 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Move to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Recommendations */}
        <section className="mt-16">
          <h2 className="font-serif text-3xl font-semibold text-[#2B2420] mb-6">Recommended For You</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendations.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
