import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, getEstimatedDelivery } from '../utils/formatters';

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    couponCode,
    setCouponCode,
    couponDiscount,
    cartGrandTotal,
    updateCartQty,
    removeFromCart,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState(couponCode || '');
  const delivery = getEstimatedDelivery('400001', true);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setCouponCode('');
      return;
    }
    if (['KANIKA500', 'FESTIVE10', 'BRIDAL15'].includes(code)) {
      setCouponCode(code);
      showToast(`Promo code ${code} applied!`);
    } else {
      showToast('Invalid code. Try KANIKA500 or FESTIVE10', 'info');
    }
  };

  return (
    <div className="bg-[#FDFBF7] min-h-[75vh] py-10 px-4 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#E9DFD1] mb-8">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2B2420]">
              Shopping Bag ({cartCount})
            </h1>
            <p className="text-sm text-[#6E635D] mt-1">
              Complimentary 100% insured delivery & maroon velvet gift packaging on every order.
            </p>
          </div>
          <Link to="/shop" className="text-xs font-semibold uppercase tracking-wider text-[#832729] hover:underline">
            Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E9DFD1] p-12 text-center max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-full bg-[#FAF6F0] text-[#832729] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">Your Shopping Bag is Empty</h2>
            <p className="text-sm text-[#6E635D] mt-2">
              Explore our hallmarked 22KT gold, IGI-certified diamonds, and heirloom bridal collections.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/shop"
                className="px-7 py-3 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Explore Jewellery
              </Link>
              <Link
                to="/wishlist"
                className="px-7 py-3 rounded-full border border-[#D7C3A8] text-xs font-semibold uppercase tracking-wider text-[#2B2420] hover:border-[#832729]"
              >
                View Wishlist
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="bg-white rounded-3xl border border-[#E9DFD1] p-4 sm:p-5 flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-full sm:w-32 aspect-square rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#EDE3D5] shrink-0"
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] text-[#832729] font-semibold uppercase tracking-wider">
                          {item.purity} {item.metal} • {item.goldWeight}
                        </p>
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-serif text-xl font-semibold text-[#2B2420] hover:text-[#832729]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#6E635D] mt-1">
                          Size: <strong className="text-[#2B2420]">{item.size}</strong> • SKU: {item.sku}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.size)}
                        aria-label="Remove item"
                        className="p-2 text-[#8E8178] hover:text-[#832729] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#F4EDE3]">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center rounded-full border border-[#DFD3C3] bg-[#FAF6F0]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.size, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#2B2420] hover:text-[#832729]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.size, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#2B2420] hover:text-[#832729]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-lg font-bold text-[#2B2420]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                        {item.originalPrice && (
                          <span className="text-xs text-[#9A8E85] line-through ml-2">
                            {formatINR(item.originalPrice * item.quantity)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 bg-white rounded-3xl border border-[#E9DFD1] p-6 space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">Order Summary</h2>

                {/* Coupon Form */}
                <form onSubmit={handleApplyPromo} className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6E635D] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#832729]" /> Apply Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Try KANIKA500 or FESTIVE10"
                      className="flex-1 h-10 px-4 rounded-full bg-[#FAF6F0] border border-[#E6DAC8] text-xs sm:text-sm uppercase focus:outline-none focus:border-[#832729]"
                    />
                    <button
                      type="submit"
                      className="px-4 h-10 rounded-full bg-[#F3E8D6] hover:bg-[#E7D5B8] text-[#631B1D] text-xs font-semibold uppercase"
                    >
                      Apply
                    </button>
                  </div>
                  {couponCode && couponDiscount > 0 && (
                    <p className="text-xs text-[#2D7A4E] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {couponCode} applied (-{formatINR(couponDiscount)})
                    </p>
                  )}
                </form>

                {/* Breakdown */}
                <div className="space-y-3 text-sm pt-3 border-t border-[#EFE6D8]">
                  <div className="flex justify-between">
                    <span className="text-[#6E635D]">Subtotal ({cartCount} items)</span>
                    <span className="font-medium">{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E635D]">Offer Discount</span>
                    <span className="font-medium text-[#2D7A4E]">
                      {couponDiscount > 0 ? `- ${formatINR(couponDiscount)}` : '₹0'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E635D]">Insured Delivery</span>
                    <span className="font-semibold text-[#2D7A4E]">FREE</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-[#6E635D] bg-[#FAF6F0] px-3 py-2 rounded-xl">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#832729]" /> Est. Delivery
                    </span>
                    <span className="font-semibold text-[#2B2420]">{delivery.dateLabel}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E9DFD1] flex justify-between items-baseline">
                  <span className="font-serif text-xl font-semibold text-[#2B2420]">Grand Total</span>
                  <span className="text-2xl font-bold text-[#832729]">{formatINR(cartGrandTotal)}</span>
                </div>

                <Link
                  to="/checkout"
                  className="w-full h-12 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/shop"
                  className="w-full h-11 rounded-full border border-[#D7C3A8] hover:border-[#832729] text-xs font-semibold uppercase tracking-wider text-[#2B2420] flex items-center justify-center transition-colors"
                >
                  Continue Shopping
                </Link>

                <p className="text-[11px] text-[#6E635D] flex items-center justify-center gap-1.5 pt-1">
                  <ShieldCheck className="w-4 h-4 text-[#B68938]" /> 100% BIS Hallmarked & Transit Insured
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
