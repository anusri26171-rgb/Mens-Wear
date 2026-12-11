import React from 'react';
import { Award, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { BrandLogosPair } from '../components/BrandLogos';
import { useStore } from '../context/StoreContext';

export default function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#0B0B0B] text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <BrandLogosPair theme="dark" size="md" onClick={() => navigate('home')} />
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase pt-2">
            More Than <span className="text-[#E50914] italic">Just Clothing</span>
          </h1>
          <p className="text-neutral-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Two distinct fashion philosophies under one roof: tailored modern elegance
            from BROZZO Men&apos;s Wear and fearless urban streetwear from GENZER Clothing Brand.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-[#171717]">
            <img
              src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1000&q=80"
              alt="BROZZO and GENZER Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E50914]">
              OUR STORY
            </span>
            <h2 className="font-display text-3xl font-bold text-[#0B0B0B]">
              Same Mindset. Different Energy.
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              BROZZO Men&apos;s Wear was born from the desire to give Indian men crisp,
              breathable tailoring—from boardroom Oxford shirts to tailored
              chinos and everyday jackets—without luxury markups.
            </p>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              GENZER Clothing Brand brings the raw pulse of street culture: 260 GSM
              oversized tees, utility cargos, and statement outerwear built to stand out.
            </p>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="px-6 py-3 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Award,
              title: 'Combed Cotton & Fine Linen',
              desc: 'Every garment is cut from pre-shrunk, enzyme-washed fabrics tested for breathability and durability.',
            },
            {
              icon: Sparkles,
              title: 'Dual-Brand Versatility',
              desc: 'Switch effortlessly between sharp smart-casual shirts, heavyweight hoodies, and weekend streetwear.',
            },
            {
              icon: ShieldCheck,
              title: 'Customer-First Promise',
              desc: 'Free shipping above ₹1,999, 7-day easy returns, and responsive support.',
            },
          ].map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="bg-[#F3F3F3] rounded-2xl p-6 border border-neutral-200 space-y-3"
              >
                <div className="w-11 h-11 rounded-lg bg-[#0B0B0B] text-white flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#E50914]" />
                </div>
                <h3 className="text-lg font-bold text-[#0B0B0B]">{val.title}</h3>
                <p className="text-sm text-[#777777] leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
