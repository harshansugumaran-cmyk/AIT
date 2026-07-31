import React from 'react';

export default function AitLogo({ className = "h-10", showSubtext = true, darkText = false }) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Sun + A Logo SVG */}
      <div className="relative flex-shrink-0 w-11 h-11 flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Sun Rays */}
          <g fill="#F97316">
            <path d="M 60 10 L 68 28 L 52 28 Z" />
            <path d="M 95 25 L 90 44 L 78 32 Z" />
            <path d="M 110 60 L 92 68 L 92 52 Z" />
            <path d="M 95 95 L 78 88 L 90 76 Z" />
            <path d="M 60 110 L 52 92 L 68 92 Z" />
            <path d="M 25 95 L 30 76 L 42 88 Z" />
            <path d="M 10 60 L 28 52 L 28 68 Z" />
            <path d="M 25 25 L 42 32 L 30 44 Z" />
          </g>
          {/* Outer Sun Ring */}
          <circle cx="60" cy="60" r="34" fill="none" stroke="#F97316" strokeWidth="8" />
          {/* Inner Blue Triangle/A Symbol */}
          <path d="M 60 38 L 80 82 L 40 82 Z" fill="#1E3A8A" />
          <path d="M 60 52 L 70 74 L 50 74 Z" fill="#FFFFFF" />
          <circle cx="60" cy="66" r="5" fill="#1E3A8A" />
        </svg>
      </div>

      {/* College Name & Tagline */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className={`font-display font-extrabold tracking-tight text-lg leading-tight ${darkText ? 'text-white' : 'text-slate-900'}`}>
            ADITHYA
          </span>
          <span className="text-orange-500 font-extrabold text-lg leading-tight">INSTITUTE</span>
        </div>
        <span className={`text-[10px] font-semibold tracking-wider uppercase ${darkText ? 'text-blue-200' : 'text-brand-900'}`}>
          OF TECHNOLOGY
        </span>
        {showSubtext && (
          <span className="text-[9px] font-medium text-slate-500 -mt-0.5 tracking-tight hidden sm:block">
            Accredited by NAAC with A+ Grade
          </span>
        )}
      </div>
    </div>
  );
}
