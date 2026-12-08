import React from 'react';
import { GraduationCap } from 'lucide-react';
import { INSTITUTE } from '../data/instituteData';

export default function Footer({ onOpenDemo, onOpenFaculty, onOpenLegal }) {
  return (
    <footer className="border-t border-teal-900/20 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0097A7]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-heading text-lg font-extrabold">{INSTITUTE.name}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {INSTITUTE.tagline}. Built as a customizable example coaching institute template —
              replace sample names, cities, and contact info in{' '}
              <code className="text-pink-300">src/data/instituteData.js</code>.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold text-white">Programs</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#courses" className="hover:text-pink-300 transition">
                  LKG – Class 12 Boards (CBSE/ICSE/IB)
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-pink-300 transition">
                  IIT-JEE &amp; NEET-UG Coaching
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-pink-300 transition">
                  Olympiads &amp; Sainik / Navodaya Prep
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-pink-300 transition">
                  Spoken English &amp; Placement Prep
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold text-white">Quick Actions</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <button onClick={() => onOpenDemo()} className="hover:text-pink-300 cursor-pointer">
                  Book a Free Demo Class
                </button>
              </li>
              <li>
                <button onClick={onOpenFaculty} className="hover:text-pink-300 cursor-pointer">
                  Join as a Tutor / Faculty
                </button>
              </li>
              <li>
                <a href="#platform" className="hover:text-pink-300 transition">
                  Student &amp; Parent Portal
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-pink-300 transition">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold text-white">Policies &amp; Info</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-pink-300 cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-pink-300 cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('refund')}
                  className="hover:text-pink-300 cursor-pointer"
                >
                  Refund &amp; Cancellation Policy
                </button>
              </li>
              <li className="pt-1 text-slate-400">{INSTITUTE.email}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {INSTITUTE.name}. All rights reserved (Example Template).
          </span>
          <span>{INSTITUTE.exampleNote}</span>
        </div>
      </div>
    </footer>
  );
}
