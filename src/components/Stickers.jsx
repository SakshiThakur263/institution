import React from 'react';
import { motion } from './Motion';

/**
 * Custom illustrated stickers with organic pastel blobs, hand-drawn loop outlines,
 * and vibrant teal circular speech-bubble badges matching the pink/teal coaching aesthetic.
 */

export function StudentBlobSticker() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      whileHover={{ y: -6, rotate: -1 }}
      className="relative mx-auto w-64 sm:w-72 select-none"
    >
      <svg viewBox="0 0 320 300" className="w-full h-auto drop-shadow-sm">
        <defs>
          <radialGradient id="skinStudent" cx="45%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFE0C8" />
            <stop offset="70%" stopColor="#F5BC96" />
            <stop offset="100%" stopColor="#E09A72" />
          </radialGradient>
          <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5EFE6" />
            <stop offset="100%" stopColor="#D6CFC2" />
          </linearGradient>
          <linearGradient id="bagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5533D" />
            <stop offset="100%" stopColor="#A93226" />
          </linearGradient>
        </defs>

        {/* Pastel Sky-Blue Organic Blob */}
        <path
          d="M52,70 C95,18 220,15 268,68 C312,118 298,225 246,262 C192,298 78,292 38,242 C2,196 12,118 52,70 Z"
          fill="#B9D5E7"
        />
        {/* Hand-drawn Outer Loop Stroke */}
        <path
          d="M36,92 C66,22 204,10 272,56 C324,90 314,208 250,248 C186,288 70,276 28,220 C-4,178 12,148 36,92 Z"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="2.5"
        />

        {/* Soft Floor Shadow */}
        <ellipse cx="160" cy="264" rx="54" ry="10" fill="#8FB4CC" opacity="0.55" />

        {/* Backpack */}
        <rect x="108" y="138" width="96" height="72" rx="22" fill="url(#bagGrad)" />
        <rect x="118" y="168" width="44" height="32" rx="10" fill="#C0392B" />
        <rect x="115" y="148" width="22" height="8" rx="4" fill="#0097A7" />

        {/* Legs & Sneakers */}
        <rect x="134" y="212" width="20" height="24" rx="6" fill="#334155" />
        <rect x="164" y="212" width="20" height="24" rx="6" fill="#334155" />
        <rect x="136" y="232" width="16" height="20" rx="5" fill="#F5BC96" />
        <rect x="166" y="232" width="16" height="20" rx="5" fill="#F5BC96" />
        <path d="M128,250 h28 a6,6 0 0 1 6,6 v5 h-38 v-5 a6,6 0 0 1 4,-6 z" fill="#FFFFFF" stroke="#E2E8F0" />
        <path d="M162,250 h28 a6,6 0 0 1 6,6 v5 h-38 v-5 a6,6 0 0 1 4,-6 z" fill="#FFFFFF" stroke="#E2E8F0" />
        <path d="M124,259 h38" stroke="#E5533D" strokeWidth="3" strokeLinecap="round" />
        <path d="M158,259 h38" stroke="#E5533D" strokeWidth="3" strokeLinecap="round" />

        {/* Hoodie Body */}
        <path
          d="M124,142 C124,132 196,132 196,142 L204,214 C204,222 116,222 116,214 Z"
          fill="url(#hoodieGrad)"
        />
        {/* Backpack Straps */}
        <path d="M136,142 Q132,175 138,204" stroke="#8B4513" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M184,142 Q188,175 182,204" stroke="#8B4513" strokeWidth="7" strokeLinecap="round" fill="none" />

        {/* Arms & Hands */}
        <path d="M124,148 Q108,180 118,202" stroke="#E6DFD3" strokeWidth="16" strokeLinecap="round" fill="none" />
        <path d="M196,148 Q212,180 202,202" stroke="#E6DFD3" strokeWidth="16" strokeLinecap="round" fill="none" />
        <circle cx="118" cy="204" r="9" fill="#F5BC96" />
        <circle cx="202" cy="204" r="9" fill="#F5BC96" />

        {/* Head & Hair */}
        <circle cx="114" cy="96" r="10" fill="#F2AE84" />
        <circle cx="206" cy="96" r="10" fill="#F2AE84" />
        <ellipse cx="160" cy="92" rx="46" ry="44" fill="url(#skinStudent)" />
        {/* Hair */}
        <path
          d="M114,82 C112,44 142,26 168,30 C198,34 212,56 206,84 C194,66 178,62 158,64 C138,66 124,72 114,82 Z"
          fill="#5C3A28"
        />
        <path
          d="M132,42 C148,22 184,22 196,46 C180,36 154,36 132,42 Z"
          fill="#784E37"
        />

        {/* Big Friendly Eyes + Round Glasses */}
        <circle cx="141" cy="92" r="11" fill="#FFFFFF" />
        <circle cx="179" cy="92" r="11" fill="#FFFFFF" />
        <circle cx="142" cy="92" r="6.5" fill="#3B2316" />
        <circle cx="178" cy="92" r="6.5" fill="#3B2316" />
        <circle cx="144" cy="90" r="2.2" fill="#FFFFFF" />
        <circle cx="180" cy="90" r="2.2" fill="#FFFFFF" />

        {/* Glasses Frames */}
        <circle cx="141" cy="92" r="16" fill="none" stroke="#1E293B" strokeWidth="4" />
        <circle cx="179" cy="92" r="16" fill="none" stroke="#1E293B" strokeWidth="4" />
        <path d="M157,92 H163" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />

        {/* Rosy Cheeks & Smile */}
        <ellipse cx="128" cy="106" rx="7" ry="4" fill="#F48FB1" opacity="0.45" />
        <ellipse cx="192" cy="106" rx="7" ry="4" fill="#F48FB1" opacity="0.45" />
        <ellipse cx="160" cy="103" rx="5" ry="3.5" fill="#E89A74" />
        <path d="M148,116 Q160,126 172,116" fill="none" stroke="#7C3AED" strokeWidth="0" />
        <path d="M148,115 Q160,125 172,115" fill="none" stroke="#7A3E2E" strokeWidth="3" strokeLinecap="round" />
      </svg>

      {/* Floating Sticker Badge */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-2 top-6 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-sky-700 shadow-md border border-sky-100"
      >
        1-on-1 Focus ★
      </motion.div>
    </motion.div>
  );
}

export function TutorBlobSticker() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      whileHover={{ y: -6, rotate: 1 }}
      className="relative mx-auto w-64 sm:w-72 select-none"
    >
      <svg viewBox="0 0 320 300" className="w-full h-auto drop-shadow-sm">
        <defs>
          <radialGradient id="skinTutor" cx="45%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFE2CB" />
            <stop offset="75%" stopColor="#F4B790" />
            <stop offset="100%" stopColor="#DC956C" />
          </radialGradient>
          <linearGradient id="hairTutor" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7E482A" />
            <stop offset="100%" stopColor="#4A2714" />
          </linearGradient>
        </defs>

        {/* Warm Peach Organic Blob */}
        <path
          d="M58,54 C112,18 228,32 268,94 C308,156 292,248 224,272 C154,296 58,284 32,226 C6,168 12,86 58,54 Z"
          fill="#ECC9A3"
        />
        {/* Hand-drawn Warm Brown Loop */}
        <path
          d="M36,88 C86,28 216,24 268,78 C314,126 304,228 242,262 C180,296 64,274 28,216 C2,174 14,114 36,88 Z"
          fill="none"
          stroke="#A68B6D"
          strokeWidth="2.5"
        />

        {/* Back Hair */}
        <ellipse cx="160" cy="116" rx="54" ry="62" fill="url(#hairTutor)" />

        {/* Blazer & Orange Scarf */}
        <path
          d="M104,258 L118,178 C124,162 196,162 202,178 L216,258 Z"
          fill="#475569"
        />
        <path
          d="M138,172 L160,218 L182,172 Z"
          fill="#FFFFFF"
        />
        {/* Signature Orange Scarf */}
        <path
          d="M128,168 Q160,192 192,168 Q186,196 160,198 Q134,196 128,168 Z"
          fill="#F97316"
        />
        <path d="M150,188 L142,232 L162,232 L164,192 Z" fill="#EA580C" />

        {/* Pen Held in Hand */}
        <path d="M84,216 L112,238" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <circle cx="114" cy="240" r="11" fill="#F4B790" />

        {/* Face */}
        <rect x="148" y="142" width="24" height="28" rx="10" fill="#E8A27A" />
        <ellipse cx="160" cy="108" rx="40" ry="44" fill="url(#skinTutor)" />

        {/* Front Wavy Hair */}
        <path
          d="M116,104 C114,64 144,44 176,48 C202,52 214,76 206,108 C194,82 174,72 152,78 C134,82 124,94 116,104 Z"
          fill="url(#hairTutor)"
        />

        {/* Eyes + Stylish Glasses */}
        <circle cx="143" cy="108" r="9.5" fill="#FFFFFF" />
        <circle cx="177" cy="108" r="9.5" fill="#FFFFFF" />
        <circle cx="144" cy="108" r="5.5" fill="#3B2316" />
        <circle cx="176" cy="108" r="5.5" fill="#3B2316" />
        <circle cx="146" cy="106" r="2" fill="#FFFFFF" />
        <circle cx="178" cy="106" r="2" fill="#FFFFFF" />

        <rect x="126" y="96" width="30" height="22" rx="8" fill="none" stroke="#1E293B" strokeWidth="3.2" />
        <rect x="164" y="96" width="30" height="22" rx="8" fill="none" stroke="#1E293B" strokeWidth="3.2" />
        <path d="M156,106 H164" stroke="#1E293B" strokeWidth="3.2" />

        {/* Smile */}
        <ellipse cx="131" cy="120" rx="6" ry="3.5" fill="#F48FB1" opacity="0.45" />
        <ellipse cx="189" cy="120" rx="6" ry="3.5" fill="#F48FB1" opacity="0.45" />
        <path d="M148,131 Q160,141 172,131" fill="none" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="absolute -left-2 top-8 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-pink-600 shadow-md border border-pink-100"
      >
        Verified Faculty ✓
      </motion.div>
    </motion.div>
  );
}

export function SchoolBlobSticker() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      whileHover={{ y: -6, rotate: -1 }}
      className="relative mx-auto w-64 sm:w-72 select-none"
    >
      <svg viewBox="0 0 320 300" className="w-full h-auto drop-shadow-sm">
        {/* Soft Mint-Teal Blob */}
        <path
          d="M52,66 C98,22 224,20 268,72 C310,122 296,228 238,262 C180,296 76,284 36,232 C-2,182 14,104 52,66 Z"
          fill="#BFEAE6"
        />
        <path
          d="M34,94 C72,28 214,18 268,66 C318,112 308,218 244,254 C180,290 66,272 28,216 C2,178 14,132 34,94 Z"
          fill="none"
          stroke="#5FA8A3"
          strokeWidth="2.5"
        />

        {/* Stylized 3D School Campus Card */}
        <rect x="64" y="114" width="192" height="118" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <path d="M56,120 L160,64 L264,120 Z" fill="#0097A7" />
        <rect x="132" y="162" width="56" height="70" rx="8" fill="#E11D74" />
        <rect x="148" y="176" width="24" height="56" rx="4" fill="#FCE7F3" />

        {/* Clock & Windows */}
        <circle cx="160" cy="100" r="14" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" />
        <path d="M160,92 V100 L166,103" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        <rect x="82" y="142" width="34" height="28" rx="6" fill="#BAE6FD" />
        <rect x="204" y="142" width="34" height="28" rx="6" fill="#BAE6FD" />
        <rect x="82" y="182" width="34" height="28" rx="6" fill="#BAE6FD" />
        <rect x="204" y="182" width="34" height="28" rx="6" fill="#BAE6FD" />
      </svg>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        className="absolute -right-2 bottom-8 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-teal-700 shadow-md border border-teal-100"
      >
        School &amp; College Tie-Ups
      </motion.div>
    </motion.div>
  );
}

export function PlacementBlobSticker() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      whileHover={{ y: -6, rotate: 1 }}
      className="relative mx-auto w-64 sm:w-72 select-none"
    >
      <svg viewBox="0 0 320 300" className="w-full h-auto drop-shadow-sm">
        {/* Soft Blush Pink Organic Blob */}
        <path
          d="M54,60 C108,16 226,24 270,82 C312,138 294,238 232,268 C170,298 68,282 32,224 C-2,170 12,96 54,60 Z"
          fill="#F9D5E5"
        />
        <path
          d="M36,92 C78,26 218,22 272,72 C320,118 304,224 240,258 C176,292 64,274 28,216 C2,174 14,126 36,92 Z"
          fill="none"
          stroke="#DB7093"
          strokeWidth="2.5"
        />

        {/* Graduate / Placement Learner Character */}
        <ellipse cx="160" cy="252" rx="52" ry="10" fill="#E6A9C3" opacity="0.6" />
        <path d="M114,244 L124,168 C130,154 190,154 196,168 L206,244 Z" fill="#0097A7" />
        <path d="M148,162 L160,192 L172,162 Z" fill="#FFFFFF" />
        <path d="M157,170 L160,218 L163,170 Z" fill="#E11D74" />

        {/* Laptop in front */}
        <rect x="116" y="188" width="88" height="54" rx="8" fill="#1E293B" />
        <rect x="122" y="194" width="76" height="42" rx="4" fill="#E0F2FE" />
        <circle cx="160" cy="215" r="7" fill="#E11D74" />

        {/* Head + Grad Cap */}
        <ellipse cx="160" cy="108" rx="38" ry="40" fill="#F5BC96" />
        <path d="M122,102 C122,68 144,56 168,58 C194,60 202,78 198,102 Z" fill="#1E293B" />
        {/* Graduation Cap */}
        <polygon points="108,74 160,52 212,74 160,94" fill="#1E293B" />
        <rect x="136" y="78" width="48" height="14" rx="4" fill="#334155" />
        <path d="M206,76 V106" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="206" cy="108" r="4" fill="#F59E0B" />

        {/* Eyes & Smile */}
        <circle cx="145" cy="112" r="5" fill="#1E293B" />
        <circle cx="175" cy="112" r="5" fill="#1E293B" />
        <ellipse cx="133" cy="122" rx="6" ry="3.5" fill="#F48FB1" opacity="0.5" />
        <ellipse cx="187" cy="122" rx="6" ry="3.5" fill="#F48FB1" opacity="0.5" />
        <path d="M148,128 Q160,138 172,128" fill="none" stroke="#7A3E2E" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        className="absolute -left-2 bottom-8 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-pink-600 shadow-md border border-pink-100"
      >
        GD &amp; Interview Ready 🚀
      </motion.div>
    </motion.div>
  );
}

/**
 * 3 Teal Circular Cartoon Stickers with Animated Speech Bubbles ("...")
 * for the blush-pink "Ask Anything!" section.
 */
export function AskCartoonStickers() {
  return (
    <div className="relative mx-auto max-w-md py-4 select-none">
      <div className="grid grid-cols-2 gap-4 items-center">
        {/* Sticker 1: Student with Laptop */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.06 }}
          className="relative flex justify-center"
        >
          <svg viewBox="0 0 180 170" className="w-40 sm:w-44 h-auto">
            <circle cx="96" cy="86" r="68" fill="#0097A7" />
            {/* Hair & Head */}
            <path d="M62,74 C58,42 84,26 112,32 C134,36 142,58 134,82 Z" fill="#1E293B" />
            <ellipse cx="96" cy="82" rx="34" ry="30" fill="#FCA58E" />
            {/* Rosy Cheeks & Happy Eyes */}
            <circle cx="82" cy="78" r="6" fill="#1E293B" />
            <circle cx="110" cy="78" r="6" fill="#1E293B" />
            <circle cx="84" cy="76" r="2" fill="#FFFFFF" />
            <circle cx="112" cy="76" r="2" fill="#FFFFFF" />
            <circle cx="72" cy="88" r="6" fill="#F43F5E" opacity="0.55" />
            <circle cx="120" cy="88" r="6" fill="#F43F5E" opacity="0.55" />
            <path d="M90,94 Q96,102 102,94 Z" fill="#9F1239" />
            {/* Striped Shirt + White Laptop */}
            <path d="M66,112 H126 L132,148 H60 Z" fill="#0284C7" />
            <path d="M65,122 H127 M63,132 H129" stroke="#1E293B" strokeWidth="4" />
            <polygon points="74,118 124,118 116,148 66,148" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="95" cy="133" r="3" fill="#E11D74" />
          </svg>
          {/* Floating Speech Bubble */}
          <motion.div
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="absolute -left-2 bottom-4 rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm"
          >
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-700" />
              <span className="h-2 w-2 rounded-full bg-rose-700" />
              <span className="h-2 w-2 rounded-full bg-rose-700" />
            </div>
          </motion.div>
        </motion.div>

        {/* Sticker 2: Tutor on Phone in Pink Jacket */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          whileHover={{ scale: 1.06 }}
          className="relative flex justify-center mt-6"
        >
          <svg viewBox="0 0 180 170" className="w-40 sm:w-44 h-auto">
            <circle cx="92" cy="86" r="68" fill="#0097A7" />
            {/* Magenta Hair & Face */}
            <path d="M52,86 C48,42 74,24 100,28 C126,32 140,56 134,92 Z" fill="#831843" />
            <ellipse cx="92" cy="82" rx="33" ry="29" fill="#FCA58E" />
            {/* Happy Closed Eyes */}
            <path d="M74,78 Q80,84 86,78" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <path d="M98,78 Q104,84 110,78" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="69" cy="88" r="6" fill="#F43F5E" opacity="0.55" />
            <circle cx="115" cy="88" r="6" fill="#F43F5E" opacity="0.55" />
            <path d="M86,93 Q92,99 98,93" fill="none" stroke="#831843" strokeWidth="2.8" strokeLinecap="round" />
            {/* Pink Jacket + Phone */}
            <path d="M60,112 Q92,106 124,112 L130,148 H54 Z" fill="#EC4899" />
            <path d="M84,110 L92,144 L100,110 Z" fill="#FFFFFF" />
            <rect x="118" y="76" width="12" height="22" rx="3" fill="#FFFFFF" stroke="#CBD5E1" transform="rotate(15 124 87)" />
          </svg>
          <motion.div
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            className="absolute -left-5 top-3 rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm"
          >
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-700" />
              <span className="h-2 w-2 rounded-full bg-rose-700" />
              <span className="h-2 w-2 rounded-full bg-rose-700" />
            </div>
          </motion.div>
        </motion.div>

        {/* Sticker 3: Curly-Hair Student Calling (Centered Below) */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          whileHover={{ scale: 1.06 }}
          className="col-span-2 relative flex justify-center -mt-3"
        >
          <svg viewBox="0 0 180 170" className="w-40 sm:w-44 h-auto">
            <circle cx="90" cy="86" r="68" fill="#0097A7" />
            {/* Curly Hair */}
            <circle cx="64" cy="54" r="18" fill="#0F172A" />
            <circle cx="90" cy="44" r="20" fill="#0F172A" />
            <circle cx="116" cy="54" r="18" fill="#0F172A" />
            <circle cx="56" cy="76" r="16" fill="#0F172A" />
            <circle cx="124" cy="76" r="16" fill="#0F172A" />
            <ellipse cx="90" cy="84" rx="32" ry="29" fill="#F99A7E" />
            {/* Eyes + Smile */}
            <circle cx="77" cy="80" r="6" fill="#1E293B" />
            <circle cx="103" cy="80" r="6" fill="#1E293B" />
            <circle cx="79" cy="78" r="2" fill="#FFFFFF" />
            <circle cx="105" cy="78" r="2" fill="#FFFFFF" />
            <circle cx="67" cy="90" r="5.5" fill="#E11D48" opacity="0.5" />
            <circle cx="113" cy="90" r="5.5" fill="#E11D48" opacity="0.5" />
            <path d="M84,96 Q90,104 96,96 Z" fill="#881337" />
            {/* White Top & Yellow Bow */}
            <path d="M62,114 H118 L124,148 H56 Z" fill="#FFFFFF" />
            <circle cx="90" cy="122" r="5" fill="#FACC15" />
            <rect x="58" y="84" width="11" height="20" rx="3" fill="#881337" transform="rotate(-18 63 94)" />
          </svg>
          <motion.div
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 2.3, repeat: Infinity, delay: 0.9 }}
            className="absolute right-8 sm:right-14 bottom-6 rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm"
          >
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-700" />
              <span className="h-2 w-2 rounded-full bg-rose-700" />
              <span className="h-2 w-2 rounded-full bg-rose-700" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
