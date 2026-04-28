"use client";

import { useState, useEffect, useCallback } from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFAB() {
  const [message, setMessage] = useState(
    "Hi, I'd like to book Arrow Media for my event."
  );
  const [isVisible, setIsVisible] = useState(false);
  const [isPulsing, setIsPulsing] = useState(true);

  // Show FAB after initial scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic message update based on visible package
  const updateMessage = useCallback(() => {
    const packageCards = document.querySelectorAll("[data-package]");
    const viewportCenter = window.innerHeight / 2;

    let closestPackage = "";
    let closestDistance = Infinity;

    packageCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.top + rect.height / 2;
      const distance = Math.abs(cardCenter - viewportCenter);

      if (distance < closestDistance && rect.top < window.innerHeight && rect.bottom > 0) {
        closestDistance = distance;
        closestPackage = card.getAttribute("data-package") || "";
      }
    });

    if (closestPackage) {
      setMessage(`Hi, I'm interested in ${closestPackage} package. Please share more details.`);
      setIsPulsing(true);
    } else {
      setMessage("Hi, I'd like to book Arrow Media for my event.");
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", updateMessage, { passive: true });
    return () => window.removeEventListener("scroll", updateMessage);
  }, [updateMessage]);

  if (!isVisible) return null;

  return (
    <a
      href={`https://wa.me/917871843156?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring */}
      {isPulsing && (
        <span className="absolute inset-0 rounded-full bg-gold/30 animate-ping" />
      )}

      {/* Button */}
      <div className="relative w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-xl shadow-gold/30 group-hover:bg-gold-light group-hover:scale-110 transition-all duration-300">
        <MessageCircle className="w-6 h-6 text-deep-blue" />
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-3 px-4 py-2 bg-deep-blue-light border border-gold/20 rounded-xl text-xs text-white/80 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
        Chat on WhatsApp
      </div>
    </a>
  );
}
