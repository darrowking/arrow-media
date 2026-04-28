"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import {
  Camera,
  Video,
  Landmark,
  Building2,
  MonitorPlay,
  PartyPopper,
  Plane,
  Film,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "Wedding Photography & Videography",
    description:
      "Cinematic storytelling that captures every emotion, every tear of joy, and every embrace with timeless elegance.",
    image: "/images/wedding-detail.png",
    featured: true,
  },
  {
    icon: Landmark,
    title: "Temple Festival Coverage",
    description:
      "Capturing the divine energy, rituals, and grandeur of kovil thiruvizha with reverence and artistry.",
    image: "/images/temple-festival.png",
    featured: false,
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description:
      "Professional multi-camera production for conferences, product launches, and corporate milestones.",
    image: "/images/corporate-event.png",
    featured: false,
  },
  {
    icon: Sparkles,
    title: "AI Pre & Post Wedding Magic",
    description:
      "Join us for a facial photoshoot in our studio, and we'll use advanced AI to craft magical pre-wedding and post-wedding portraits anywhere in the world.",
    image: "/images/wedding-hero.png",
    featured: false,
  },
  {
    icon: MonitorPlay,
    title: "Multi-Camera Livestreaming",
    description:
      "Broadcast your event to the world with professional-grade multi-camera live streaming and graphic overlays.",
    image: "/images/corporate-event.png",
    featured: false,
  },
  {
    icon: PartyPopper,
    title: "Special Functions",
    description:
      "Birthdays, puberty ceremonies, baby showers — every celebration deserves beautiful memories.",
    image: "/images/birthday-celebration.png",
    featured: false,
  },
  {
    icon: Plane,
    title: "Drone Coverage",
    description:
      "Breathtaking aerial perspectives that add a cinematic grandeur to your event footage.",
    image: "/images/drone-aerial.png",
    featured: false,
  },
  {
    icon: Film,
    title: "Video Editing",
    description:
      "Professional post-production with cinematic color grading, smooth transitions, and compelling narratives.",
    image: "/images/wedding-hero.png",
    featured: false,
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
        service.featured ? "md:col-span-2 md:row-span-2" : ""
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-blue via-deep-blue/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 flex flex-col justify-end p-6 sm:p-8 ${
          service.featured ? "min-h-[400px] md:min-h-[500px]" : "min-h-[280px]"
        }`}
      >
        {/* Icon */}
        <div className="mb-4 w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 group-hover:border-gold/40 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-gold/10">
          <service.icon className="w-5 h-5 text-gold" />
        </div>

        <h3
          className={`font-bold tracking-wide mb-2 text-white group-hover:text-gold transition-colors duration-300 ${
            service.featured ? "text-2xl sm:text-3xl" : "text-lg"
          }`}
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {service.title}
        </h3>

        <p
          className={`text-white/60 leading-relaxed group-hover:text-white/80 transition-colors duration-300 ${
            service.featured ? "text-base max-w-lg" : "text-sm"
          }`}
        >
          {service.description}
        </p>

        {/* Gold underline accent */}
        <div className="mt-4 w-0 h-[2px] bg-gradient-to-r from-gold to-gold-dark group-hover:w-16 transition-all duration-500" />
      </div>

      {/* Hover glow border */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-gold/20 transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-24 sm:py-32" ref={ref}>
      {/* Section background subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-blue via-deep-blue-light/50 to-deep-blue" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">
            Our Expertise
          </span>
          <h2
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-wide text-white"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What We{" "}
            <span className="text-gold italic font-normal">Create</span>
          </h2>
          <div className="mt-6 w-20 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
