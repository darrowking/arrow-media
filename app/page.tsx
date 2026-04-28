
// @ts-nocheck
"use client";
import { useEffect } from 'react';
// @ts-ignore
import AOS from 'aos';
import 'aos/dist/aos.css';
import './am-styles.css';

// @ts-ignore
declare global {
  interface Window {
    bookPackage: any;
    lucide: any;
  }
}

export default function Page() {
  useEffect(() => {
    // Inject scripts
    const loadScripts = async () => {
      // AOS
      AOS.init({ duration: 800, once: true });
      
      // Expose bookPackage to window
      window.bookPackage = function(packageName: string, price: string) {
        const msg = `Hi Arrow Media! 👋\n\nI'm interested in *${packageName}* (${price}).\n\nCould you please confirm availability and details? Thank you!`;
        window.open('https://wa.me/917871843156?text=' + encodeURIComponent(msg), '_blank');
      };

      
      // Inline scripts
      
    // ─────────────────────────────────────
    //  INIT AOS
    // ─────────────────────────────────────
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });

    // ─────────────────────────────────────
    //  NAVBAR SCROLL STATE
    // ─────────────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // ─────────────────────────────────────
    //  MOBILE MENU
    // ─────────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileClose');

    hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
    mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));

    document.querySelectorAll('.mob-link').forEach(l => {
      l.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });

    // ─────────────────────────────────────
    //  PACKAGE TABS
    // ─────────────────────────────────────
    document.querySelectorAll('.pkg-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        document.querySelectorAll('.pkg-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.pkg-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('panel-' + target).classList.add('active');
      });
    });

    // ─────────────────────────────────────
    //  HOURS SLIDER
    // ─────────────────────────────────────
    const slider = document.getElementById('hoursSlider');
    const hoursDisplay = document.getElementById('hoursDisplay');
    const hoursVal = document.getElementById('hoursVal');

    slider.addEventListener('input', () => {
      const v = slider.value;
      hoursDisplay.textContent = v;
      hoursVal.textContent = v + 'h';
      // Update gradient fill
      const pct = ((v - slider.min) / (slider.max - slider.min)) * 100;
      slider.style.background = `linear-gradient(90deg, var(--gold) ${pct}%, rgba(201,168,76,0.2) ${pct}%)`;
    });

    // ─────────────────────────────────────
    //  WHATSAPP BOOKING FORM
    // ─────────────────────────────────────
    window.sendToWhatsApp = function() {
      const name     = document.getElementById('name').value.trim() || 'There';
      const type     = document.getElementById('eventType').value || 'Event';
      const date     = document.getElementById('eventDate').value || 'TBD';
      const location = document.getElementById('location').value.trim() || 'TBD';
      const hours    = document.getElementById('hoursSlider').value;
      const addons   = [...document.querySelectorAll('input[name="addon"]:checked')]
                         .map(c => c.value).join(', ') || 'None selected';

      const msg = `Hi Arrow Media! 👋\n\nI'd like to enquire about booking.\n\n` +
        `📋 *Event Type:* ${type}\n` +
        `👤 *Name:* ${name}\n` +
        `📅 *Date:* ${date}\n` +
        `📍 *Location:* ${location}\n` +
        `⏱ *Hours Needed:* ${hours} hours\n` +
        `✅ *Add-Ons:* ${addons}\n\n` +
        `Please let me know availability and pricing. Thank you!`;

      window.open('https://wa.me/917871843156?text=' + encodeURIComponent(msg), '_blank');
    }

    // ─────────────────────────────────────
    //  PACKAGE QUICK-BOOK
    // ─────────────────────────────────────
    function bookPackage(packageName, price) {
      const msg = `Hi Arrow Media! 👋\n\nI'm interested in *${packageName}* (${price}).\n\nCould you please confirm availability and details? Thank you!`;
      window.open('https://wa.me/917871843156?text=' + encodeURIComponent(msg), '_blank');
    }

    // ─────────────────────────────────────
    //  TESTIMONIAL CAROUSEL
    // ─────────────────────────────────────
    const track = document.getElementById('testiTrack');
    let currentSlide = 0;

    function getCardWidth() {
      const card = track.querySelector('.testi-card');
      return card ? card.offsetWidth + 24 : 374; // card + gap
    }

    function slideTo(idx) {
      const maxSlide = track.children.length - getVisibleCount();
      currentSlide = Math.max(0, Math.min(idx, maxSlide));
      track.style.transform = `translateX(-${currentSlide * getCardWidth()}px)`;
    }

    function getVisibleCount() {
      return Math.floor(track.parentElement.offsetWidth / getCardWidth()) || 1;
    }

    document.getElementById('testiNext').addEventListener('click', () => slideTo(currentSlide + 1));
    document.getElementById('testiPrev').addEventListener('click', () => slideTo(currentSlide - 1));

    // Auto-advance
    setInterval(() => slideTo(currentSlide + 1 > track.children.length - getVisibleCount() ? 0 : currentSlide + 1), 5000);

    // ─────────────────────────────────────
    //  DYNAMIC WHATSAPP FAB
    //  Updates pre-filled message based on
    //  which package section is in viewport
    // ─────────────────────────────────────
    const fabBtn     = document.getElementById('waFabBtn');
    const waTooltip  = document.getElementById('waTooltip');

    // Map section IDs to pre-filled messages
    const sectionMessages = {
      'hero':         { msg: "Hi Arrow Media, I'd like to book a shoot!", tip: "Book with Arrow Media" },
      'services':     { msg: "Hi Arrow Media, I'd like to know more about your services.", tip: "Learn about our services" },
      'packages':     { msg: "Hi Arrow Media, I'd like to know more about your packages.", tip: "Explore our packages" },
      'panel-weddings': { msg: "Hi, I'm interested in a Wedding Package from Arrow Media.", tip: "Wedding Package Enquiry" },
      'panel-temple': { msg: "Hi, I'm interested in a Temple Festival Package from Arrow Media.", tip: "Temple Package Enquiry" },
      'panel-special':{ msg: "Hi, I'm interested in a Special Function Package from Arrow Media.", tip: "Special Function Enquiry" },
      'portfolio':    { msg: "Hi Arrow Media, I loved your portfolio. I'd like to book!", tip: "Book after seeing portfolio" },
      'booking':      { msg: "Hi Arrow Media, I've filled the booking form and I'd like to confirm my event.", tip: "Confirm my booking" },
    };

    let tooltipTimeout;

    function updateFab(key) {
      const data = sectionMessages[key] || sectionMessages['hero'];
      fabBtn.href = 'https://wa.me/917871843156?text=' + encodeURIComponent(data.msg);
      waTooltip.textContent = data.tip;
    }

    // Observe package cards for most specific context
    document.querySelectorAll('.pkg-card').forEach(card => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const pkg = card.dataset.package || '';
            const price = card.dataset.price || '';
            if (pkg) {
              const msg = `Hi Arrow Media! 👋 I'm interested in *${pkg}* (${price}). Could you share availability?`;
              fabBtn.href = 'https://wa.me/917871843156?text=' + encodeURIComponent(msg);
              const shortName = pkg.split(' ').slice(0,3).join(' ');
              waTooltip.textContent = `Enquire: ${shortName}`;
            }
          }
        });
      }, { threshold: 0.5 });
      obs.observe(card);
    });

    // General section observer
    document.querySelectorAll('section[id]').forEach(sec => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) updateFab(sec.id);
        });
      }, { threshold: 0.3 });
      obs.observe(sec);
    });

    // Tooltip show/hide on hover
    const fabWrap = document.getElementById('wa-fab');
    fabWrap.addEventListener('mouseenter', () => {
      waTooltip.classList.add('visible');
      clearTimeout(tooltipTimeout);
    });
    fabWrap.addEventListener('mouseleave', () => {
      tooltipTimeout = setTimeout(() => waTooltip.classList.remove('visible'), 400);
    });

    // Show tooltip briefly on scroll stop
    let scrollTimer;
    window.addEventListener('scroll', () => {
      waTooltip.classList.add('visible');
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => waTooltip.classList.remove('visible'), 2000);
    }, { passive: true });
  
    };
    
    // Lucide icons init
    const script = document.createElement('script');
    script.src = "https://unpkg.com/lucide@latest";
    script.onload = () => {
      if (window.lucide) window.lucide.createIcons();
    };
    document.body.appendChild(script);

    loadScripts();
  }, []);

  return (
    <>
      

  {/*  ═══════════════════════════════════════
       NAVIGATION
  ═══════════════════════════════════════  */}
  <nav id="navbar">
    <a href="#hero" className="nav-logo gold-text">ARROW MEDIA</a>

    <ul className="nav-links">
      <li><a href="#services">Services</a></li>
      <li><a href="#packages">Packages</a></li>
      <li><a href="#portfolio">Portfolio</a></li>
      <li><a href="#testimonials">Reviews</a></li>
      <li><a href="#booking" className="nav-cta">Book Now</a></li>
    </ul>

    <button className="hamburger" id="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </nav>

  {/*  Mobile menu  */}
  <div className="mobile-menu" id="mobileMenu">
    <button className="mobile-close" id="mobileClose">✕</button>
    <a href="#services" className="mob-link">Services</a>
    <a href="#packages" className="mob-link">Packages</a>
    <a href="#portfolio" className="mob-link">Portfolio</a>
    <a href="#testimonials" className="mob-link">Reviews</a>
    <a href="#booking" className="mob-link" style={{"color":"var(--gold)"}}>Book Now</a>
  </div>

  {/*  ═══════════════════════════════════════
       HERO
  ═══════════════════════════════════════  */}
  <section id="hero">
    {/*  Video background — swap src with your real video URL  */}
    <div className="hero-video-wrap">
      <div className="hero-fallback"></div>
      {/*  
        Uncomment and update src when you have your hero video:
        <video id="hero-video" autoplay muted loop playsinline>
          <source src="./assets/hero-reel.mp4" type="video/mp4" />
        </video>
       */}
    </div>

    <div className="hero-arch"></div>

    <div className="hero-content">
      <p className="hero-pre-title">South India's Premier Event Studio</p>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <img 
          src="/AMLogo.png" 
          alt="Arrow Media" 
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '120%',
            height: 'auto',
            opacity: 0.2,
            filter: 'blur(6px) brightness(1.2)',
            pointerEvents: 'none',
            zIndex: -1
          }} 
        />
        <h1 className="hero-title gold-text" style={{ position: 'relative', zIndex: 1, margin: 0 }}>ARROW<br />MEDIA</h1>
      </div>
      <p className="hero-subtitle-line">100% In-house Production — Shooting, Editing, Everything</p>
      <div className="hero-ctas">
        <a href="https://wa.me/917871843156?text=Hi%20Arrow%20Media%2C%20I%27d%20like%20to%20book%20a%20shoot." className="btn-primary" target="_blank" rel="noopener">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Book via WhatsApp
        </a>
        <a href="#packages" className="btn-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          View Packages
        </a>
        <a href="https://www.instagram.com/arrowmedia_tn/" className="btn-secondary" target="_blank" rel="noopener">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          Instagram
        </a>
      </div>
    </div>

    <div className="hero-scroll-hint">
      <span>Scroll</span>
      <div className="scroll-line"></div>
    </div>
  </section>

  {/*  ═══════════════════════════════════════
       TRUST BAR
  ═══════════════════════════════════════  */}
  <div id="trust-bar">
    <div className="trust-inner">
      <div className="trust-item" data-aos="fade-up" data-aos-delay="0">
        <div className="trust-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        <div>
          <div className="trust-label">100+</div>
          <div className="trust-desc">Events Covered</div>
        </div>
      </div>
      <div className="trust-item" data-aos="fade-up" data-aos-delay="100">
        <div className="trust-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div>
          <div className="trust-label">7 Days</div>
          <div className="trust-desc">Album Proof Delivery</div>
        </div>
      </div>
      <div className="trust-item" data-aos="fade-up" data-aos-delay="200">
        <div className="trust-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <div>
          <div className="trust-label">Multi-Cam</div>
          <div className="trust-desc">Live Streaming Experts</div>
        </div>
      </div>
      <div className="trust-item" data-aos="fade-up" data-aos-delay="300">
        <div className="trust-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
        <div>
          <div className="trust-label">Tamil Nadu</div>
          <div className="trust-desc">Based, Pan-India Travel</div>
        </div>
      </div>
    </div>
  </div>

  {/*  ═══════════════════════════════════════
       SERVICES
  ═══════════════════════════════════════  */}
  <section id="services">
    <div className="services-head">
      <span className="section-tag">What We Do</span>
      <h2 className="section-title">Cinematic Storytelling<br />for Every Occasion</h2>
      <div className="gold-divider"></div>
      <p className="section-subtitle" style={{"margin":"0 auto"}}>From sacred temple festivals to grand wedding receptions — we preserve every chapter of your story with precision and artistry.</p>
    </div>

    <div className="services-grid">
      {/*  Card 1  */}
      <div className="service-card" data-aos="fade-up" data-aos-delay="0">
        <span className="service-num">01</span>
        <div className="service-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
        </div>
        <h3 className="service-name">Wedding Photography &amp; Videography</h3>
        <p className="service-desc">Full-day cinematic coverage capturing every ritual, emotion, and candid moment of your celebration.</p>
        <span className="service-badge">Primary Service</span>
      </div>

      {/*  Card 2  */}
      <div className="service-card" data-aos="fade-up" data-aos-delay="80">
        <span className="service-num">02</span>
        <div className="service-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
        </div>
        <h3 className="service-name">Temple Festival Coverage</h3>
        <p className="service-desc">Kovil Thiruvizha documentation with procession capture, multi-cam live streaming &amp; cinematic reels.</p>
        <span className="service-badge">Heritage Specialist</span>
      </div>

      {/*  Card 3  */}
      <div className="service-card" data-aos="fade-up" data-aos-delay="160">
        <span className="service-num">03</span>
        <div className="service-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="15" rx="2"/><polyline points="17 2 12 7 7 2"/></svg>
        </div>
        <h3 className="service-name">Multi-Camera Livestreaming</h3>
        <p className="service-desc">Professional multi-cam broadcast setup with live graphic overlays — bring your event to a global audience.</p>
        <span className="service-badge">Live Broadcast</span>
      </div>

      {/*  Card 4  */}
      <div className="service-card" data-aos="fade-up" data-aos-delay="240">
        <span className="service-num">04</span>
        <div className="service-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
        </div>
        <h3 className="service-name">Drone Aerial Coverage</h3>
        <p className="service-desc">Breathtaking aerial perspectives of your venue, processions, and outdoor ceremonies from above.</p>
        <span className="service-badge">Aerial Shots</span>
      </div>

      {/*  Card 5  */}
      <div className="service-card" data-aos="fade-up" data-aos-delay="320">
        <span className="service-num">05</span>
        <div className="service-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        </div>
        <h3 className="service-name">Corporate Events</h3>
        <p className="service-desc">Polished corporate coverage — conferences, award nights, product launches &amp; brand activations.</p>
        <span className="service-badge">Brand Ready</span>
      </div>

      {/*  Card 6  */}
      <div className="service-card" data-aos="fade-up" data-aos-delay="400">
        <span className="service-num">06</span>
        <div className="service-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/></svg>
        </div>
        <h3 className="service-name">Special Functions</h3>
        <p className="service-desc">Birthdays, puberty functions, baby showers — cherished milestones captured with warmth &amp; detail.</p>
        <span className="service-badge">Family Moments</span>
      </div>

      {/*  Card 7  */}
      <div className="service-card" data-aos="fade-up" data-aos-delay="480">
        <span className="service-num">07</span>
        <div className="service-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"/><path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/><path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"/><path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"/><path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z"/><path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/><path d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z"/><path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z"/></svg>
        </div>
        <h3 className="service-name">Video Editing &amp; Reels</h3>
        <p className="service-desc">Cinematic highlight reels, Instagram reels, BTS edits, and full-length event videos crafted in-house.</p>
        <span className="service-badge">Post-Production</span>
      </div>

      {/*  Card 8  */}
      <div className="service-card" data-aos="fade-up" data-aos-delay="560">
        <span className="service-num">08</span>
        <div className="service-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m9.9 4.2 1.5-1.5a1.8 1.8 0 0 1 2.5 0l4.3 4.3a1.8 1.8 0 0 1 0 2.5L16.6 11"/><path d="M2.5 18 10 10.5"/><path d="m8 10 6 6"/><path d="M21 21v-4a2 2 0 0 0-2-2h-4"/></svg>
        </div>
        <h3 className="service-name">AI Pre &amp; Post Wedding Magic</h3>
        <p className="service-desc">Visit our studio for a facial photoshoot and let our specialized AI do the magic for your wedding shoots.</p>
        <span className="service-badge">AI Specialized</span>
      </div>
    </div>
  </section>

  {/*  ═══════════════════════════════════════
       PACKAGES
  ═══════════════════════════════════════  */}
  <section id="packages">
    <div className="packages-head">
      <span className="section-tag">Our Packages</span>
      <h2 className="section-title">Crafted to Perfection,<br />Priced for Every Dream</h2>
      <div className="gold-divider"></div>
      <p className="section-subtitle" style={{"margin":"0 auto"}}>Every package is a promise — to capture your story with artistry, deliver on time, and exceed expectations.</p>
    </div>

    {/*  Category Tabs  */}
    <div className="pkg-tabs" role="tablist">
      <button className="pkg-tab active" data-tab="weddings" role="tab">💍 Weddings &amp; Events</button>
      <button className="pkg-tab" data-tab="temple" role="tab">🙏 Temple Festivals</button>
      <button className="pkg-tab" data-tab="special" role="tab">🎉 Special Functions</button>
    </div>

    {/*  ── WEDDINGS PANEL ───────────────────  */}
    <div className="pkg-panel active" id="panel-weddings">
      <div className="pkg-grid">

        {/*  THE GLIMPSE  */}
        <div className="pkg-card" data-aos="fade-up" data-package="The Glimpse Wedding Package" data-price="₹44,999">
          <div className="pkg-tier">
            <span className="pkg-emoji">🌟</span>
            <h3 className="pkg-name">The Glimpse</h3>
          </div>
          <p className="pkg-tagline">Perfect for intimate weddings, engagements &amp; small celebrations.</p>
          <div className="pkg-price">
            <span className="pkg-currency">₹</span>
            <span className="pkg-amount">44,999</span>
          </div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            1 Day · Up to 8 Hours
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Photographer + 1 Videographer</li>
          </ul>

          <div className="pkg-section-label">Photography</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>150+ High-Resolution</strong> Edited Photos</li>
            <li><span className="check">◆</span> 1 Outdoor Couple Photoshoot</li>
          </ul>

          <div className="pkg-section-label">Videography</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> Full Edited Event Video (USB Delivery)</li>
            <li><span className="check">◆</span> Save the Date Video</li>
          </ul>

          <div className="pkg-section-label">Digital Deliverables</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> Custom Digital Invitation Card Design</li>
            <li><span className="check">◆</span> Private Online Gallery</li>
          </ul>

          <div className="pkg-section-label">Physical Items</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>1 Premium Custom-Designed Album</strong></li>
            <li><span className="check">◆</span> 1 Complimentary Bride &amp; Groom Photo Frame</li>
          </ul>

          <div className="pkg-divider"></div>
          <div style={{"background":"rgba(201,168,76,0.07)","border":"1px solid rgba(201,168,76,0.2)","padding":"10px 14px","borderRadius":"2px","fontSize":"0.78rem","color":"var(--gold-light)"}}>
            🎁 <strong>Limited Offer:</strong> Free Drone Coverage &amp; Cinematic Highlight Reel + Instagram Reel for bookings before Dec 2025
          </div>

          <button className="pkg-cta outline-btn" onClick={() => { window.bookPackage('The Glimpse Wedding Package', '₹44,999') }}>Enquire on WhatsApp</button>
        </div>

        {/*  THE PRECISION  */}
        <div className="pkg-card featured" data-aos="fade-up" data-aos-delay="120" data-package="The Precision Wedding Package" data-price="₹64,999">
          <span className="pkg-badge">Most Popular</span>
          <div className="pkg-tier">
            <span className="pkg-emoji">🌟</span>
            <h3 className="pkg-name">The Precision</h3>
          </div>
          <p className="pkg-tagline">Ideal for grander weddings, receptions &amp; multi-day celebrations.</p>
          <div className="pkg-price">
            <span className="pkg-currency">₹</span>
            <span className="pkg-amount">64,999</span>
          </div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            2 Days · Up to 8 Hrs/Day
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>1 Lead Photographer</strong> + 1 Videographer</li>
            <li><span className="check">◆</span> <strong>1 Dedicated Candid Photographer/Videographer</strong></li>
          </ul>

          <div className="pkg-section-label">Photography</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>250+ High-Resolution</strong> Edited Photos</li>
            <li><span className="check">◆</span> Outdoor Couple Photoshoot Included</li>
          </ul>

          <div className="pkg-section-label">Videography</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>Cinematic Highlight Reel</strong> (3–5 min, music-set)</li>
            <li><span className="check">◆</span> Pre-Wedding Song Shoot &amp; Edit</li>
            <li><span className="check">◆</span> Free Vertical Instagram Story Video</li>
          </ul>

          <div className="pkg-section-label">Aerial &amp; Extras</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>Drone Coverage Included</strong></li>
            <li><span className="check">◆</span> Save the Date Video + Digital Invite</li>
            <li><span className="check">◆</span> Private Online Gallery</li>
          </ul>

          <div className="pkg-section-label">Physical Items</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Premium Custom-Designed Album</li>
            <li><span className="check">◆</span> 1 Separate Couple Album</li>
            <li><span className="check">◆</span> 2 Complimentary Photo Frames</li>
          </ul>

          <button className="pkg-cta gold-btn" onClick={() => { window.bookPackage('The Precision Wedding Package', '₹64,999') }}>Book This Package</button>
        </div>

        {/*  THE LEGACY  */}
        <div className="pkg-card" data-aos="fade-up" data-aos-delay="240" data-package="The Legacy Wedding Package" data-price="₹94,999">
          <div className="pkg-tier">
            <span className="pkg-emoji">💼</span>
            <h3 className="pkg-name">The Legacy</h3>
          </div>
          <p className="pkg-tagline">The ultimate cinematic experience for grand weddings with cutting-edge features.</p>
          <div className="pkg-price">
            <span className="pkg-currency">₹</span>
            <span className="pkg-amount">94,999</span>
          </div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Everything in Precision +
          </div>

          <div className="pkg-section-label">Photography</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>450+ High-Resolution</strong> Edited Photos</li>
          </ul>

          <div className="pkg-section-label">Premium Experiences</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>360° Magic Moment Video</strong> (10-min immersive)</li>
            <li><span className="check">◆</span> <strong>360° Photo Booth Coverage</strong></li>
            <li><span className="check">◆</span> <strong>Multi-Cam Live Streaming</strong> for remote guests</li>
            <li><span className="check">◆</span> Free Behind-the-Scenes Video Edit</li>
            <li><span className="check">◆</span> Animated Custom Digital Invitation</li>
          </ul>

          <div className="pkg-section-label">Physical Items</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>Café Table Magazine-Style Album</strong></li>
            <li><span className="check">◆</span> 1 Premium Custom-Designed Album</li>
            <li><span className="check">◆</span> 1 Couple Album + 1 Mini Album (for parents)</li>
          </ul>

          <div className="pkg-live-badge">
            <div className="pkg-live-dot"></div>
            Includes Live Streaming
          </div>

          <button className="pkg-cta gold-btn" onClick={() => { window.bookPackage('The Legacy Wedding Package', '₹94,999') }}>Book This Package</button>
        </div>
      </div>

      <p className="pkg-note">⚠️ Travel fees may apply for locations outside base city. Raw/unedited files are not included. Album physical delivery within 3–4 weeks after proof approval.</p>
    </div>

    {/*  ── TEMPLE PANEL ───────────────────  */}
    <div className="pkg-panel" id="panel-temple">
      <div className="pkg-grid">

        {/*  THE DIVINE  */}
        <div className="pkg-card" data-aos="fade-up" data-package="The Divine Temple Package" data-price="₹11,999">
          <div className="pkg-tier"><span className="pkg-emoji">🙏</span><h3 className="pkg-name">The Divine</h3></div>
          <p className="pkg-tagline">Focused coverage of a single major ritual or half-day puja.</p>
          <div className="pkg-price"><span className="pkg-currency">₹</span><span className="pkg-amount">11,999</span></div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Up to 6 Hours
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Photographer OR 1 Videographer</li>
          </ul>

          <div className="pkg-section-label">Deliverables</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 100+ Edited Photos <strong>OR</strong> 4–6 min Highlight Video</li>
            <li><span className="check">◆</span> Online Gallery</li>
            <li><span className="check">◆</span> Pre-Event Consultation</li>
          </ul>

          <div className="pkg-live-badge">
            <div className="pkg-live-dot"></div>
            Single-Cam Live (Up to 1 Hour)
          </div>

          <button className="pkg-cta outline-btn" onClick={() => { window.bookPackage('The Divine Temple Package', '₹11,999') }}>Enquire on WhatsApp</button>
        </div>

        {/*  THE CELEBRATIONS  */}
        <div className="pkg-card" data-aos="fade-up" data-aos-delay="100" data-package="The Celebrations Temple Package" data-price="₹24,999">
          <div className="pkg-tier"><span className="pkg-emoji">🎉</span><h3 className="pkg-name">The Celebrations</h3></div>
          <p className="pkg-tagline">Full-day temple events with both photography and videography.</p>
          <div className="pkg-price"><span className="pkg-currency">₹</span><span className="pkg-amount">24,999</span></div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Up to 10 Hours
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Photographer + 1 Videographer</li>
          </ul>

          <div className="pkg-section-label">Deliverables</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>200+ Edited Photos</strong></li>
            <li><span className="check">◆</span> Full Edited Event Video</li>
            <li><span className="check">◆</span> 6–8 min Highlight Reel</li>
            <li><span className="check">◆</span> Digital Invite + Online Gallery</li>
          </ul>

          <div className="pkg-live-badge">
            <div className="pkg-live-dot"></div>
            Single-Cam Livestream (Up to 2 Hours)
          </div>

          <button className="pkg-cta outline-btn" onClick={() => { window.bookPackage('The Celebrations Temple Package', '₹24,999') }}>Enquire on WhatsApp</button>
        </div>

        {/*  THE RITUALS  */}
        <div className="pkg-card featured" data-aos="fade-up" data-aos-delay="200" data-package="The Rituals Temple Package" data-price="₹39,999">
          <span className="pkg-badge">Best Value</span>
          <div className="pkg-tier"><span className="pkg-emoji">🔔</span><h3 className="pkg-name">The Rituals</h3></div>
          <p className="pkg-tagline">Temple festivals with processions, rituals &amp; crowd moments.</p>
          <div className="pkg-price"><span className="pkg-currency">₹</span><span className="pkg-amount">39,999</span></div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Up to 16 Hours
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Lead Photographer + 1 Videographer</li>
          </ul>

          <div className="pkg-section-label">Deliverables</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>350+ Edited Photos</strong></li>
            <li><span className="check">◆</span> Full Event Video + 8–10 min Cinematic Film</li>
            <li><span className="check">◆</span> Animated Invite + Instagram Story Clip</li>
            <li><span className="check">◆</span> Online Gallery</li>
          </ul>

          <div className="pkg-live-badge">
            <div className="pkg-live-dot"></div>
            Single-Cam Livestream (Up to 3 Hours)
          </div>

          <button className="pkg-cta gold-btn" onClick={() => { window.bookPackage('The Rituals Temple Package', '₹39,999') }}>Book This Package</button>
        </div>

        {/*  THE HERITAGE  */}
        <div className="pkg-card" data-aos="fade-up" data-aos-delay="300" data-package="The Heritage Temple Package" data-price="₹59,999">
          <div className="pkg-tier"><span className="pkg-emoji">👑</span><h3 className="pkg-name">The Heritage</h3></div>
          <p className="pkg-tagline">Cinematic capture of full day-and-night Thiruvizha with global live stream reach.</p>
          <div className="pkg-price"><span className="pkg-currency">₹</span><span className="pkg-amount">59,999</span></div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Full Day &amp; Night · 24 Hours
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>2 Photographers + 2 Videographers</strong></li>
          </ul>

          <div className="pkg-section-label">Deliverables</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>600+ Edited Photos</strong></li>
            <li><span className="check">◆</span> 10–15 min Cinematic Film</li>
            <li><span className="check">◆</span> Extended Full Event Video</li>
            <li><span className="check">◆</span> 360° Magic Moment Clip + BTS Edit</li>
            <li><span className="check">◆</span> Drone Coverage (if temple permits)</li>
          </ul>

          <div className="pkg-section-label">Physical Items</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>1 Luxury Album</strong> (10×10", 25 spreads)</li>
          </ul>

          <div className="pkg-live-badge">
            <div className="pkg-live-dot"></div>
            Multi-Cam Livestream (Up to 5 Hours) + Live Graphic Overlay
          </div>

          <button className="pkg-cta gold-btn" onClick={() => { window.bookPackage('The Heritage Temple Package', '₹59,999') }}>Book This Package</button>
        </div>
      </div>

      <p className="pkg-note">📜 Temple permissions must be arranged by the client in advance. Reliable internet connection required for livestreaming at venue. 🚗 Travel fees may apply outside base city. ❌ Raw files not included.</p>
    </div>

    {/*  ── SPECIAL FUNCTIONS PANEL ───────  */}
    <div className="pkg-panel" id="panel-special">
      <div className="pkg-grid">

        {/*  MINI SPARK  */}
        <div className="pkg-card" data-aos="fade-up" data-package="The Mini Spark Special Function Package" data-price="₹10,999">
          <div className="pkg-tier"><span className="pkg-emoji">✨</span><h3 className="pkg-name">The Mini Spark</h3></div>
          <p className="pkg-tagline">Essential coverage for small gatherings &amp; intimate celebrations.</p>
          <div className="pkg-price"><span className="pkg-currency">₹</span><span className="pkg-amount">10,999</span></div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            5 Hours Coverage
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Photographer (On-Camera Flash)</li>
          </ul>

          <div className="pkg-section-label">Deliverables</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>60+ High-Resolution</strong> Edited Photos</li>
            <li><span className="check">◆</span> Photos via Google Drive</li>
          </ul>

          <div className="pkg-section-label">Physical Items</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Standard Photo Album (20 pages)</li>
            <li><span className="check">◆</span> 1 Small Printed Frame (8×12")</li>
          </ul>

          <div className="pkg-divider"></div>
          <p style={{"fontSize":"0.75rem","color":"var(--gold)"}}>🎁 Album Proof in 7 Days · Free Digital Invite · Online Gallery</p>

          <button className="pkg-cta outline-btn" onClick={() => { window.bookPackage('The Mini Spark Special Function Package', '₹10,999') }}>Enquire on WhatsApp</button>
        </div>

        {/*  THE CELEBRATION  */}
        <div className="pkg-card featured" data-aos="fade-up" data-aos-delay="120" data-package="The Celebration Special Function Package" data-price="₹18,999">
          <span className="pkg-badge">Most Popular</span>
          <div className="pkg-tier"><span className="pkg-emoji">🎊</span><h3 className="pkg-name">The Celebration</h3></div>
          <p className="pkg-tagline">Perfect for bigger family events and stage functions.</p>
          <div className="pkg-price"><span className="pkg-currency">₹</span><span className="pkg-amount">18,999</span></div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            7 Hours Coverage
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Photographer + On-Camera Flash</li>
          </ul>

          <div className="pkg-section-label">Deliverables</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>120+ High-Resolution</strong> Edited Photos</li>
            <li><span className="check">◆</span> Digital Invitation Poster</li>
            <li><span className="check">◆</span> Private Online Gallery</li>
          </ul>

          <div className="pkg-section-label">Physical Items</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Premium Album (30 pages)</li>
            <li><span className="check">◆</span> 1 Large Printed Frame (12×18")</li>
          </ul>

          <div className="pkg-divider"></div>
          <p style={{"fontSize":"0.75rem","color":"var(--gold)"}}>🎁 Album Proof in 7 Days · Free Digital Invite · Online Gallery</p>

          <button className="pkg-cta gold-btn" onClick={() => { window.bookPackage('The Celebration Special Function Package', '₹18,999') }}>Book This Package</button>
        </div>

        {/*  THE GRAND BLOOM  */}
        <div className="pkg-card" data-aos="fade-up" data-aos-delay="240" data-package="The Grand Bloom Special Function Package" data-price="₹24,999">
          <div className="pkg-tier"><span className="pkg-emoji">🌸</span><h3 className="pkg-name">The Grand Bloom</h3></div>
          <p className="pkg-tagline">Full-day events with video and drone coverage.</p>
          <div className="pkg-price"><span className="pkg-currency">₹</span><span className="pkg-amount">24,999</span></div>
          <div className="pkg-coverage">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            8 Hours Coverage
          </div>

          <div className="pkg-section-label">Team</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Photographer + 1 Videographer</li>
          </ul>

          <div className="pkg-section-label">Deliverables</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> <strong>150+ High-Resolution</strong> Edited Photos</li>
            <li><span className="check">◆</span> Edited Full Event Video (USB)</li>
            <li><span className="check">◆</span> Save the Date Video <strong>OR</strong> Instagram Reel</li>
            <li><span className="check">◆</span> <strong>Free Drone Shots</strong> (Limited Time)</li>
          </ul>

          <div className="pkg-section-label">Physical Items</div>
          <ul className="pkg-features">
            <li><span className="check">◆</span> 1 Premium Album + 1 Mini Album</li>
            <li><span className="check">◆</span> 1 Printed Frame + 1 Mini Frame</li>
          </ul>

          <div className="pkg-divider"></div>
          <p style={{"fontSize":"0.75rem","color":"var(--gold)"}}>🎁 Album Proof in 7 Days · Free Digital Invite · Online Gallery</p>

          <button className="pkg-cta gold-btn" onClick={() => { window.bookPackage('The Grand Bloom Special Function Package', '₹24,999') }}>Book This Package</button>
        </div>
      </div>

      <p className="pkg-note">🎁 All special function packages include a Free Digital Invitation Poster, Online Gallery Access, and Fast Album Design &amp; Proofing as standard bonuses.</p>
    </div>
  </section>

  {/*  ═══════════════════════════════════════
       BOOKING FORM
  ═══════════════════════════════════════  */}
  <section id="booking">
    <div className="booking-inner">
      <div className="booking-head" data-aos="fade-up">
        <span className="section-tag">Book Your Date</span>
        <h2 className="section-title">Build Your Perfect Package</h2>
        <div className="gold-divider"></div>
        <p className="section-subtitle" style={{"margin":"0 auto"}}>Tell us about your event and we'll craft a personalised quote — delivered instantly to WhatsApp.</p>
      </div>

      <div data-aos="fade-up" data-aos-delay="100">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="eventType">Event Type</label>
            <select className="form-select" id="eventType">
              <option value="">Select Event Type</option>
              <option value="Wedding">Wedding</option>
              <option value="Reception">Reception</option>
              <option value="Engagement">Engagement</option>
              <option value="Pre-Wedding Shoot">Pre-Wedding Shoot</option>
              <option value="Temple Festival (Kovil Thiruvizha)">Temple Festival (Kovil Thiruvizha)</option>
              <option value="Birthday">Birthday</option>
              <option value="Baby Shower">Baby Shower</option>
              <option value="Puberty Function">Puberty Function</option>
              <option value="Corporate Event">Corporate Event</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="eventDate">Event Date</label>
            <input type="date" className="form-input" id="eventDate" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="location">Location / Venue</label>
            <input type="text" className="form-input" id="location" placeholder="City or Venue Name" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="name">Your Name</label>
            <input type="text" className="form-input" id="name" placeholder="Full Name" />
          </div>

          <div className="form-group full">
            <label className="form-label">Hours Needed: <span id="hoursDisplay">8</span> hours</label>
            <div className="slider-wrap">
              <input type="range" className="form-slider" id="hoursSlider" min="4" max="24" value="8" step="1" />
              <span className="slider-val" id="hoursVal">8h</span>
            </div>
          </div>

          <div className="form-group full">
            <label className="form-label" style={{"marginBottom":"1rem"}}>Add-Ons Required</label>
            <div className="toggle-grid">
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Just need photo" />
                <span className="toggle-label"><span className="toggle-check"></span>Just need photo</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Video" />
                <span className="toggle-label"><span className="toggle-check"></span>Video</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Drone" />
                <span className="toggle-label"><span className="toggle-check"></span>Drone</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Album" />
                <span className="toggle-label"><span className="toggle-check"></span>Album</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Live" />
                <span className="toggle-label"><span className="toggle-check"></span>Live</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Photo booth" />
                <span className="toggle-label"><span className="toggle-check"></span>Photo booth</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Highlight video" />
                <span className="toggle-label"><span className="toggle-check"></span>Highlight video</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Pre wedding shoot" />
                <span className="toggle-label"><span className="toggle-check"></span>Pre wedding shoot</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Post wedding shoot" />
                <span className="toggle-label"><span className="toggle-check"></span>Post wedding shoot</span>
              </label>
              <label className="toggle-item">
                <input type="checkbox" name="addon" value="Instant photobooth" />
                <span className="toggle-label"><span className="toggle-check"></span>Instant photobooth</span>
              </label>
            </div>
          </div>
        </div>

        <div style={{"textAlign":"center","marginTop":"2.5rem"}}>
          <button className="btn-primary" onClick={() => { window.sendToWhatsApp() }} style={{"fontSize":"0.78rem","padding":"18px 48px"}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Send to WhatsApp
          </button>
        </div>
      </div>
    </div>
  </section>

  {/*  ═══════════════════════════════════════
       PORTFOLIO
       NOTE: Map over `galleryItems` array below.
       Replace placeholder divs with:
         <img src={item.url} alt={item.caption} />
       or YouTube thumbnails:
         https://img.youtube.com/vi/{VIDEO_ID}/maxresdefault.jpg
       
       FUTURE: Drop YouTube Data API v3 fetcher here
       to auto-populate from Arrow Media TN channel.
  ═══════════════════════════════════════  */}
  <section id="portfolio">
    <div className="portfolio-head" data-aos="fade-up">
      <span className="section-tag">Portfolio</span>
      <h2 className="section-title">Stories We've Told</h2>
      <div className="gold-divider"></div>
      <p className="section-subtitle" style={{"margin":"0 auto"}}>Every frame is a moment preserved forever — browse our recent work across weddings, temple festivals, and live events.</p>
    </div>

    {/*  
      DEVELOPER NOTE: Replace each .gallery-item with real images.
      galleryItems array format:
      { url: "path/to/image.jpg", caption: "Wedding · Chennai", type: "photo|video" }
      
      For YouTube API auto-sync, fetch from:
      GET https://www.googleapis.com/youtube/v3/playlistItems
        ?part=snippet&playlistId=YOUR_UPLOADS_ID&key=YOUR_API_KEY
      and render thumbnails via: snippet.thumbnails.maxres.url
     */}
    <div className="gallery-grid" id="galleryGrid">
      {/*  Placeholder items — replace with real gallery data  */}
      <div className="gallery-item" data-aos="fade-up">
        <div className="gallery-thumb">
          <img src="/images/portfolio-1.jpg" alt="Wedding Chennai" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="gallery-overlay"><span className="gallery-caption">Wedding Ceremony · Chennai</span></div>
        </div>
      </div>
      <div className="gallery-item" data-aos="fade-up" data-aos-delay="50">
        <div className="gallery-thumb">
          <img src="/images/portfolio-2.jpg" alt="Temple Festival" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="gallery-overlay"><span className="gallery-caption">Kovil Thiruvizha · Madurai</span></div>
        </div>
      </div>
      <div className="gallery-item" data-aos="fade-up" data-aos-delay="100">
        <div className="gallery-thumb">
          <img src="/images/portfolio-3.jpg" alt="Couple Portrait" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="gallery-overlay"><span className="gallery-caption">Pre-Wedding Shoot · Ooty</span></div>
        </div>
      </div>
      <div className="gallery-item" data-aos="fade-up" data-aos-delay="0">
        <div className="gallery-thumb">
          <img src="/images/portfolio-4.jpg" alt="Reception Night" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="gallery-overlay"><span className="gallery-caption">Grand Reception · Coimbatore</span></div>
        </div>
      </div>
      <div className="gallery-item" data-aos="fade-up" data-aos-delay="80">
        <div className="gallery-thumb">
          <img src="/images/portfolio-5.jpg" alt="Aerial Drone" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="gallery-overlay"><span className="gallery-caption">Aerial Coverage · Trichy</span></div>
        </div>
      </div>
      <div className="gallery-item" data-aos="fade-up" data-aos-delay="160">
        <div className="gallery-thumb">
          <img src="/images/portfolio-6.jpg" alt="Birthday Event" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="gallery-overlay"><span className="gallery-caption">Birthday Celebration · Salem</span></div>
        </div>
      </div>
    </div>

    <div className="gallery-cta-wrap" data-aos="fade-up">
      <a href="https://www.youtube.com/@arrowmediatn" target="_blank" rel="noopener" className="btn-secondary" style={{"display":"inline-flex","alignItems":"center","gap":"10px"}}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
        Watch Full Highlights on YouTube
      </a>
    </div>
  </section>

  {/*  ═══════════════════════════════════════
       TESTIMONIALS
  ═══════════════════════════════════════  */}
  <section id="testimonials">
    <div className="testi-head" data-aos="fade-up">
      <span className="section-tag">Client Stories</span>
      <h2 className="section-title">What Our Clients Say</h2>
      <div className="gold-divider"></div>
    </div>

    <div className="testi-track-wrap" data-aos="fade-up" data-aos-delay="100">
      <div className="testi-track" id="testiTrack">

        <div className="testi-card">
          <div className="testi-stars">
            <span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span>
          </div>
          <p className="testi-text">"Arrow Media captured our wedding day beyond our imagination. Every emotion, every ritual — preserved with cinematic beauty. The highlight reel made us cry happy tears!"</p>
          <div className="testi-author">
            <div className="testi-avatar">P</div>
            <div>
              <div className="testi-name">Priya &amp; Karthik</div>
              <div className="testi-event">Wedding · Chennai, July 2025</div>
              <div className="testi-google">★ Google Review</div>
            </div>
          </div>
        </div>

        <div className="testi-card">
          <div className="testi-stars">
            <span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span>
          </div>
          <p className="testi-text">"The Kovil Thiruvizha coverage was outstanding. The multi-cam livestream reached our family in the UK seamlessly. Truly professional work from start to finish."</p>
          <div className="testi-author">
            <div className="testi-avatar">S</div>
            <div>
              <div className="testi-name">Selvam Committee</div>
              <div className="testi-event">Temple Festival · Madurai, Aug 2025</div>
              <div className="testi-google">★ Google Review</div>
            </div>
          </div>
        </div>

        <div className="testi-card">
          <div className="testi-stars">
            <span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span>
          </div>
          <p className="testi-text">"Album delivered within 7 days as promised! The drone shots of our outdoor reception were absolutely breathtaking. Arrow Media is now our go-to studio."</p>
          <div className="testi-author">
            <div className="testi-avatar">A</div>
            <div>
              <div className="testi-name">Anitha &amp; Vijay</div>
              <div className="testi-event">Reception · Coimbatore, Sept 2025</div>
              <div className="testi-google">★ Google Review</div>
            </div>
          </div>
        </div>

        <div className="testi-card">
          <div className="testi-stars">
            <span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span>
          </div>
          <p className="testi-text">"We hired them for our daughter's birthday. The photos were edited beautifully and the team was so patient and friendly with the kids. Highly recommended!"</p>
          <div className="testi-author">
            <div className="testi-avatar">M</div>
            <div>
              <div className="testi-name">Meena Raghavan</div>
              <div className="testi-event">Birthday Party · Salem, Oct 2025</div>
              <div className="testi-google">★ Google Review</div>
            </div>
          </div>
        </div>

        <div className="testi-card">
          <div className="testi-stars">
            <span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span>
          </div>
          <p className="testi-text">"The pre-wedding song video turned out like a Bollywood production! Everyone at the wedding was asking who made it. Worth every rupee and more."</p>
          <div className="testi-author">
            <div className="testi-avatar">R</div>
            <div>
              <div className="testi-name">Ramya &amp; Deepak</div>
              <div className="testi-event">Pre-Wedding Shoot · Ooty, Nov 2025</div>
              <div className="testi-google">★ Google Review</div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <div className="testi-controls">
      <button className="testi-btn" id="testiPrev" aria-label="Previous">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button className="testi-btn" id="testiNext" aria-label="Next">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  </section>

  {/*  ═══════════════════════════════════════
       COMING SOON
  ═══════════════════════════════════════  */}
  <section id="coming-soon">
    <div className="teaser-box" data-aos="fade-up">
      <div className="teaser-glow"></div>
      <div className="teaser-tag">Coming Soon</div>
      <h2 className="teaser-title gold-text">Arrow Events</h2>
      <p className="teaser-desc">Arrow Events soon.</p>
      <a href="https://wa.me/917871843156?text=Hi%2C%20I%27m%20interested%20in%20Arrow%20Events%20LED%20Wall%20%26%20Production%20services." target="_blank" rel="noopener" className="btn-primary">
        Express Interest on WhatsApp
      </a>
    </div>
  </section>

  {/*  ═══════════════════════════════════════
       FOOTER
  ═══════════════════════════════════════  */}
  <footer id="footer">
    <div className="footer-grid">
      <div>
        <h3 className="footer-brand-name gold-text">ARROW MEDIA</h3>
        <p className="footer-tagline">Capturing Your Unforgettable Moments, Perfectly Framed.</p>

        <div className="footer-contact-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.95 11 19.79 19.79 0 01.88 2.18 2 2 0 012.86 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/></svg>
          <a href="tel:+917871843156">+91 78718 43156</a>
        </div>
        <div className="footer-contact-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
          <a href="https://maps.app.goo.gl/gcK8s3irUtHZiU2u8" target="_blank" rel="noopener" style={{color: 'var(--gold)', textDecoration: 'none'}}>Our Studio: Arrow Media</a>
        </div>

        <div className="footer-social">
          <a href="https://www.youtube.com/@arrowmediatn" target="_blank" rel="noopener" className="social-link" aria-label="YouTube">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener" className="social-link" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="https://wa.me/917871843156" target="_blank" rel="noopener" className="social-link" aria-label="WhatsApp">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </a>
        </div>
      </div>

      <div>
        <h4 className="footer-col-title">Quick Links</h4>
        <ul className="footer-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#packages">Packages</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#testimonials">Reviews</a></li>
          <li><a href="#booking">Book Now</a></li>
        </ul>
      </div>

      <div>
        <h4 className="footer-col-title">Coverage Areas</h4>
        <ul className="footer-links">
          <li><a href="#booking">Whole TN</a></li>
          <li><a href="#booking">Rest of India</a></li>
        </ul>
      </div>
    </div>

    <div className="footer-bottom">
      <p className="footer-copy">© 2025 Arrow Media. All rights reserved. Tamil Nadu, India.</p>
      <p className="footer-copy">Crafted with ♥ for South India's finest celebrations.</p>
    </div>
  </footer>

  {/*  ═══════════════════════════════════════
       WHATSAPP FAB
  ═══════════════════════════════════════  */}
  <div id="wa-fab">
    <div className="wa-tooltip" id="waTooltip">Hi Arrow Media, I'm interested!</div>
    <a href="https://wa.me/917871843156?text=Hi%20Arrow%20Media%2C%20I%27d%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noopener" className="wa-btn" id="waFabBtn" aria-label="Chat on WhatsApp">
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    </a>
  </div>

  {/*  AOS Library  */}
  

  

    </>
  );
}
