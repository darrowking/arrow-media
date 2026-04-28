"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Star, Crown, Sparkles } from "lucide-react";
import { categories, PackageItem } from "./packageData";

function PackageCard({ pkg, index, categoryId }: { pkg: PackageItem; index: number; categoryId: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const tierStyles = {
    standard: { border: "border-white/10 hover:border-gold/30", bg: "bg-deep-blue-light/40" },
    premium: { border: "border-gold/20 hover:border-gold/50", bg: "bg-deep-blue-light/60" },
    luxury: { border: "border-gold/40 hover:border-gold/60", bg: "bg-gradient-to-b from-deep-blue-light/80 to-deep-blue-medium/40" },
  };

  const style = tierStyles[pkg.tier];
  const msg = `Hi, I'm interested in ${pkg.name} package (${pkg.price}) from the ${categoryId} category. Please share more details.`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      data-package={pkg.name}
      className={`relative group rounded-2xl p-6 sm:p-8 backdrop-blur-xl border transition-all duration-500 hover:shadow-xl hover:shadow-gold/5 hover:-translate-y-1 ${style.border} ${style.bg}`}
    >
      {pkg.featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs tracking-widest uppercase font-semibold rounded-full bg-gold text-deep-blue border border-gold flex items-center gap-1.5 z-10">
          <Star className="w-3 h-3" /> Most Popular
        </div>
      )}
      {pkg.tier === "luxury" && (
        <div className="absolute -top-3 right-6 w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
          <Crown className="w-4 h-4 text-gold" />
        </div>
      )}

      <div className="mb-4"><span className="text-3xl">{pkg.icon}</span></div>
      <h3 className="text-xl sm:text-2xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-playfair)" }}>{pkg.name}</h3>
      <p className="text-sm text-white/50 mb-4 leading-relaxed">{pkg.tagline}</p>

      <div className="mb-6">
        <span className={`text-3xl sm:text-4xl font-bold ${pkg.tier === "luxury" ? "gold-shimmer" : "text-gold"}`} style={{ fontFamily: "var(--font-playfair)" }}>{pkg.price}</span>
      </div>

      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-6" />

      <ul className="space-y-3 mb-8">
        {pkg.highlights.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <span className="text-white/70">{item}</span>
          </li>
        ))}
      </ul>

      <a
        href={`https://wa.me/917871843156?text=${encodeURIComponent(msg)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`block w-full text-center py-3.5 rounded-xl text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
          pkg.tier === "luxury"
            ? "bg-gold text-deep-blue hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
            : pkg.featured
            ? "bg-gold/10 text-gold border border-gold/30 hover:bg-gold hover:text-deep-blue"
            : "bg-white/5 text-white/80 border border-white/10 hover:border-gold/30 hover:text-gold"
        }`}
      >
        Book This Package
      </a>
    </motion.div>
  );
}

export default function Packages() {
  const [activeCategory, setActiveCategory] = useState("weddings");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const current = categories.find((c) => c.id === activeCategory)!;

  return (
    <section id="packages" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-deep-blue via-navy to-deep-blue" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/[0.02] rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Investment</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>Our <span className="text-gold italic font-normal">Packages</span></h2>
          <div className="mt-6 w-20 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-6 py-3 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 ${activeCategory === cat.id ? "bg-gold text-deep-blue shadow-lg shadow-gold/20" : "bg-white/5 text-white/60 border border-white/10 hover:border-gold/30 hover:text-gold"}`}>
              {cat.label}
            </button>
          ))}
        </motion.div>

        <p className="text-center text-white/50 text-sm sm:text-base mb-12 max-w-2xl mx-auto italic">{current.subtitle}</p>

        <div className={`grid gap-6 sm:gap-8 ${current.packages.length === 4 ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-4" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}>
          {current.packages.map((pkg, i) => (
            <PackageCard key={`${activeCategory}-${pkg.name}`} pkg={pkg} index={i} categoryId={activeCategory} />
          ))}
        </div>

        {current.disclaimer && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 text-center text-xs text-white/40 max-w-2xl mx-auto">⚠️ {current.disclaimer}</motion.p>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }} className="mt-16 glass rounded-2xl p-8 sm:p-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-gold" />
            <h3 className="text-xl sm:text-2xl font-bold text-gold" style={{ fontFamily: "var(--font-playfair)" }}>Special Launch Offers</h3>
            <Sparkles className="w-5 h-5 text-gold" />
          </div>
          <p className="text-white/60 text-sm max-w-xl mx-auto mb-1">Valid for bookings before <strong className="text-gold">December 2025</strong></p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Free Drone + Highlight", desc: "Free with The Glimpse package" },
              { label: "Free Instagram Reel", desc: "Dynamic short video for socials" },
              { label: "Fast Album Delivery", desc: "Album proof within 7 days" },
            ].map((o) => (
              <div key={o.label} className="bg-gold/5 border border-gold/15 rounded-xl p-4">
                <p className="text-gold text-sm font-semibold">{o.label}</p>
                <p className="text-white/50 text-xs mt-1">{o.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="text-white/30 text-xs">ℹ️ Travel fees may apply for locations outside base city. Raw/unedited files not included in any package.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
