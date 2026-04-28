"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MapPin, ArrowUp } from "lucide-react";

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative pt-24 pb-8 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-deep-blue to-[#060e1a]" />

      {/* Gold divider */}
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6 flex flex-col items-start gap-4">
              <img
                src="/images/logo.png"
                alt="Arrow Media Logo"
                className="w-24 h-auto drop-shadow-[0_0_10px_rgba(201,168,76,0.3)]"
              />
              <h3
                className="text-4xl gold-shimmer"
                style={{ fontFamily: "var(--font-signature)" }}
              >
                Arrow Media
              </h3>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Premium wedding & event photography, cinematic videography, and
              luxury production services across Tamil Nadu.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.youtube.com/@arrowmediatn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-gold/30 hover:text-gold transition-all duration-300"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-gold/30 hover:text-gold transition-all duration-300"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-white/80 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Packages", href: "#packages" },
                { label: "Book Now", href: "#booking" },
                { label: "Testimonials", href: "#testimonials" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-white/80 mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+917871843156"
                  className="flex items-center gap-3 text-white/40 text-sm hover:text-gold transition-colors group"
                >
                  <Phone className="w-4 h-4 text-gold/50 group-hover:text-gold" />
                  +91 78718 43156
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@arrowmediatn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/40 text-sm hover:text-gold transition-colors group"
                >
                  <YoutubeIcon className="w-4 h-4 text-gold/50 group-hover:text-gold" />
                  Arrow Media TN
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/40 text-sm">
                <MapPin className="w-4 h-4 text-gold/50 shrink-0 mt-0.5" />
                <a href="https://maps.app.goo.gl/gcK8s3irUtHZiU2u8" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  Arrow Media Studio,<br />Tamil Nadu, India
                </a>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div>
            <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-white/80 mb-6">
              Find Us
            </h4>
            <div className="rounded-xl overflow-hidden border border-white/10 h-[180px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.123456!2d78.1!3d11.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAwJzAwLjAiTiA3OMKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Arrow Media Location"
              />
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Arrow Media. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold/30 hover:text-gold transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
