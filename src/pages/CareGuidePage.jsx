import { Sparkles, Droplets, Archive, ShieldCheck } from 'lucide-react';

const CARE_GUIDES = [
  {
    icon: Sparkles,
    title: '22KT & 18KT Gold Jewellery',
    tips: [
      'Put on your gold jewellery after applying perfumes, hairspray, and lotions.',
      'Soak gently in lukewarm water with two drops of mild liquid soap for 10 minutes, then pat dry with a lint-free chamois cloth.',
      'Avoid wearing pure 22KT gold bangles during heavy gym workouts or chlorine swimming.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Diamond & Solitaire Creations',
    tips: [
      'Natural diamonds attract skin oils; a quick soft-brush clean once a month restores maximum fire and brilliance.',
      'Store diamond pieces in individual velvet compartments so facets do not scratch softer metals or pearls.',
      'Visit any Kanika boutique annually for complimentary ultrasonic cleaning and prong tightness inspection.',
    ],
  },
  {
    icon: Droplets,
    title: 'Kundan Polki & Pearls',
    tips: [
      'Never immerse Jadau Kundan Polki jewellery in water or ultrasonic cleaners, as moisture affects lac and foil backing.',
      'Wipe pearls gently with a dry soft muslin cloth after wear.',
      'Store Kundan and pearl sets flat inside airtight acid-free tissue pouches.',
    ],
  },
  {
    icon: Archive,
    title: 'Travel & Vault Storage',
    tips: [
      'Always keep chains and mangalsutras clasped flat to avoid tangling.',
      'Keep your BIS HUID certificates and IGI diamond dossiers in a cool dry folder.',
    ],
  },
];

export default function CareGuidePage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 px-4 lg:px-8">
      <div className="max-w-[1200px] mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B68938]">
            Preserve Every Heirloom
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2B2420] mt-2">
            Jewellery Care & Sizing Guide
          </h1>
          <p className="text-sm sm:text-base text-[#6E635D] mt-2">
            Simple rituals to keep your gold, diamonds, and polki heirlooms radiant for generations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CARE_GUIDES.map((g) => {
            const Icon = g.icon;
            return (
              <div key={g.title} className="bg-white rounded-3xl border border-[#E9DFD1] p-7 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF6F0] text-[#832729] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#2B2420]">{g.title}</h2>
                <ul className="space-y-2.5 text-sm text-[#5B4F49] leading-relaxed">
                  {g.tips.map((tip) => (
                    <li key={tip}>• {tip}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Standard Indian Ring & Bangle Size Table */}
        <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#2B2420] mb-4">
            Standard Indian Bangle & Ring Size Reference
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF6F0] text-[#832729]">
                  <th className="p-3 rounded-tl-xl">Indian Bangle Size</th>
                  <th className="p-3">Inner Diameter (mm)</th>
                  <th className="p-3">Indian Ring Size</th>
                  <th className="p-3 rounded-tr-xl">Inner Circumference (mm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE6D8]">
                <tr><td className="p-3">2.2 (XS)</td><td className="p-3">54.0 mm</td><td className="p-3">10</td><td className="p-3">50.0 mm</td></tr>
                <tr><td className="p-3">2.4 (S)</td><td className="p-3">57.2 mm</td><td className="p-3">12</td><td className="p-3">51.9 mm</td></tr>
                <tr><td className="p-3">2.6 (M)</td><td className="p-3">60.3 mm</td><td className="p-3">14</td><td className="p-3">54.4 mm</td></tr>
                <tr><td className="p-3">2.8 (L)</td><td className="p-3">63.5 mm</td><td className="p-3">16</td><td className="p-3">56.3 mm</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
