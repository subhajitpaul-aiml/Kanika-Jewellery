import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  Plus,
  ShoppingBag,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function AccountPage() {
  const navigate = useNavigate();
  const {
    user,
    loginUser,
    logoutUser,
    orders,
    wishlistProducts,
    moveWishlistToCart,
    addresses,
    addAddress,
    appointments,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState('profile');
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    name: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
    type: 'Home',
  });
  const [settingsForm, setSettingsForm] = useState({
    name: user?.name || 'Ananya Sharma',
    email: user?.email || 'ananya.sharma@example.in',
    phone: user?.phone || '+91 98204 51234',
    goldAlerts: true,
    whatsappUpdates: true,
  });

  if (!user) {
    return (
      <div className="bg-[#FDFBF7] min-h-[70vh] py-16 px-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl border border-[#E9DFD1] p-10 text-center max-w-md w-full">
          <div className="w-16 h-16 rounded-full bg-[#FAF6F0] text-[#832729] flex items-center justify-center mx-auto mb-4">
            <User className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">Sign In to Your Account</h1>
          <p className="text-sm text-[#6E635D] mt-2">
            Access your orders, saved addresses, wishlist, and private styling appointments.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/login"
              className="h-12 rounded-full bg-[#832729] text-white text-sm font-semibold flex items-center justify-center"
            >
              Sign In / Verify via OTP
            </Link>
            <button
              type="button"
              onClick={() =>
                loginUser({
                  name: 'Ananya Sharma',
                  email: 'ananya.sharma@example.in',
                  phone: '+91 98204 51234',
                  memberSince: 'Nov 2024',
                  tier: 'Kanika Privé Gold',
                })
              }
              className="h-11 rounded-full border border-[#D7C3A8] text-xs font-semibold text-[#2B2420] hover:border-[#832729]"
            >
              Quick Demo Sign-In (Ananya Sharma)
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveAddress = (e) => {
    e.preventDefault();
    addAddress(newAddr);
    setNewAddr({ name: '', phone: '', line1: '', city: '', state: '', pincode: '', type: 'Home' });
    setShowAddrForm(false);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    loginUser({ ...user, name: settingsForm.name, email: settingsForm.email, phone: settingsForm.phone });
    showToast('Account settings updated');
  };

  const navItems = [
    { id: 'profile', label: 'Profile Dashboard', icon: User },
    { id: 'orders', label: `My Orders (${orders.length})`, icon: Package },
    { id: 'wishlist', label: `My Wishlist (${wishlistProducts.length})`, icon: Heart },
    { id: 'addresses', label: `Saved Addresses (${addresses.length})`, icon: MapPin },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  return (
    <div className="bg-[#FDFBF7] min-h-[80vh] py-10 px-4 lg:px-8">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6 space-y-6">
            <div className="flex items-center gap-3.5 pb-5 border-b border-[#EFE6D8]">
              <div className="w-12 h-12 rounded-full bg-[#832729] text-[#F3E8D6] font-serif text-xl font-bold flex items-center justify-center">
                {user.name[0]}
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-xl font-semibold text-[#2B2420] truncate">{user.name}</h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B68938]">
                  <Sparkles className="w-3 h-3" /> {user.tier || 'Kanika Privé'}
                </span>
              </div>
            </div>

            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active ? 'bg-[#832729] text-white' : 'text-[#4A3F39] hover:bg-[#FAF6F0]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  navigate('/');
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#832729] hover:bg-[#FAF6F0] transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8">
                <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">
                  Namaste, {user.name.split(' ')[0]}
                </h1>
                <p className="text-sm text-[#6E635D] mt-1">
                  Member since {user.memberSince} • {user.email} • {user.phone}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                  <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1]">
                    <p className="text-xs text-[#7B6E66]">Total Orders</p>
                    <p className="font-serif text-3xl font-bold text-[#832729] mt-1">{orders.length}</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1]">
                    <p className="text-xs text-[#7B6E66]">Saved Wishlist</p>
                    <p className="font-serif text-3xl font-bold text-[#832729] mt-1">{wishlistProducts.length}</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1]">
                    <p className="text-xs text-[#7B6E66]">Styling Appointments</p>
                    <p className="font-serif text-3xl font-bold text-[#832729] mt-1">{appointments.length}</p>
                  </div>
                </div>
              </div>

              {appointments.length > 0 && (
                <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#2B2420] mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#832729]" /> Upcoming Appointments
                  </h3>
                  <div className="space-y-3">
                    {appointments.map((apt) => (
                      <div key={apt.id} className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1] flex justify-between text-sm">
                        <div>
                          <p className="font-semibold text-[#2B2420]">{apt.mode} — {apt.store || 'Video Concierge'}</p>
                          <p className="text-xs text-[#6E635D]">{apt.date} at {apt.slot}</p>
                        </div>
                        <span className="text-xs font-semibold text-[#2D7A4E]">{apt.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">My Orders</h1>
              {orders.map((ord) => (
                <div key={ord.id} className="bg-white rounded-3xl border border-[#E9DFD1] p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFE6D8] text-sm">
                    <div>
                      <p className="font-semibold text-[#2B2420]">Order #{ord.id}</p>
                      <p className="text-xs text-[#6E635D]">Placed on {ord.date} • {ord.paymentMethod}</p>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 rounded-full bg-[#EDF7F1] text-[#2D7A4E] text-xs font-semibold">
                        {ord.status}
                      </span>
                      <p className="font-bold text-[#2B2420] mt-1">{formatINR(ord.total)}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {ord.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover border border-[#E9DFD1]"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-sm text-[#2B2420]">{item.name}</p>
                          <p className="text-xs text-[#6E635D]">Size: {item.size} • Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-semibold">{formatINR(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-[#F4EDE3] flex justify-between items-center text-xs">
                    <span className="text-[#6E635D]">Shipped to: {ord.address}</span>
                    <Link to={`/track-order?id=${ord.id}`} className="font-semibold text-[#832729] hover:underline">
                      Track Shipment
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">My Wishlist</h1>
              {wishlistProducts.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#E9DFD1] p-10 text-center">
                  <p className="text-sm text-[#6E635D]">No saved items yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {wishlistProducts.map((p) => (
                    <div key={p.id} className="bg-white rounded-2xl border border-[#E9DFD1] overflow-hidden flex flex-col">
                      <Link to={`/product/${p.slug}`} className="aspect-square bg-[#FAF6F0]">
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <p className="font-serif text-lg font-semibold text-[#2B2420]">{p.name}</p>
                          <p className="text-sm font-bold text-[#832729] mt-1">{formatINR(p.price)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => moveWishlistToCart(p)}
                          className="w-full h-10 rounded-full bg-[#832729] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" /> Move to Bag
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">Saved Addresses</h1>
                <button
                  type="button"
                  onClick={() => setShowAddrForm((s) => !s)}
                  className="px-4 py-2 rounded-full bg-[#832729] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Address
                </button>
              </div>

              {showAddrForm && (
                <form onSubmit={handleSaveAddress} className="bg-white rounded-3xl border border-[#E9DFD1] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Recipient Name"
                    value={newAddr.name}
                    onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
                    className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                  />
                  <input
                    required
                    placeholder="Phone Number"
                    value={newAddr.phone}
                    onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                    className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                  />
                  <input
                    required
                    placeholder="Street Address / Apartment"
                    value={newAddr.line1}
                    onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
                    className="sm:col-span-2 h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                  />
                  <input
                    required
                    placeholder="City"
                    value={newAddr.city}
                    onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                    className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      placeholder="State"
                      value={newAddr.state}
                      onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                      className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                    />
                    <input
                      required
                      maxLength={6}
                      placeholder="PIN Code"
                      value={newAddr.pincode}
                      onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                      className="h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="sm:col-span-2 h-11 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider"
                  >
                    Save Delivery Address
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div key={addr.id} className="bg-white rounded-2xl border border-[#E9DFD1] p-5 space-y-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8D6] text-[#832729] text-[10px] font-bold uppercase">
                      {addr.type}
                    </span>
                    <p className="font-semibold text-[#2B2420] pt-1">{addr.name}</p>
                    <p className="text-xs text-[#6E635D]">{addr.line1}</p>
                    <p className="text-xs text-[#6E635D]">
                      {addr.city}, {addr.state} — {addr.pincode}
                    </p>
                    <p className="text-xs text-[#2B2420] font-medium pt-1">{addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8 space-y-5">
              <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">Account Settings</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-[#6E635D] block mb-1">Full Name</label>
                  <input
                    value={settingsForm.name}
                    onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-[#6E635D] block mb-1">Email</label>
                  <input
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-[#6E635D] block mb-1">Mobile</label>
                  <input
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2.5 pt-2">
                <label className="flex items-center gap-2.5 text-sm text-[#2B2420]">
                  <input
                    type="checkbox"
                    checked={settingsForm.goldAlerts}
                    onChange={(e) => setSettingsForm({ ...settingsForm, goldAlerts: e.target.checked })}
                    className="accent-[#832729]"
                  />
                  Receive daily 22KT & 24KT gold rate alerts
                </label>
                <label className="flex items-center gap-2.5 text-sm text-[#2B2420]">
                  <input
                    type="checkbox"
                    checked={settingsForm.whatsappUpdates}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsappUpdates: e.target.checked })}
                    className="accent-[#832729]"
                  />
                  Enable WhatsApp insured shipment notifications
                </label>
              </div>
              <button
                type="submit"
                className="px-7 h-11 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Save Preferences
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
