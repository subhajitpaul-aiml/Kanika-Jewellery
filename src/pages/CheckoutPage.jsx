import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Landmark,
  Banknote,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

const STEPS = [
  { id: 1, label: 'Account / Guest' },
  { id: 2, label: 'Delivery Address' },
  { id: 3, label: 'Order Summary' },
  { id: 4, label: 'Payment Method' },
  { id: 5, label: 'Confirmation' },
];

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    couponDiscount,
    cartGrandTotal,
    user,
    addresses,
    addAddress,
    placeOrder,
    showToast,
  } = useStore();

  const [step, setStep] = useState(user ? 2 : 1);
  const [guestInfo, setGuestInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id || '');
  const [addingAddress, setAddingAddress] = useState(addresses.length === 0);
  const [addrForm, setAddrForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
    type: 'Home',
  });
  const [giftNote, setGiftNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (cart.length === 0 && !confirmedOrder) {
    return (
      <div className="bg-[#FDFBF7] min-h-[70vh] py-16 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl border border-[#E9DFD1] p-10">
          <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">No Items to Checkout</h1>
          <p className="text-sm text-[#6E635D] mt-2">Add a creation to your bag to begin checkout.</p>
          <Link
            to="/shop"
            className="mt-6 inline-block px-7 py-3 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider"
          >
            Browse Jewellery
          </Link>
        </div>
      </div>
    );
  }

  const activeAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const handleSaveNewAddress = (e) => {
    e.preventDefault();
    const saved = addAddress(addrForm);
    setSelectedAddressId(saved.id);
    setAddingAddress(false);
    setStep(3);
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (paymentMethod === 'UPI' && !upiId.includes('@')) {
      showToast('Enter a valid UPI ID (e.g. ananya@okaxis)', 'info');
      return;
    }
    const order = placeOrder({
      address: activeAddress || addrForm,
      paymentMethod: paymentMethod === 'UPI' ? `UPI (${upiId})` : paymentMethod,
      total: cartGrandTotal,
      discount: couponDiscount,
      items: cart,
    });
    setConfirmedOrder(order);
    setStep(5);
  };

  return (
    <div className="bg-[#FDFBF7] min-h-[85vh] py-10 px-4 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Stepper Bar */}
        <div className="mb-10 overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-between min-w-[600px] bg-white rounded-2xl border border-[#E9DFD1] p-4">
            {STEPS.map((s) => {
              const done = step > s.id;
              const current = step === s.id;
              return (
                <div key={s.id} className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center ${
                      done
                        ? 'bg-[#2D7A4E] text-white'
                        : current
                          ? 'bg-[#832729] text-white'
                          : 'bg-[#FAF6F0] text-[#7B6E66] border border-[#DFD3C3]'
                    }`}
                  >
                    {done ? '✓' : s.id}
                  </div>
                  <span className={`text-xs font-semibold ${current ? 'text-[#832729]' : 'text-[#5B4F49]'}`}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {step === 5 && confirmedOrder ? (
          <div className="bg-white rounded-3xl border border-[#E9DFD1] p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-lg">
            <div className="w-16 h-16 rounded-full bg-[#EDF7F1] text-[#2D7A4E] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B68938]">
              Order Confirmed
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2B2420] mt-2">
              Thank You for Choosing Kanika
            </h1>
            <p className="text-sm text-[#6E635D] mt-2">
              Your order <strong className="text-[#2B2420]">{confirmedOrder.id}</strong> has been received. Our assay team is preparing your BIS certificates and insured vault parcel.
            </p>

            <div className="my-6 p-5 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1] text-left text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Order Reference</span>
                <span className="font-semibold text-[#2B2420]">{confirmedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Payment Method</span>
                <span className="font-semibold text-[#2B2420]">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Total Paid</span>
                <span className="font-bold text-[#832729]">{formatINR(confirmedOrder.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Delivery Destination</span>
                <span className="font-medium text-[#2B2420] text-right max-w-xs">{confirmedOrder.address}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to={`/track-order?id=${confirmedOrder.id}`}
                className="px-7 py-3 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Track Order
              </Link>
              <Link
                to="/shop"
                className="px-7 py-3 rounded-full border border-[#D7C3A8] text-xs font-semibold uppercase tracking-wider text-[#2B2420]"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Checkout Steps */}
            <div className="lg:col-span-8 space-y-6">
              {/* STEP 1: Login or Guest */}
              {step === 1 && (
                <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8 space-y-5">
                  <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">1. Login or Guest Checkout</h2>
                  <p className="text-sm text-[#6E635D]">
                    Continue as a guest with instant OTP-insured delivery updates, or sign in for saved addresses.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      placeholder="Full Name"
                      value={guestInfo.name}
                      onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                      className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                    />
                    <input
                      required
                      placeholder="Mobile Number (+91)"
                      value={guestInfo.phone}
                      onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                      className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address for Invoice & Certificate"
                      value={guestInfo.email}
                      onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                      className="sm:col-span-2 h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                    />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (!guestInfo.name || !guestInfo.phone) {
                          showToast('Please enter your name and mobile number', 'info');
                          return;
                        }
                        setStep(2);
                      }}
                      className="px-7 h-11 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2"
                    >
                      Continue as Guest <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      to="/login"
                      className="px-6 h-11 rounded-full border border-[#D7C3A8] text-xs font-semibold uppercase tracking-wider text-[#2B2420] inline-flex items-center"
                    >
                      Sign In with OTP
                    </Link>
                  </div>
                </div>
              )}

              {/* STEP 2: Delivery Address */}
              {step === 2 && (
                <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">2. Select Delivery Address</h2>
                    <button
                      type="button"
                      onClick={() => setAddingAddress((a) => !a)}
                      className="text-xs font-semibold text-[#832729] hover:underline"
                    >
                      {addingAddress ? 'Choose Saved Address' : '+ Add New Address'}
                    </button>
                  </div>

                  {!addingAddress && addresses.length > 0 ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {addresses.map((addr) => (
                          <button
                            key={addr.id}
                            type="button"
                            onClick={() => setSelectedAddressId(addr.id)}
                            className={`text-left p-4 rounded-2xl border-2 transition-all ${
                              selectedAddressId === addr.id
                                ? 'border-[#832729] bg-[#FAF6F0]'
                                : 'border-[#E9DFD1] hover:border-[#D7C3A8]'
                            }`}
                          >
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#F3E8D6] text-[#832729]">
                              {addr.type}
                            </span>
                            <p className="font-semibold text-sm text-[#2B2420] mt-2">{addr.name}</p>
                            <p className="text-xs text-[#6E635D] mt-0.5">{addr.line1}</p>
                            <p className="text-xs text-[#6E635D]">
                              {addr.city}, {addr.state} — {addr.pincode}
                            </p>
                            <p className="text-xs text-[#2B2420] mt-1">{addr.phone}</p>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-8 h-12 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2"
                      >
                        Deliver to This Address <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSaveNewAddress} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        required
                        placeholder="Recipient Full Name"
                        value={addrForm.name}
                        onChange={(e) => setAddrForm({ ...addrForm, name: e.target.value })}
                        className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                      />
                      <input
                        required
                        placeholder="Mobile Number"
                        value={addrForm.phone}
                        onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                        className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                      />
                      <input
                        required
                        placeholder="House / Flat / Building / Street"
                        value={addrForm.line1}
                        onChange={(e) => setAddrForm({ ...addrForm, line1: e.target.value })}
                        className="sm:col-span-2 h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                      />
                      <input
                        required
                        placeholder="City"
                        value={addrForm.city}
                        onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                        className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          required
                          placeholder="State"
                          value={addrForm.state}
                          onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })}
                          className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                        />
                        <input
                          required
                          maxLength={6}
                          placeholder="PIN Code"
                          value={addrForm.pincode}
                          onChange={(e) => setAddrForm({ ...addrForm, pincode: e.target.value })}
                          className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        className="sm:col-span-2 h-12 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider"
                      >
                        Save & Continue to Summary
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* STEP 3: Order Summary Review */}
              {step === 3 && (
                <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">3. Review Order Summary</h2>
                    <button type="button" onClick={() => setStep(2)} className="text-xs text-[#832729] underline">
                      Change Address
                    </button>
                  </div>

                  {activeAddress && (
                    <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1] text-xs">
                      <span className="font-semibold text-[#2B2420]">Delivering to: </span>
                      <span className="text-[#5B4F49]">
                        {activeAddress.name}, {activeAddress.line1}, {activeAddress.city} — {activeAddress.pincode}
                      </span>
                    </div>
                  )}

                  <div className="divide-y divide-[#EFE6D8]">
                    {cart.map((item) => (
                      <div key={`${item.id}-${item.size}`} className="py-3.5 flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover border border-[#E9DFD1]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-lg font-semibold text-[#2B2420] truncate">{item.name}</p>
                          <p className="text-xs text-[#6E635D]">
                            {item.purity} {item.metal} • Size {item.size} • Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-bold text-sm text-[#2B2420]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B4F49] mb-1.5">
                      Complimentary Gift Note (Optional)
                    </label>
                    <input
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Add a personalized message for our maroon velvet gift box..."
                      className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="px-8 h-12 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    Continue to Payment <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* STEP 4: Payment Method */}
              {step === 4 && (
                <form onSubmit={handleConfirmPayment} className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">4. Select Payment Method</h2>
                    <span className="inline-flex items-center gap-1 text-xs text-[#2D7A4E] font-medium">
                      <Lock className="w-3.5 h-3.5" /> Simulated 256-Bit UI
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: 'UPI', label: 'UPI (GPay / PhonePe / BHIM)', icon: Smartphone },
                      { id: 'Card', label: 'Credit / Debit Card', icon: CreditCard },
                      { id: 'NetBanking', label: 'Net Banking', icon: Landmark },
                      { id: 'COD', label: 'Cash on Delivery (Up to ₹50,000)', icon: Banknote },
                    ].map((pm) => {
                      const Icon = pm.icon;
                      const active = paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`p-4 rounded-2xl border-2 flex items-center gap-3 text-left transition-all ${
                            active ? 'border-[#832729] bg-[#FAF6F0]' : 'border-[#E9DFD1]'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${active ? 'text-[#832729]' : 'text-[#6E635D]'}`} />
                          <span className="text-sm font-medium text-[#2B2420]">{pm.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod === 'UPI' && (
                    <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1] space-y-2">
                      <label className="text-xs font-semibold text-[#2B2420] block">Enter UPI ID</label>
                      <input
                        required
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="e.g. ananya@okicici"
                        className="w-full h-11 px-4 rounded-xl bg-white border border-[#DFD3C3] text-sm"
                      />
                    </div>
                  )}

                  {paymentMethod === 'Card' && (
                    <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1] grid grid-cols-2 gap-3">
                      <input
                        required
                        placeholder="Card Number (Demo)"
                        className="col-span-2 h-11 px-4 rounded-xl bg-white border border-[#DFD3C3] text-sm"
                      />
                      <input
                        required
                        placeholder="MM / YY"
                        className="h-11 px-4 rounded-xl bg-white border border-[#DFD3C3] text-sm"
                      />
                      <input
                        required
                        placeholder="CVV"
                        maxLength={4}
                        className="h-11 px-4 rounded-xl bg-white border border-[#DFD3C3] text-sm"
                      />
                    </div>
                  )}

                  {paymentMethod === 'NetBanking' && (
                    <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1]">
                      <select className="w-full h-11 px-4 rounded-xl bg-white border border-[#DFD3C3] text-sm">
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>State Bank of India</option>
                        <option>Axis Bank</option>
                        <option>Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 h-12 rounded-full border border-[#D7C3A8] text-xs font-semibold text-[#2B2420]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 h-12 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-sm font-semibold shadow-md transition-colors"
                    >
                      Place Simulated Order • {formatINR(cartGrandTotal)}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Sticky Price Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 bg-white rounded-3xl border border-[#E9DFD1] p-6 space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-[#2B2420]">Price Details</h3>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#6E635D]">Jewellery Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E635D]">Promo Discount</span>
                    <span className="text-[#2D7A4E]">- {formatINR(couponDiscount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E635D]">Transit Insurance & Shipping</span>
                    <span className="text-[#2D7A4E] font-semibold">FREE</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#E9DFD1] flex justify-between items-baseline">
                  <span className="font-serif text-xl font-semibold">Total Payable</span>
                  <span className="text-2xl font-bold text-[#832729]">{formatINR(cartGrandTotal)}</span>
                </div>
                <p className="text-[11px] text-[#6E635D] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#B68938] shrink-0" />
                  100% Certified Jewellery • Simulated Checkout Prototype
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
