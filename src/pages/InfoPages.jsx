import { useState } from 'react';
import { ChevronDown, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';
import { FAQS } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 px-4 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B68938]">Help Center</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2B2420] mt-2">
            Frequently Asked Questions
          </h1>
        </div>
        <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8 divide-y divide-[#EFE6D8]">
          {FAQS.map((f, i) => {
            const open = openIdx === i;
            return (
              <div key={f.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? -1 : i)}
                  className="w-full flex items-center justify-between text-left gap-4"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B68938] block">
                      {f.category}
                    </span>
                    <span className="font-medium text-base text-[#2B2420]">{f.q}</span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-[#832729] transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && <p className="text-sm text-[#6E635D] mt-2.5 leading-relaxed">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 px-4 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B68938]">Our Heritage</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2B2420] mt-2">
            Crafted with Reverence Since 1998
          </h1>
          <p className="text-sm sm:text-base text-[#6E635D] mt-3 leading-relaxed">
            Kanika Jewellery unites centuries-old Indian Karigar techniques — Jadau Kundan, Temple Nakshi, and Meenakari — with modern architectural precision, transparent pricing, and certified purity.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border border-[#E9DFD1] aspect-[16/9] max-h-[480px]">
          <img src="/images/hero-bridal.jpg" alt="Kanika Heritage Craftsmanship" className="w-full h-full object-cover" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ['400+ Master Karigars', 'Supporting artisanal families across Jaipur, Kolkata, Coimbatore, and Mumbai.'],
            ['100% BIS HUID & IGI', 'Every gold and diamond creation carries independently verifiable certification.'],
            ['Transparent Billing', 'Itemized gold weight, stone carat, and making charges disclosed before checkout.'],
          ].map(([title, desc]) => (
            <div key={title} className="bg-white rounded-3xl border border-[#E9DFD1] p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#832729]">{title}</h2>
              <p className="text-sm text-[#6E635D] mt-2 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Concierge inquiry received. We will respond within 2 hours.');
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 px-4 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B68938]">Kanika Concierge</p>
          <h1 className="font-serif text-4xl font-semibold text-[#2B2420]">Talk to an Expert</h1>
          <p className="text-sm text-[#6E635D] leading-relaxed">
            Whether you need guidance on solitaire clarity, bridal trousseau curation, or order tracking, our gemologists are ready to assist.
          </p>
          <div className="space-y-3 text-sm text-[#2B2420] pt-2">
            <p className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-[#832729]" /> 1800-266-0123 (Toll Free)</p>
            <p className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-[#832729]" /> concierge@kanikajewellery.in</p>
            <p className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-[#832729]" /> Kala Ghoda, Fort, Mumbai 400001</p>
          </div>
        </div>

        <div className="md:col-span-7 bg-white rounded-3xl border border-[#E9DFD1] p-7">
          {sent ? (
            <div className="text-center py-10 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#2D7A4E] mx-auto" />
              <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">Message Received</h2>
              <p className="text-sm text-[#6E635D]">Our senior jewellery advisor will reach out shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">Send a Message</h2>
              <input required placeholder="Full Name" className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm" />
              <input required type="email" placeholder="Email Address" className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm" />
              <input required placeholder="Mobile Number" className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm" />
              <textarea
                required
                rows={4}
                placeholder="How can our gemologists assist you?"
                className="w-full p-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
              />
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-sm font-semibold"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function PolicyPage({ title, sections }) {
  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 px-4 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#E9DFD1] p-8 sm:p-10 space-y-6">
        <h1 className="font-serif text-4xl font-semibold text-[#2B2420]">{title}</h1>
        <div className="space-y-5 text-sm text-[#4A3F39] leading-relaxed">
          {sections.map(([heading, body]) => (
            <div key={heading}>
              <h2 className="font-serif text-xl font-semibold text-[#832729] mb-1.5">{heading}</h2>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
