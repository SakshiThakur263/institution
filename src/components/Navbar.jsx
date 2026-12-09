import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, User, Lock, Menu, X } from 'lucide-react';
import { INSTITUTE } from '../data/instituteData';

export default function Navbar({ onOpenDemo, onOpenFaculty }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#top' },
    { label: 'ABOUT US', href: '#about' },
    { label: 'PROGRAMS', href: '#programs' },
    { label: 'MODES', href: '#modes' },
    { label: 'FACULTY', href: '#faculty' },
    { label: 'RESULTS', href: '#results' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-slate-900/10' : 'border-b border-slate-200/80'
      }`}
    >
      {/* Top Utility Bar — Deep Royal Navy */}
      <div className="bg-[#0B2241] text-slate-200 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#D4942A]" />
              {INSTITUTE.address}
            </span>
            <a
              href={`tel:${INSTITUTE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E7AE48] transition"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4942A]" />
              {INSTITUTE.phone}
            </a>
            <a
              href={`mailto:${INSTITUTE.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#E7AE48] transition"
            >
              <Mail className="h-3.5 w-3.5 text-[#D4942A]" />
              {INSTITUTE.email}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#portal"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#E7AE48] transition"
            >
              <User className="h-3.5 w-3.5 text-[#D4942A]" />
              Parent Portal
            </a>
            <button
              onClick={onOpenFaculty}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#E7AE48] transition cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-[#D4942A]" />
              Faculty Login
            </button>
          </div>
        </div>
      </div>

      {/* Main White Prestige Navbar */}
      <div className="bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Institute Crest Logo */}
          <a href="#top" className="group flex items-center gap-3">
            <svg viewBox="0 0 48 52" className="h-11 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <path
                d="M24 2 L44 9 V25 C44 37 35 46 24 50 C13 46 4 37 4 25 V9 Z"
                fill="#0B2241"
                stroke="#D4942A"
                strokeWidth="2.5"
              />
              <path
                d="M24 7 L39 12.5 V24.5 C39 34 32 41 24 44.5 C16 41 9 34 9 24.5 V12.5 Z"
                fill="none"
                stroke="#D4942A"
                strokeWidth="1"
                opacity="0.7"
              />
              <text
                x="24"
                y="31"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Playfair Display, Georgia, serif"
                fontWeight="700"
                fontSize="20"
              >
                B
              </text>
            </svg>
            <div>
              <span className="font-serif-display block text-lg font-extrabold tracking-wide text-[#0B2241] leading-none uppercase">
                {INSTITUTE.shortName}
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase mt-1">
                COACHING INSTITUTE
              </span>
            </div>
          </a>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs font-semibold tracking-wider text-slate-700 hover:text-[#0B2241] transition after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#D4942A] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Gold CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => onOpenDemo()}
              className="btn-shimmer rounded-md bg-[#D4942A] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white shadow-sm hover:bg-[#BA7D1A] transition cursor-pointer"
            >
              BOOK FREE DEMO
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden rounded-lg p-2 text-[#0B2241] hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-bold tracking-wider text-slate-700 hover:bg-slate-100 hover:text-[#0B2241]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="w-full rounded-md bg-[#D4942A] px-4 py-2.5 text-xs font-bold tracking-wider uppercase text-white"
            >
              BOOK FREE DEMO
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenFaculty();
              }}
              className="w-full rounded-md border border-[#0B2241]/20 px-4 py-2.5 text-xs font-bold tracking-wider uppercase text-[#0B2241]"
            >
              JOIN AS FACULTY
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
