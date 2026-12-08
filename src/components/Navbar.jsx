import React, { useEffect, useState } from 'react';
import { GraduationCap, PhoneCall, Menu, X, Sparkles, UserPlus } from 'lucide-react';
import { INSTITUTE } from '../data/instituteData';

export default function Navbar({ onOpenDemo, onOpenFaculty }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Learning Modes', href: '#modes' },
    { label: 'Courses', href: '#courses' },
    { label: 'Whom We Serve', href: '#serve' },
    { label: 'Platform', href: '#platform' },
    { label: 'Faculty', href: '#faculty' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Ask Anything', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-pink-100 bg-white/90 shadow-md shadow-pink-950/5 backdrop-blur-md'
          : 'border-b border-pink-100/70 bg-white/95 backdrop-blur'
      }`}
    >
      {/* Top Info Strip in Brand Teal */}
      <div className="bg-gradient-to-r from-[#007A88] via-[#0097A7] to-[#008391] text-white text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-pink-300 animate-pulse" />
              <Sparkles className="h-3 w-3 text-pink-200" /> Free Demo Class Available
            </span>
            <span className="hidden sm:inline text-teal-100/70">|</span>
            <span className="hidden sm:inline text-teal-50">{INSTITUTE.exampleNote}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${INSTITUTE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-pink-200 transition"
            >
              <PhoneCall className="h-3.5 w-3.5 text-pink-200" />
              {INSTITUTE.phone}
            </a>
            <button
              onClick={onOpenFaculty}
              className="hidden md:inline-flex items-center gap-1 text-teal-50 hover:text-white transition cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Join as Faculty
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0097A7] to-[#006978] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <span className="font-heading block text-lg font-extrabold tracking-tight text-slate-900 leading-none">
              {INSTITUTE.shortName}
            </span>
            <span className="text-[11px] font-semibold text-[#E11D74]">Coaching Institute</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-slate-700 hover:text-[#E11D74] transition after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#E11D74] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenFaculty}
            className="rounded-xl border border-teal-200 bg-teal-50/60 px-4 py-2 text-sm font-semibold text-[#007A88] hover:border-[#0097A7] hover:bg-teal-50 transition cursor-pointer"
          >
            Become a Tutor
          </button>
          <button
            onClick={() => onOpenDemo()}
            className="btn-shimmer rounded-xl bg-[#E11D74] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-pink-500/25 hover:bg-[#BE185D] transition cursor-pointer"
          >
            Book Free Demo
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden rounded-lg p-2 text-slate-700 hover:bg-pink-50 cursor-pointer"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-pink-100 bg-white px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-pink-50 hover:text-[#E11D74]"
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
              className="w-full rounded-xl bg-[#E11D74] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Book Free Demo Class
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenFaculty();
              }}
              className="w-full rounded-xl border border-teal-200 px-4 py-2.5 text-sm font-semibold text-[#007A88]"
            >
              Join as Faculty / Tutor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
