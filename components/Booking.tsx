"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, MapPin, Clock, Camera, Video, Radio, Plane, BookOpen, Film, Send } from "lucide-react";

const eventTypes = ["Wedding", "Temple Festival", "Birthday", "Puberty Function", "Baby Shower", "Corporate Event", "Other"];
const addOns = [
  { id: "photo", label: "Photography", icon: Camera },
  { id: "video", label: "Videography", icon: Video },
  { id: "live", label: "Livestream", icon: Radio },
  { id: "drone", label: "Drone", icon: Plane },
  { id: "album", label: "Album", icon: BookOpen },
  { id: "reels", label: "Reels", icon: Film },
];

export default function Booking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [eventType, setEventType] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [hours, setHours] = useState(8);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["photo", "video"]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    const addOnLabels = selectedAddOns
      .map((id) => addOns.find((a) => a.id === id)?.label)
      .filter(Boolean)
      .join(", ");

    const message = [
      `Hi Arrow Media! I'd like to discuss booking:`,
      ``,
      `📋 Event Type: ${eventType || "Not specified"}`,
      `📅 Date: ${date || "Flexible"}`,
      `📍 Location: ${location || "Not specified"}`,
      `⏱️ Hours Needed: ${hours}`,
      `🎯 Services: ${addOnLabels || "Not specified"}`,
      ``,
      `Please share available packages and pricing!`,
    ].join("\n");

    window.open(
      `https://wa.me/917871843156?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section id="booking" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-deep-blue via-deep-blue-light/30 to-deep-blue" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Get Started</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
            Build Your <span className="text-gold italic font-normal">Package</span>
          </h2>
          <div className="mt-6 w-20 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
          <p className="mt-4 text-white/50 max-w-lg mx-auto">Tell us about your event and we&apos;ll create the perfect package for you.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-3xl p-8 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Event Type */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                <Calendar className="w-4 h-4 text-gold" /> Event Type
              </label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-deep-blue">Select event type...</option>
                {eventTypes.map((t) => (
                  <option key={t} value={t} className="bg-deep-blue">{t}</option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                <Calendar className="w-4 h-4 text-gold" /> Event Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors [color-scheme:dark]"
              />
            </div>

            {/* Location */}
            <div className="md:col-span-2">
              <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                <MapPin className="w-4 h-4 text-gold" /> Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your event venue or city"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>

            {/* Hours Slider */}
            <div className="md:col-span-2">
              <label className="flex items-center justify-between text-sm font-medium text-white/70 mb-4">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold" /> Hours Needed
                </span>
                <span className="text-gold font-bold text-lg">{hours} hrs</span>
              </label>
              <input
                type="range"
                min={2}
                max={24}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between mt-1 text-xs text-white/30">
                <span>2 hrs</span>
                <span>24 hrs</span>
              </div>
            </div>
          </div>

          {/* Add-Ons */}
          <div className="mt-8">
            <p className="text-sm font-medium text-white/70 mb-4">Services Needed</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {addOns.map((addon) => {
                const active = selectedAddOns.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddOn(addon.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      active
                        ? "bg-gold/15 border border-gold/40 text-gold"
                        : "bg-white/5 border border-white/10 text-white/50 hover:border-gold/20 hover:text-white/70"
                    }`}
                  >
                    <addon.icon className="w-4 h-4" />
                    {addon.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="mt-8 w-full flex items-center justify-center gap-3 py-4 bg-gold text-deep-blue font-semibold text-sm tracking-wider uppercase rounded-xl hover:bg-gold-light transition-all duration-300 hover:shadow-xl hover:shadow-gold/20"
          >
            <Send className="w-5 h-5" />
            Send to WhatsApp
          </button>
        </motion.div>
      </div>
    </section>
  );
}
