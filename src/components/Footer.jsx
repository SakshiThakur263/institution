import React, { useState } from 'react';
import { MapPin, Phone, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { INSTITUTE } from '../data/instituteData';

export default function Footer({ onOpenDemo, onOpenFaculty, onOpenLegal }) {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-[#0B2241] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Crest + Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 48 52" className="h-11 w-10 shrink-0">
                <path
                  d="M24 2 L44 9 V25 C44 37 35 46 24 50 C13 46 4 37 4 25 V9 Z"
                  fill="#071830"
                  stroke="#D4942A"
                  strokeWidth="2.5"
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
                <span className="font-serif-display block text-lg font-extrabold tracking-wide text-white leading-none uppercase">
                  {INSTITUTE.shortName}
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#E7AE48] uppercase mt-1">
                  COACHING INSTITUTE
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xs">
              Inspiring minds. Shaping futures. Building brighter academic outcomes through
              personalized coaching. ({INSTITUTE.exampleNote})
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li>
                <a href="#about" className="hover:text-[#E7AE48] transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-[#E7AE48] transition">
                  Programs
                </a>
              </li>
              <li>
                <a href="#modes" className="hover:text-[#E7AE48] transition">
                  Learning Modes
                </a>
              </li>
              <li>
                <a href="#faculty" className="hover:text-[#E7AE48] transition">
                  Faculty
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#E7AE48] transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Resources</h4>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li>
                <a href="#portal" className="hover:text-[#E7AE48] transition">
                  Parent Portal
                </a>
              </li>
              <li>
                <button
                  onClick={() => onOpenDemo()}
                  className="hover:text-[#E7AE48] transition cursor-pointer"
                >
                  Book Free Demo
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenFaculty}
                  className="hover:text-[#E7AE48] transition cursor-pointer"
                >
                  Faculty Login / Apply
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-[#E7AE48] transition cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-[#E7AE48] transition cursor-pointer"
                >
                  Terms &amp; Refund Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contact Us</h4>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#D4942A]" />
                <span>{INSTITUTE.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#D4942A]" />
                <span>{INSTITUTE.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#D4942A]" />
                <span>{INSTITUTE.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                Newsletter
              </div>
              {!subscribed ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                  }}
                  className="flex overflow-hidden rounded-md border border-white/15 bg-white"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="bg-[#D4942A] px-3.5 text-white hover:bg-[#BA7D1A] transition cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E7AE48]">
                  <CheckCircle2 className="h-4 w-4" /> Subscribed to exam updates!
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {INSTITUTE.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
