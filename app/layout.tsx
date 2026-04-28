import type { Metadata } from "next";
import { Inter, Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arrow Media – Premium Wedding & Event Videography | Tamil Nadu",
  description:
    "Luxury wedding photography, cinematic videography, multi-camera livestreaming, drone coverage & event production. Capturing your unforgettable moments, perfectly framed. Book Arrow Media today.",
  keywords: [
    "wedding photography",
    "wedding videography",
    "event production",
    "cinematography",
    "Tamil Nadu",
    "Arrow Media",
    "drone coverage",
    "livestreaming",
    "temple festival coverage",
  ],
    openGraph: {
    title: "Arrow Media – Capturing Your Unforgettable Moments",
    description:
      "Premium wedding & event photography, cinematic videography, and luxury production services.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/AMLogo.png",
        width: 1200,
        height: 630,
        alt: "Arrow Media Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arrow Media – Capturing Your Unforgettable Moments",
    description: "Premium wedding & event photography, cinematic videography, and luxury production services.",
    images: ["/AMLogo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${greatVibes.variable} antialiased`}
    >
      <head>
        <meta name="theme-color" content="#0a1628" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-deep-blue text-white font-sans">
        {children}
      </body>
    </html>
  );
}
