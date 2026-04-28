"use client";

import { motion } from "framer-motion";
import { Play, MessageCircle } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image (Video placeholder — replace with <video> for real footage) */}
      <div className="absolute inset-0">
        <Image
          src="/images/wedding-hero.png"
          alt="Cinematic wedding background"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-deep-blue/80 via-deep-blue/50 to-deep-blue/90" />
        {/* Animated grain texture overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1Ii8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIi8+PC9zdmc+')]" />
      </div>

      {/* Floating gold particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold/30 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              bottom: "-5%",
              animation: `float ${8 + i * 2}s linear infinite`,
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Small tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-1.5 text-xs tracking-[0.4em] uppercase text-gold border border-gold/30 rounded-full bg-gold/5 backdrop-blur-sm">
            Premium Wedding & Event Production
          </span>
        </motion.div>

        {/* Logo and Main title with gold shimmer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col items-center justify-center gap-4 mb-6"
        >
          <img
            src="/images/logo.png"
            alt="Arrow Media Logo"
            className="w-32 sm:w-40 md:w-48 lg:w-56 h-auto drop-shadow-[0_0_25px_rgba(201,168,76,0.4)]"
          />
          <h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl gold-shimmer"
            style={{ fontFamily: "var(--font-signature)", lineHeight: "1.2" }}
          >
            Arrow Media
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg sm:text-xl md:text-2xl text-white/70 font-light tracking-wide max-w-2xl mx-auto mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Capturing Your Unforgettable Moments, Perfectly Framed.
          <br />
          <span className="text-gold/90 text-base sm:text-lg italic mt-2 inline-block">100% In-house Production — Shooting, Editing, Everything.</span>
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-10"
        />

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          {/* Primary CTA */}
          <a
            href="https://wa.me/917871843156?text=Hi%2C%20I%27d%20like%20to%20book%20Arrow%20Media%20for%20my%20event."
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-gold text-deep-blue font-semibold text-sm tracking-wider uppercase rounded-full overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-gold/30 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Book via WhatsApp
            </span>
            <div className="absolute inset-0 bg-gold-light transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
          </a>

          {/* Secondary CTA */}
          <a
            href="#packages"
            className="group flex items-center gap-3 px-8 py-4 text-white/90 text-sm tracking-wider uppercase rounded-full border border-white/20 hover:border-gold/50 backdrop-blur-sm transition-all duration-500 hover:bg-gold/5"
          >
            <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-gold/50 group-hover:bg-gold/10 transition-all duration-500">
              <Play className="w-4 h-4 ml-0.5" />
            </div>
            View Packages
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 bg-gold/60 rounded-full" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
