"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Play, ExternalLink } from "lucide-react";

/*
 * ═══════════════════════════════════════════════════════════════
 * PORTFOLIO COMPONENT — Masonry Gallery
 * ═══════════════════════════════════════════════════════════════
 *
 * FUTURE API INTEGRATION POINTS:
 *
 * 1. YouTube Data API v3:
 *    - Replace the `portfolioItems` array with data fetched from:
 *      GET https://www.googleapis.com/youtube/v3/search?channelId=YOUR_CHANNEL_ID&type=video&order=date&maxResults=12&key=YOUR_API_KEY
 *    - Map response items to the PortfolioItem interface
 *    - Use video.snippet.thumbnails.high.url for thumbnail
 *    - Use video.id.videoId for the YouTube link
 *
 * 2. Instagram Graph API:
 *    - Fetch recent media from:
 *      GET https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&access_token=YOUR_TOKEN
 *    - Filter for VIDEO and IMAGE types
 *    - Map to PortfolioItem interface
 *
 * 3. Implementation Example:
 *    async function fetchPortfolioItems(): Promise<PortfolioItem[]> {
 *      const [ytRes, igRes] = await Promise.all([
 *        fetch(`/api/youtube?limit=6`),
 *        fetch(`/api/instagram?limit=6`)
 *      ]);
 *      const ytData = await ytRes.json();
 *      const igData = await igRes.json();
 *      return [...mapYouTubeItems(ytData), ...mapInstagramItems(igData)];
 *    }
 * ═══════════════════════════════════════════════════════════════
 */

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  type: "video" | "image";
  link?: string;
  span?: "tall" | "wide" | "normal";
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Grand Wedding Ceremony",
    category: "Wedding",
    thumbnail: "/images/wedding-hero.png",
    type: "video",
    link: "https://www.youtube.com/@arrowmediatn",
    span: "tall",
  },
  {
    id: "2",
    title: "Intimate Couple Moments",
    category: "Wedding",
    thumbnail: "/images/wedding-detail.png",
    type: "image",
    span: "normal",
  },
  {
    id: "3",
    title: "Temple Festival Coverage",
    category: "Temple",
    thumbnail: "/images/temple-festival.png",
    type: "video",
    link: "https://www.youtube.com/@arrowmediatn",
    span: "wide",
  },
  {
    id: "4",
    title: "Corporate Event Production",
    category: "Corporate",
    thumbnail: "/images/corporate-event.png",
    type: "video",
    span: "normal",
  },
  {
    id: "5",
    title: "Aerial Drone Perspectives",
    category: "Drone",
    thumbnail: "/images/drone-aerial.png",
    type: "video",
    span: "tall",
  },
  {
    id: "6",
    title: "Birthday & Special Moments",
    category: "Special",
    thumbnail: "/images/birthday-celebration.png",
    type: "image",
    span: "normal",
  },
];

function PortfolioCard({ item, index }: { item: PortfolioItem; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const spanClass =
    item.span === "tall"
      ? "row-span-2"
      : item.span === "wide"
      ? "md:col-span-2"
      : "";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${spanClass}`}
    >
      <div className={`relative ${item.span === "tall" ? "h-[500px]" : "h-[250px] sm:h-[300px]"} w-full`}>
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/90 via-deep-blue/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Play button for videos */}
        {item.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center backdrop-blur-sm group-hover:bg-gold/30 group-hover:scale-110 transition-all duration-500">
              <Play className="w-6 h-6 text-gold ml-0.5" />
            </div>
          </div>
        )}

        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">{item.category}</span>
          <h3 className="text-white font-semibold mt-1 text-lg" style={{ fontFamily: "var(--font-playfair)" }}>{item.title}</h3>
          {item.link && (
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold/70 text-xs mt-2 hover:text-gold transition-colors">
              View <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>

      {/* Hover border */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-gold/20 transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="relative py-24 sm:py-32" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-deep-blue via-deep-blue-light/30 to-deep-blue" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Our Work</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
            Featured <span className="text-gold italic font-normal">Portfolio</span>
          </h2>
          <div className="mt-6 w-20 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
          {portfolioItems.map((item, i) => (
            <PortfolioCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* YouTube CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.5 }} className="mt-12 text-center">
          <a
            href="https://www.youtube.com/@arrowmediatn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-gold/30 rounded-full text-gold text-sm tracking-wider uppercase hover:bg-gold/10 transition-all duration-300"
          >
            <Play className="w-5 h-5" />
            Watch More on YouTube
          </a>
        </motion.div>
      </div>
    </section>
  );
}
