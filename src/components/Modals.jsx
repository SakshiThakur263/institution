import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { CITIES, INSTITUTE, LEGAL_DOCS } from '../data/instituteData';

export function DemoBookingModal({ isOpen, onClose, initialData }) {
  const [mode, setMode] = useState('1-on-1 Home Tuition');
  const [goal, setGoal] = useState('Class 9–10 Boards');
  const [city, setCity] = useState(CITIES[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (initialData?.mode) setMode(initialData.mode);
    if (initialData?.goal) setGoal(initialData.goal);
    if (initialData?.city) setCity(initialData.city);
    if (initialData?.mentor) setNotes(`Preferred mentor: ${initialData.mentor}`);
    setDone(false);
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071830]/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8 border border-slate-200">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-[#0B2241] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!done ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="space-y-4"
          >
            <div>
              <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#BA7D1A]">
                Free Trial Session
              </span>
              <h3 className="font-serif-display mt-2 text-2xl font-bold text-[#0B2241]">
                Book Your Free Demo Class
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {INSTITUTE.name} — evaluate our teaching before enrolling.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Learning Mode
                </label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                >
                  <option>1-on-1 Home Tuition</option>
                  <option>Live Interactive Online</option>
                  <option>In-Center Classroom Batches</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                >
                  {CITIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Course / Class / Exam
              </label>
              <input
                type="text"
                required
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Student / Parent Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Subjects or Notes (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Maths & Physics, evening 5–7 PM"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#D4942A] py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#BA7D1A] transition cursor-pointer"
            >
              Confirm Free Demo Booking
            </button>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-[#D4942A]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-serif-display text-xl font-bold text-[#0B2241]">
              Your Free Demo Is Scheduled!
            </h3>
            <p className="text-sm text-slate-600">
              Thanks, <span className="font-semibold text-[#0B2241]">{name}</span>. We’ve logged
              your request for <span className="font-semibold text-[#D4942A]">{goal}</span> ({mode})
              in {city}. Our counselor will confirm your slot on {phone}.
            </p>
            <button
              onClick={onClose}
              className="rounded-md bg-[#0B2241] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function FacultyModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) setSubmitted(false);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071830]/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8 border border-slate-200">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-[#0B2241] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2241]">
                Faculty &amp; Tutor Onboarding
              </span>
              <h3 className="font-serif-display mt-2 text-2xl font-bold text-[#0B2241]">
                Teach With {INSTITUTE.shortName}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Take home tuitions, live online sessions, or classroom batches on your schedule.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Full Name"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <input
              type="text"
              required
              placeholder="Primary Subjects & Classes (e.g., Physics JEE, Class 10 Maths)"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">
                <option>Home + Online Tutoring</option>
                <option>Online Only</option>
                <option>In-Center Faculty</option>
              </select>
              <input
                type="text"
                required
                placeholder="City / Locality"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#0B2241] py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#13325C] transition cursor-pointer"
            >
              Submit Educator Application
            </button>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-[#D4942A]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-serif-display text-xl font-bold text-[#0B2241]">
              Application Submitted!
            </h3>
            <p className="text-sm text-slate-600">
              Our academic coordination team will contact you within 48 hours to schedule a short
              teaching demo.
            </p>
            <button
              onClick={onClose}
              className="rounded-md bg-[#0B2241] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function LegalModal({ docKey, onClose }) {
  if (!docKey || !LEGAL_DOCS[docKey]) return null;
  const doc = LEGAL_DOCS[docKey];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071830]/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8 border border-slate-200">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-[#0B2241] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        <h3 className="font-serif-display text-xl font-bold text-[#0B2241]">{doc.title}</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
          {doc.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-6 rounded-md bg-[#0B2241] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
