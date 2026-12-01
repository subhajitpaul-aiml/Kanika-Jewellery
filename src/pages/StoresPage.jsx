import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Search, Calendar } from 'lucide-react';
import { STORES } from '../data/siteContent';

export default function StoresPage() {
  const [cityFilter, setCityFilter] = useState('All');
  const [query, setQuery] = useState('');

  const cities = ['All', ...STORES.map((s) => s.city)];

  const filteredStores = STORES.filter((st) => {
    if (cityFilter !== 'All' && st.city !== cityFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        st.city.toLowerCase().includes(q) ||
        st.name.toLowerCase().includes(q) ||
        st.address.toLowerCase().includes(q) ||
        st.pincodePrefix.includes(q)
      );
    }
    return true;
  });

  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 px-4 lg:px-8">
      <div className="max-w-[1320px] mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B68938]">
            Kanika Ateliers Across India
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2B2420] mt-2">
            Find a Kanika Boutique
          </h1>
          <p className="text-sm sm:text-base text-[#6E635D] mt-3">
            Visit our flagship stores for private bridal trials, German XRF Karatmeter gold purity checks, and bespoke consultations.
          </p>
        </div>

        {/* Search & City Filter Bar */}
        <div className="bg-white rounded-3xl border border-[#E9DFD1] p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#832729] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city, area, or PIN prefix (e.g. 400, Bandra, Jaipur)..."
              className="w-full h-11 pl-11 pr-4 rounded-full bg-[#FAF6F0] border border-[#E6DAC8] text-sm focus:outline-none focus:border-[#832729]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCityFilter(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  cityFilter === c
                    ? 'bg-[#832729] text-white border-[#832729]'
                    : 'bg-[#FAF6F0] text-[#2B2420] border-[#E6DAC8] hover:border-[#832729]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Store Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredStores.map((st) => (
            <div
              key={st.id}
              className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-[#B68938] transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#F3E8D6] text-[#832729] text-[11px] font-bold uppercase tracking-wider">
                    {st.city}
                  </span>
                  <span className="text-xs text-[#2D7A4E] font-medium">Open Today</span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">{st.name}</h2>
                <p className="text-sm text-[#5B4F49] flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#832729] shrink-0 mt-0.5" />
                  <span>{st.address}</span>
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-[#6E635D]">
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#B68938]" /> {st.phone}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#B68938]" /> {st.hours}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {st.services.map((srv) => (
                    <span
                      key={srv}
                      className="px-2.5 py-1 rounded-full bg-[#FAF6F0] border border-[#E9DFD1] text-[11px] text-[#4A3F39]"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2 border-t border-[#F1E9DD]">
                <Link
                  to="/appointments"
                  className="flex-1 h-10 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" /> Book Visit
                </Link>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(st.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 h-10 rounded-full border border-[#D7C3A8] hover:border-[#832729] text-xs font-semibold text-[#2B2420] flex items-center justify-center"
                >
                  Get Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
