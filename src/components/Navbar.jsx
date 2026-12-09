import React, { useEffect, useState } from 'react';
import { GraduationCap, PhoneCall, Menu, X, Sparkles, UserPlus } from 'lucide-react';
import { INSTITUTE } from '../data/instituteData';

export default function Navbar({ onOpenDemo, onOpenFaculty }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Modes', href: '#modes' },
    { label: 'Courses', href: '#courses' },
    { label: 'Whom We Serve', href: '#serve' },
    { label: 'Portal', href: '#platform' },
    { label: 'Faculty', href: '#faculty' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Ask Anything', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090D16]/90 border-b border-white/10 shadow-xl shadow-black/25 backdrop-blur-xl'
          : 'bg-[#090D16]/95 border-b border-white/10 backdrop-blur-md'
      }`}
    >
      {/* Top Info Strip */}
      <div className="bg-gradient-to-r from-[#007A88] via-[#0097A7] to-[#E11D74] text-white text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-0.5 font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
              <Sparkles className="h-3 w-3 text-amber-200" /> Admissions 2026–27 • Free Demo Class
            </span>
            <span className="hidden md:inline text-white/75">|</span>
            <span className="hidden md:inline text-white/90">{INSTITUTE.exampleNote}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${INSTITUTE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-amber-200 transition"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {INSTITUTE.phone}
            </a>
            <button
              onClick={onOpenFaculty}
              className="hidden sm:inline-flex items-center gap-1 text-white/90 hover:text-white transition cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Join as Faculty
            </button>
          </div>
        </div>
      </div>

      {/* Main Dark Glass Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E11D74] to-[#0097A7] text-white shadow-md shadow-pink-500/20 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="font-heading block text-lg font-extrabold tracking-tight text-white leading-none">
              {INSTITUTE.shortName}
            </span>
            <span className="text-[11px] font-semibold tracking-wide text-teal-300">
              COACHING INSTITUTE
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-slate-300 hover:text-white transition after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-[#E11D74] after:to-[#0097A7] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenFaculty}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-teal-400/50 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            Become a Tutor
          </button>
          <button
            onClick={() => onOpenDemo()}
            className="btn-shimmer rounded-xl bg-gradient-to-r from-[#E11D74] to-[#DB2777] px-4 py-2 text-sm font-bold text-white shadow-lg shadow-pink-600/30 hover:brightness-110 transition cursor-pointer"
          >
            Book Free Demo
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden rounded-lg p-2 text-slate-200 hover:bg-white/10 cursor-pointer"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0D1320] px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="w-full rounded-xl bg-[#E11D74] px-4 py-2.5 text-sm font-bold text-white"
            >
              Book Free Demo Class
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenFaculty();
              }}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200"
            >
              Join as Faculty / Tutor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
