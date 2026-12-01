import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import QuickViewModal from './components/common/QuickViewModal';
import ToastNotification from './components/common/ToastNotification';

import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import AuthPage from './pages/AuthPage';
import AccountPage from './pages/AccountPage';
import CheckoutPage from './pages/CheckoutPage';
import StoresPage from './pages/StoresPage';
import AppointmentsPage from './pages/AppointmentsPage';
import GoldExchangePage from './pages/GoldExchangePage';
import TrackOrderPage from './pages/TrackOrderPage';
import CareGuidePage from './pages/CareGuidePage';
import { AboutPage, ContactPage, FaqPage, PolicyPage } from './pages/InfoPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const SHIPPING_SECTIONS = [
  [
    'Complimentary Insured Delivery Across India',
    'Every Kanika order is shipped free of charge via armoured vault logistics (BlueDart / Sequel) with 100% transit insurance until signed with OTP verification.',
  ],
  [
    '15-Day Hassle-Free Returns',
    'If you are not delighted with your creation, return it unworn in original packaging with intact BIS/IGI certificates within 15 days for a full refund.',
  ],
  [
    'Lifetime Exchange & Buyback',
    'Upgrade your gold or diamond jewellery at any Kanika boutique across India at 100% prevailing gold rate and 90% diamond value.',
  ],
];

const PRIVACY_SECTIONS = [
  [
    'Data Stewardship',
    'Kanika Fine Jewellery Pvt. Ltd. collects only the contact, delivery, and billing details required to fulfil insured shipments and issue BIS/IGI certification invoices.',
  ],
  [
    'Local Storage Preferences',
    'This storefront prototype saves your shopping bag, wishlist, and simulated session locally in your browser storage for seamless continuity.',
  ],
];

const TERMS_SECTIONS = [
  [
    'Pricing & Purity',
    'All prices displayed in Indian Rupees (₹) are inclusive of 3% GST and correspond to verified net gold weight and diamond carat specifications.',
  ],
  [
    'Order Verification',
    'For high-value vault dispatches above ₹2,00,000, PAN verification and OTP doorstep confirmation apply as per statutory Indian bullion regulations.',
  ],
];

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#2B2420]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ProductListingPage />} />
              <Route path="/shop/:category" element={<ProductListingPage />} />
              <Route path="/collections/:collection" element={<ProductListingPage />} />
              <Route path="/search" element={<ProductListingPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/signup" element={<AuthPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/stores" element={<StoresPage />} />
              <Route path="/appointments" element={<AppointmentsPage />} />
              <Route path="/gold-exchange" element={<GoldExchangePage />} />
              <Route path="/track-order" element={<TrackOrderPage />} />
              <Route path="/care-guide" element={<CareGuidePage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="/shipping-returns"
                element={<PolicyPage title="Shipping & Return Policy" sections={SHIPPING_SECTIONS} />}
              />
              <Route
                path="/privacy-policy"
                element={<PolicyPage title="Privacy Policy" sections={PRIVACY_SECTIONS} />}
              />
              <Route
                path="/terms"
                element={<PolicyPage title="Terms & Conditions" sections={TERMS_SECTIONS} />}
              />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <QuickViewModal />
          <ToastNotification />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
