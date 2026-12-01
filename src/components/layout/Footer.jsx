import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z',
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    path: 'M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81zM10 15.11V8.89L15.4 12 10 15.11z',
  },
  {
    label: 'X',
    href: 'https://x.com',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
];

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address', 'info');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to Kanika Privé updates!');
  };

  return (
    <footer className="bg-[#231917] text-[#EDE4D8] border-t border-[#3B2C28]">
      {/* Newsletter Strip */}
      <div className="border-b border-[#3B2C28] bg-[#2C1F1C]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF63] font-semibold mb-1.5">
              Kanika Privé Circle
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white">
              Receive Early Access to Bridal & Festive Edits
            </h3>
            <p className="text-sm text-[#CBBFB2] mt-1">
              Curated previews of limited-edition collections, gold rate alerts, and private trunk show invitations.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 min-w-[300px] lg:min-w-[440px]">
            {subscribed ? (
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#3A2B27] border border-[#B68938]/40 text-sm text-[#F3E8D6]">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF63] shrink-0" />
                <span>Thank you for joining Kanika Privé. Welcome privileges await in your inbox.</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 h-12 px-5 rounded-full bg-[#1C1311] border border-[#4E3C37] text-sm text-white placeholder:text-[#9D8F84] focus:outline-none focus:border-[#D4AF63]"
                />
                <button
                  type="submit"
                  className="h-12 px-7 rounded-full bg-[#B68938] hover:bg-[#C99B45] text-[#1D1512] font-semibold text-sm transition-colors shrink-0"
                >
                  Subscribe
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="inline-flex flex-col leading-none">
            <span className="font-serif text-3xl font-semibold tracking-[0.16em] text-[#F3E8D6]">
              KANIKA
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF63] mt-1">
              Heritage Indian Fine Jewellery
            </span>
          </Link>
          <p className="text-sm text-[#BFB3A7] leading-relaxed max-w-md">
            Crafted with reverence for Indian artistry and modern sensibility. Every Kanika creation is BIS HUID hallmarked, IGI diamond certified, and backed by transparent pricing and lifetime exchange assurance.
          </p>
          <div className="space-y-2 text-xs text-[#D6C9BC] pt-2">
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D4AF63]" /> Concierge: 1800-266-0123 (Toll Free, 9 AM – 9 PM)
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#D4AF63]" /> concierge@kanikajewellery.in
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF63]" /> Flagship Atelier: Kala Ghoda, Fort, Mumbai
            </p>
          </div>
          <div className="flex items-center gap-3 pt-2">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.label}
                className="w-9 h-9 rounded-full border border-[#4E3C37] flex items-center justify-center text-[#DFD2C4] hover:border-[#D4AF63] hover:text-[#D4AF63] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d={soc.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63] mb-4">
            Useful Links
          </h4>
          <ul className="space-y-2.5 text-sm text-[#CFC2B4]">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/stores" className="hover:text-white transition-colors">Find a Store</Link></li>
            <li><Link to="/appointments" className="hover:text-white transition-colors">Book an Appointment</Link></li>
            <li><Link to="/gold-exchange" className="hover:text-white transition-colors">Gold Exchange Programme</Link></li>
            <li><Link to="/care-guide" className="hover:text-white transition-colors">Jewellery Care Guide</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63] mb-4">
            Customer Support
          </h4>
          <ul className="space-y-2.5 text-sm text-[#CFC2B4]">
            <li><Link to="/track-order" className="hover:text-white transition-colors">Track Your Order</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQs & Help</Link></li>
            <li><Link to="/shipping-returns" className="hover:text-white transition-colors">Shipping Information</Link></li>
            <li><Link to="/shipping-returns" className="hover:text-white transition-colors">15-Day Return Policy</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Shop Collections */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63] mb-4">
            Collections & Edit
          </h4>
          <ul className="space-y-2.5 text-sm text-[#CFC2B4]">
            <li><Link to="/collections/aarohi-bridal" className="hover:text-white transition-colors">Aarohi Bridal</Link></li>
            <li><Link to="/collections/noor-diamond" className="hover:text-white transition-colors">Noor Diamond</Link></li>
            <li><Link to="/collections/veda-temple" className="hover:text-white transition-colors">Veda Temple</Link></li>
            <li><Link to="/collections/aanya-daily" className="hover:text-white transition-colors">Aanya Daily Wear</Link></li>
            <li><Link to="/shop/mangalsutra" className="hover:text-white transition-colors">Modern Mangalsutras</Link></li>
            <li><Link to="/shop/coins" className="hover:text-white transition-colors">24KT Gold Coins</Link></li>
          </ul>
        </div>
      </div>

      {/* Payment Methods & Copyright */}
      <div className="border-t border-[#3B2C28] bg-[#1C1412]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-[#BFB3A7]">
            <span className="flex items-center gap-1 text-[#D4AF63] font-medium mr-2">
              <ShieldCheck className="w-4 h-4" /> 100% Secure Payments:
            </span>
            {['UPI', 'VISA', 'Mastercard', 'RuPay', 'NetBanking', 'Cash on Delivery'].map((pm) => (
              <span
                key={pm}
                className="px-2.5 py-1 rounded bg-[#2B201D] border border-[#44342F] text-[#DFD2C4] font-medium"
              >
                {pm}
              </span>
            ))}
          </div>
          <p className="text-xs text-[#9D8F84] text-center">
            © {CURRENT_YEAR} Kanika Fine Jewellery Pvt. Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
