import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { CITIES, INSTITUTE, LEGAL_DOCS } from '../data/instituteData';

export function DemoBookingModal({ isOpen, onClose, initialData }) {
  const [mode, setMode] = useState('Home Tuition');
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-pink-50 hover:text-[#E11D74] cursor-pointer"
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
              <span className="rounded-full bg-[#FDEBF3] px-3 py-1 text-xs font-bold text-[#E11D74]">
                Free Trial Session
              </span>
              <h3 className="font-heading mt-2 text-2xl font-bold text-slate-900">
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
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                >
                  <option>1-on-1 Home Tuition</option>
                  <option>Home Tuition</option>
                  <option>Live Interactive Online</option>
                  <option>Live Online</option>
                  <option>In-Center Classroom Batches</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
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
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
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
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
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
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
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
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#E11D74] py-3 text-sm font-bold text-white hover:bg-[#BE185D] transition cursor-pointer"
            >
              Confirm Free Demo Booking
            </button>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-[#008391]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-900">
              Your Free Demo Is Scheduled!
            </h3>
            <p className="text-sm text-slate-600">
              Thanks, <span className="font-semibold text-slate-900">{name}</span>. We’ve logged
              your request for <span className="font-semibold text-[#E11D74]">{goal}</span> ({mode})
              in {city}. Our counselor will confirm your slot on {phone}.
            </p>
            <button
              onClick={onClose}
              className="rounded-xl bg-[#0097A7] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-pink-50 hover:text-[#E11D74] cursor-pointer"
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
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#008391]">
                Faculty &amp; Tutor Onboarding
              </span>
              <h3 className="font-heading mt-2 text-2xl font-bold text-slate-900">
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
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <input
              type="text"
              required
              placeholder="Primary Subjects & Classes (e.g., Physics JEE, Class 10 Maths)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">
                <option>Home + Online Tutoring</option>
                <option>Online Only</option>
                <option>In-Center Faculty</option>
              </select>
              <input
                type="text"
                required
                placeholder="City / Locality"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#E11D74] py-3 text-sm font-bold text-white hover:bg-[#BE185D] transition cursor-pointer"
            >
              Submit Educator Application
            </button>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-[#008391]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-900">
              Application Submitted!
            </h3>
            <p className="text-sm text-slate-600">
              Our academic coordination team will contact you within 48 hours to schedule a short
              teaching demo.
            </p>
            <button
              onClick={onClose}
              className="rounded-xl bg-[#0097A7] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-pink-50 hover:text-[#E11D74] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        <h3 className="font-heading text-xl font-bold text-slate-900">{doc.title}</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
          {doc.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-6 rounded-xl bg-[#E11D74] px-5 py-2 text-xs font-bold text-white cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
