import { useState } from 'react';
import { Calendar, Video, Store, CheckCircle2 } from 'lucide-react';
import { STORES } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

export default function AppointmentsPage() {
  const { bookAppointment, user } = useStore();
  const [mode, setMode] = useState('In-Store Boutique Visit');
  const [store, setStore] = useState(STORES[0].name);
  const [date, setDate] = useState('2026-12-08');
  const [slot, setSlot] = useState('11:30 AM');
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [interest, setInterest] = useState('Bridal & Wedding Sets');
  const [confirmed, setConfirmed] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = bookAppointment({
      mode,
      store: mode === 'In-Store Boutique Visit' ? store : 'Live HD Video Concierge',
      date,
      slot,
      name,
      phone,
      interest,
    });
    setConfirmed(record);
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 px-4 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B68938]">
            Personalized Jewellery Styling
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2B2420] mt-2">
            Book an Appointment
          </h1>
          <p className="text-sm sm:text-base text-[#6E635D] mt-2">
            Experience unhurried 1-on-1 consultations in our private bridal lounges or via live HD video call.
          </p>
        </div>

        {confirmed ? (
          <div className="bg-white rounded-3xl border border-[#E9DFD1] p-10 text-center space-y-4 shadow-sm">
            <div className="w-14 h-14 rounded-full bg-[#EDF7F1] text-[#2D7A4E] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#2B2420]">Appointment Confirmed</h2>
            <p className="text-sm text-[#6E635D]">
              Reference <strong className="text-[#2B2420]">{confirmed.id}</strong> — Our master stylist will welcome you on{' '}
              <strong>{confirmed.date}</strong> at <strong>{confirmed.slot}</strong> ({confirmed.store}).
            </p>
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="px-7 py-3 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider"
            >
              Book Another Session
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-10 space-y-6 shadow-sm">
            {/* Mode Switcher */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#5B4F49] block mb-3">
                Choose Consultation Mode
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'In-Store Boutique Visit', icon: Store, desc: 'Private viewing at a Kanika flagship boutique' },
                  { id: 'Live Video Consultation', icon: Video, desc: 'High-definition showcase from home' },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = mode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMode(opt.id)}
                      className={`p-4 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${
                        active ? 'border-[#832729] bg-[#FAF6F0]' : 'border-[#E9DFD1]'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mt-0.5 ${active ? 'text-[#832729]' : 'text-[#6E635D]'}`} />
                      <div>
                        <p className="font-semibold text-sm text-[#2B2420]">{opt.id}</p>
                        <p className="text-xs text-[#6E635D] mt-0.5">{opt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {mode === 'In-Store Boutique Visit' && (
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#5B4F49] block mb-1.5">
                  Select Boutique
                </label>
                <select
                  value={store}
                  onChange={(e) => setStore(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                >
                  {STORES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.city} — {s.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#5B4F49] block mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#5B4F49] block mb-1.5">
                  Time Slot
                </label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                >
                  {['11:30 AM', '01:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#5B4F49] block mb-1.5">
                  Your Full Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#5B4F49] block mb-1.5">
                  Mobile Number
                </label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#5B4F49] block mb-1.5">
                Jewellery Interest
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
              >
                <option>Bridal & Wedding Sets</option>
                <option>IGI Solitaires & Engagement Rings</option>
                <option>Veda Temple & Heritage Gold</option>
                <option>Daily Wear & Office Jewellery</option>
                <option>Old Gold Exchange Valuation</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Calendar className="w-4 h-4" /> Confirm Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
