export interface PackageItem {
  name: string;
  price: string;
  icon: string;
  tagline: string;
  highlights: string[];
  featured?: boolean;
  tier: "standard" | "premium" | "luxury";
}

export interface CategoryTab {
  id: string;
  label: string;
  subtitle: string;
  packages: PackageItem[];
  disclaimer?: string;
}

export const weddingPackages: PackageItem[] = [
  {
    name: "The Glimpse",
    price: "₹44,999",
    icon: "🌟",
    tagline: "Perfect for intimate weddings, engagements, or small functions.",
    tier: "standard",
    highlights: [
      "1-Day Coverage (Up to 8 hours)",
      "1 Photographer + 1 Videographer",
      "150+ High-Resolution Edited Photos",
      "Full Edited Event Video (USB)",
      "1 Outdoor Couple Photoshoot",
      "Save the Date Video",
      "Custom Digital Invitation Card",
      "Private Online Gallery",
      "1 Premium Photo Album",
      "1 Bride & Groom Photo Frame",
    ],
  },
  {
    name: "The Precision",
    price: "₹64,999",
    icon: "🌟",
    tagline: "Ideal for grander weddings & multi-day celebrations with cinematic flair.",
    tier: "premium",
    featured: true,
    highlights: [
      "All Glimpse Inclusions, PLUS:",
      "2-Day Coverage (Up to 8 hrs/day)",
      "Lead Photographer + Videographer + Candid Specialist",
      "250+ High-Resolution Edited Photos",
      "Instagram Story Video",
      "Cinematic Highlight Reel (3-5 min)",
      "Pre-Wedding Song Shoot & Edit",
      "Drone Coverage Included",
      "1 Premium Album + 1 Couple Album",
      "2 Complimentary Photo Frames",
    ],
  },
  {
    name: "The Legacy",
    price: "₹94,999",
    icon: "💼",
    tagline: "The ultimate cinematic experience for grand weddings.",
    tier: "luxury",
    highlights: [
      "Everything in The Precision, PLUS:",
      "450+ High-Resolution Edited Photos",
      "Animated Digital Invitation Card",
      '10-Min "Magic Moment" 360° Video',
      "360° Photo Booth Coverage",
      "Multi-Cam Live Streaming",
      "Behind-the-Scenes Video Edit",
      "Cafe Table Magazine Album",
      "1 Premium Album + 1 Couple Album",
      "1 Extra Mini Album (for family)",
    ],
  },
];

export const templePackages: PackageItem[] = [
  {
    name: "The Divine",
    price: "₹11,999",
    icon: "🙏",
    tagline: "Focused coverage for a single major ritual or half-day puja.",
    tier: "standard",
    highlights: [
      "Up to 6 Hours Coverage",
      "1 Photographer or 1 Videographer",
      "100+ Edited Photos OR 4-6 min Highlight Video",
      "Single-Cam Live Coverage (Up to 1 Hour)",
      "Online Gallery + Pre-Event Consultation",
    ],
  },
  {
    name: "The Celebrations",
    price: "₹24,999",
    icon: "🎉",
    tagline: "Full-day temple events with photo & videography.",
    tier: "premium",
    highlights: [
      "Up to 10 Hours Coverage",
      "1 Photographer + 1 Videographer",
      "200+ Edited Photos + Full Event Video",
      "6-8 min Highlight Reel",
      "Single-Cam Livestream (Up to 2 Hours)",
      "Digital Invite + Online Gallery",
    ],
  },
  {
    name: "The Rituals",
    price: "₹39,999",
    icon: "🔔",
    tagline: "Temple festivals with processions, rituals & crowd moments.",
    tier: "premium",
    featured: true,
    highlights: [
      "Up to 16 Hours Coverage",
      "1 Lead Photographer + 1 Videographer",
      "350+ Edited Photos + Full Event Video",
      "8-10 min Cinematic Film",
      "Single-Cam Livestream (Up to 3 Hours)",
      "Animated Invite + Instagram Story Clip",
      "Online Gallery",
    ],
  },
  {
    name: "The Heritage",
    price: "₹59,999",
    icon: "👑",
    tagline: "Cinematic full day-and-night Thiruvizha with global livestream.",
    tier: "luxury",
    highlights: [
      "Up to 24 Hours (Full Day & Night)",
      "2 Photographers + 2 Videographers",
      "600+ Edited Photos",
      "10-15 min Cinematic Film + Extended Video",
      "Multi-Cam Livestream (Up to 5 Hours) + Live Overlay",
      "Drone Coverage, 360° Clip, BTS Edit",
      '1 Luxury Album (10x10", 25 spreads)',
    ],
  },
];

export const specialPackages: PackageItem[] = [
  {
    name: "The Mini Spark",
    price: "₹10,999",
    icon: "✨",
    tagline: "Essential coverage for small gatherings & celebrations.",
    tier: "standard",
    highlights: [
      "1 Photographer (On-camera flash)",
      "5 Hours Coverage",
      "60+ Edited Photos",
      "1 Standard Photo Album (20 pages)",
      "1 Small Printed Frame (8x12)",
      "Google Drive Delivery",
      "Album Proof in 7 Days",
    ],
  },
  {
    name: "The Celebration",
    price: "₹18,999",
    icon: "🎊",
    tagline: "Bigger family events and stage functions.",
    tier: "premium",
    featured: true,
    highlights: [
      "1 Photographer + On-Camera Flash",
      "7 Hours Coverage",
      "120+ Edited Photos",
      "1 Premium Album (30 pages)",
      "1 Large Printed Frame (12x18)",
      "Digital Invitation Poster",
      "Private Online Gallery",
      "Album Proof in 7 Days",
    ],
  },
  {
    name: "The Grand Bloom",
    price: "₹24,999",
    icon: "🌸",
    tagline: "Full-day events with video and drone coverage.",
    tier: "luxury",
    highlights: [
      "1 Photographer + 1 Videographer",
      "8 Hours Coverage",
      "150+ Edited Photos",
      "1 Premium Album + 1 Mini Album",
      "1 Printed Frame + 1 Mini Frame",
      "Save the Date Video / Instagram Reel",
      "Full Edited Event Video (USB)",
      "Free Drone Shots (Limited Offer)",
      "Album Proof in 7 Days",
    ],
  },
];

export const categories: CategoryTab[] = [
  {
    id: "weddings",
    label: "Weddings & Events",
    subtitle: "Capturing Your Unforgettable Moments, Perfectly Framed",
    packages: weddingPackages,
  },
  {
    id: "temple",
    label: "Temple Functions",
    subtitle: "Capturing Devotion. Celebrating Heritage. Streaming Culture to the World.",
    packages: templePackages,
    disclaimer:
      "Temple permissions must be arranged by the client in advance. Reliable internet is required for livestreaming. Travel fees may apply.",
  },
  {
    id: "special",
    label: "Special Functions",
    subtitle: "Birthdays, Puberty Functions & Baby Showers",
    packages: specialPackages,
  },
];
