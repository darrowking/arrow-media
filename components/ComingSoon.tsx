"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";

export default function ComingSoon() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-deep-blue via-deep-blue-light/20 to-deep-blue" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gold/[0.04] rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-gold" />
              <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">
                Coming Soon
              </span>
              <Sparkles className="w-5 h-5 text-gold" />
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Arrow{" "}
              <span className="text-gold italic font-normal">Events</span>
            </h2>

            <p className="text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Luxury LED Walls, Club Events & Corporate Production. We&apos;re
              expanding our services to bring you even more unforgettable
              experiences.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {["LED Walls", "Club Events", "Corporate Production", "Stage Design"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full text-xs tracking-wider uppercase text-gold/70 border border-gold/15 bg-gold/5"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
