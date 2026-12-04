import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Apple-monochrome Software Engineering architectural backdrop for the Hero flanks.
 * Pure #FFFFFF studio canvas with hairline graphite traces and compositor-only
 * transforms/opacity so animations remain 60fps with zero color washes.
 */
export const EngineeringBackdropMotion: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Ultra-subtle Apple hairline architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(29, 29, 31, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(29, 29, 31, 0.032) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 88% 78% at 50% 38%, black 32%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 78% at 50% 38%, black 32%, transparent 100%)',
        }}
      />

      {/* Left Flank: Compiler System-Bus Tracks + Compositor-Only Packet Motion */}
      <div className="hidden xl:block absolute left-4 2xl:left-12 top-24 w-[220px] h-[440px]">
        <svg viewBox="0 0 260 520" fill="none" className="w-full h-full opacity-85">
          <path
            d="M 36 40 L 36 168 L 128 168 L 128 310 L 58 310 L 58 450"
            stroke="#1D1D1F"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <path
            d="M 188 84 L 128 84 L 128 168"
            stroke="#1D1D1F"
            strokeOpacity="0.11"
            strokeWidth="1.25"
          />
          <circle cx="36" cy="40" r="3.5" fill="#FFFFFF" stroke="#6E6E73" strokeWidth="1.5" />
          <circle cx="128" cy="168" r="4" fill="#FFFFFF" stroke="#1D1D1F" strokeWidth="1.5" />
          <circle cx="58" cy="450" r="3.5" fill="#FFFFFF" stroke="#6E6E73" strokeWidth="1.5" />
        </svg>

        {!prefersReduced && (
          <motion.span
            className="absolute left-0 top-0 w-2 h-2 rounded-full bg-[#1D1D1F]/70"
            animate={{
              x: [27, 27, 105, 105, 45, 45],
              y: [30, 138, 138, 258, 258, 376],
              opacity: [0, 1, 1, 1, 1, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'linear',
              times: [0, 0.22, 0.42, 0.68, 0.82, 1],
            }}
          />
        )}
      </div>

      {/* Right Flank: AI Evaluation Pipeline + Compositor-Only Packet Motion */}
      <div className="hidden xl:block absolute right-4 2xl:right-12 top-24 w-[220px] h-[440px]">
        <svg viewBox="0 0 260 520" fill="none" className="w-full h-full opacity-85">
          <path
            d="M 224 44 L 224 184 L 132 184 L 132 332 L 204 332 L 204 456"
            stroke="#1D1D1F"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <path
            d="M 72 96 L 132 96 L 132 184"
            stroke="#1D1D1F"
            strokeOpacity="0.11"
            strokeWidth="1.25"
          />
          <circle cx="224" cy="44" r="3.5" fill="#FFFFFF" stroke="#6E6E73" strokeWidth="1.5" />
          <circle cx="132" cy="184" r="4" fill="#FFFFFF" stroke="#1D1D1F" strokeWidth="1.5" />
          <circle cx="204" cy="456" r="3.5" fill="#FFFFFF" stroke="#6E6E73" strokeWidth="1.5" />
        </svg>

        {!prefersReduced && (
          <motion.span
            className="absolute left-0 top-0 w-2 h-2 rounded-full bg-[#1D1D1F]/70"
            animate={{
              x: [186, 186, 108, 108, 169, 169],
              y: [34, 152, 152, 277, 277, 381],
              opacity: [0, 1, 1, 1, 1, 0],
            }}
            transition={{
              duration: 6.0,
              repeat: Infinity,
              ease: 'linear',
              delay: 1.0,
              times: [0, 0.24, 0.42, 0.68, 0.84, 1],
            }}
          />
        )}
      </div>

      {/* Quiet Floating Syntax & Complexity Motifs on Outer Margins */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden xl:flex absolute left-10 2xl:left-16 top-[220px] px-3 py-1.5 rounded-lg bg-[#F5F5F7]/90 border border-black/[0.08] text-[11px] font-mono-code text-[#6E6E73]"
      >
        {'<TypeSafe />'}
      </motion.div>

      <motion.div
        animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="hidden xl:flex absolute right-10 2xl:right-16 top-[248px] px-3 py-1.5 rounded-lg bg-[#F5F5F7]/90 border border-black/[0.08] text-[11px] font-mono-code text-[#6E6E73]"
      >
        {'SELECT * FROM stack'}
      </motion.div>

      <motion.div
        animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
        className="hidden xl:flex absolute left-14 2xl:left-24 top-[480px] px-3 py-1.5 rounded-lg bg-[#F5F5F7]/90 border border-black/[0.08] text-[11px] font-mono-code text-[#6E6E73]"
      >
        {'JWT · RBAC'}
      </motion.div>

      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 7.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="hidden xl:flex absolute right-14 2xl:right-24 top-[500px] px-3 py-1.5 rounded-lg bg-[#F5F5F7]/90 border border-black/[0.08] text-[11px] font-mono-code text-[#6E6E73]"
      >
        {'O(log n)'}
      </motion.div>
    </div>
  );
};
