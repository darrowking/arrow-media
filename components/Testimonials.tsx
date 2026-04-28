"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, Award, Clock, Camera } from "lucide-react";

const trustMetrics = [
  { icon: Award, value: "100+", label: "Events Covered" },
  { icon: Clock, value: "7 Days", label: "Fast Delivery Promise" },
  { icon: Camera, value: "Multi-Cam", label: "Livestream Experts" },
];

const testimonials = [
  {
    name: "Priya & Karthik",
    event: "Wedding, Chennai",
    rating: 5,
    text: "Arrow Media captured our wedding beautifully. The cinematic highlight reel brought tears to our eyes. Every detail, every emotion — perfectly preserved forever.",
    avatar: "PK",
  },
  {
    name: "Murugan Temple Committee",
    event: "Thiruvizha, Madurai",
    rating: 5,
    text: "The multi-camera livestream allowed our devotees worldwide to witness the festival. Professional, respectful, and stunning coverage throughout.",
    avatar: "MT",
  },
  {
    name: "Deepa & Raj",
    event: "Reception, Coimbatore",
    rating: 5,
    text: "From the drone shots to the candid moments, everything was beyond our expectations. The album quality is phenomenal. Highly recommended!",
    avatar: "DR",
  },
  {
    name: "Lakshmi Narayanan",
    event: "Birthday Celebration",
    rating: 5,
    text: "We booked The Celebration package for my daughter's birthday. The photos were delivered quickly and the album design was elegant. Great value!",
    avatar: "LN",
  },
  {
    name: "Anitha & Senthil",
    event: "Wedding, Trichy",
    rating: 5,
    text: "The Legacy package was worth every rupee. The 360° booth was a hit with guests, and the behind-the-scenes edit is something we treasure.",
    avatar: "AS",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const next = () => { setCurrent((prev) => (prev + 1) % testimonials.length); setIsAutoPlaying(false); };
  const prev = () => { setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length); setIsAutoPlaying(false); };

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-deep-blue via-navy to-deep-blue" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Trust</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
            Why Choose <span className="text-gold italic font-normal">Us</span>
          </h2>
          <div className="mt-6 w-20 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </motion.div>

        {/* Trust Metrics */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          {trustMetrics.map((metric) => (
            <div key={metric.label} className="glass rounded-2xl p-8 text-center group hover:border-gold/30 transition-all duration-500">
              <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-all">
                <metric.icon className="w-6 h-6 text-gold" />
              </div>
              <div className="text-3xl font-bold text-gold mb-1" style={{ fontFamily: "var(--font-playfair)" }}>{metric.value}</div>
              <div className="text-sm text-white/50">{metric.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }} className="relative max-w-3xl mx-auto">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center min-h-[300px] flex flex-col items-center justify-center">
            <Quote className="w-10 h-10 text-gold/30 mb-6" />

            {/* Avatar */}
            <div className="w-16 h-16 rounded-full bg-gold/20 border-2 border-gold/40 flex items-center justify-center mb-6">
              <span className="text-gold font-bold text-lg">{testimonials[current].avatar}</span>
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold text-gold" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-white/80 text-lg leading-relaxed mb-6 italic max-w-xl" style={{ fontFamily: "var(--font-playfair)" }}>
              &ldquo;{testimonials[current].text}&rdquo;
            </p>

            {/* Name */}
            <p className="text-white font-semibold">{testimonials[current].name}</p>
            <p className="text-gold/60 text-sm">{testimonials[current].event}</p>

            {/* Google Review style tag */}
            <div className="mt-4 flex items-center gap-1.5 text-xs text-white/30">
              <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-[8px]">G</span>
              </div>
              Google Review
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold/30 hover:text-gold transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => { setCurrent(i); setIsAutoPlaying(false); }} className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-gold w-6" : "bg-white/20 hover:bg-white/40"}`} />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold/30 hover:text-gold transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
