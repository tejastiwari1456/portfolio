import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { DomainBackdropVariant } from '../utils/portfolioUtils';

interface SectionDomainMotionProps {
  variant: DomainBackdropVariant;
}

/**
 * Subtle, Apple-monochrome background animations tailored per section across
 * Software Engineering, Machine Learning, and Artificial Intelligence domains.
 * Uses strictly compositor-only transforms/opacity (zero colored background washes).
 */
export const SectionDomainMotion: React.FC<SectionDomainMotionProps> = ({
  variant,
}) => {
  const prefersReduced = useReducedMotion();

  if (variant === 'neural-attention') {
    // About: Multi-Layer Perceptron & Transformer Self-Attention Lattice
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Left Margin: Compact 3-Layer Neural Forward-Pass Graph (fits cleanly in outer gutter) */}
        <div className="hidden xl:block absolute left-2 2xl:left-8 top-44 w-[124px] h-[250px] opacity-85">
          <svg viewBox="0 0 124 250" fill="none" className="w-full h-full">
            {/* Layer 1 -> Layer 2 weights */}
            {[45, 125, 205].map((y1, i) =>
              [35, 95, 155, 215].map((y2, j) => (
                <line
                  key={`l1-${i}-${j}`}
                  x1="18"
                  y1={y1}
                  x2="64"
                  y2={y2}
                  stroke="#1D1D1F"
                  strokeOpacity="0.1"
                  strokeWidth="1"
                />
              ))
            )}
            {/* Layer 2 -> Layer 3 weights */}
            {[35, 95, 155, 215].map((y2, i) =>
              [80, 170].map((y3, j) => (
                <line
                  key={`l2-${i}-${j}`}
                  x1="64"
                  y1={y2}
                  x2="108"
                  y2={y3}
                  stroke="#1D1D1F"
                  strokeOpacity="0.11"
                  strokeWidth="1"
                />
              ))
            )}
            {[45, 125, 205].map((y) => (
              <circle
                key={`n1-${y}`}
                cx="18"
                cy={y}
                r="3.5"
                fill="#FFFFFF"
                stroke="#86868B"
                strokeWidth="1.2"
              />
            ))}
            {[35, 95, 155, 215].map((y) => (
              <circle
                key={`n2-${y}`}
                cx="64"
                cy={y}
                r="3.5"
                fill="#FFFFFF"
                stroke="#1D1D1F"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            ))}
            {[80, 170].map((y) => (
              <circle
                key={`n3-${y}`}
                cx="108"
                cy={y}
                r="4"
                fill="#FFFFFF"
                stroke="#1D1D1F"
                strokeOpacity="0.6"
                strokeWidth="1.35"
              />
            ))}
          </svg>

          {!prefersReduced && (
            <>
              <motion.span
                className="absolute left-0 top-0 w-2 h-2 rounded-full bg-[#1D1D1F]/55"
                animate={{
                  x: [14, 60, 104],
                  y: [41, 91, 76],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.span
                className="absolute left-0 top-0 w-2 h-2 rounded-full bg-[#1D1D1F]/45"
                animate={{
                  x: [14, 60, 104],
                  y: [201, 151, 166],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: 1.6,
                }}
              />
            </>
          )}
        </div>

        {/* Right Margin: Self-Attention Weight Matrix & Equation Motifs */}
        <div className="hidden lg:flex flex-col items-end gap-4 absolute right-6 xl:right-14 bottom-20">
          <div className="p-2.5 rounded-xl bg-white/80 border border-black/[0.06] grid grid-cols-4 gap-1.5">
            {[0.18, 0.55, 0.25, 0.12, 0.42, 0.15, 0.65, 0.22, 0.14, 0.35, 0.2, 0.58, 0.48, 0.22, 0.4, 0.16].map(
              (baseOpacity, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    prefersReduced
                      ? undefined
                      : { opacity: [baseOpacity * 0.65, baseOpacity, baseOpacity * 0.65] }
                  }
                  transition={{
                    duration: 3.4 + (idx % 4) * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (idx % 5) * 0.35,
                  }}
                  className="w-3.5 h-3.5 rounded-[3px] bg-[#1D1D1F]"
                  style={{ opacity: baseOpacity }}
                />
              )
            )}
          </div>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            className="px-3 py-1 rounded-lg bg-white/80 border border-black/[0.07] text-[11px] font-mono-code text-[#6E6E73]"
          >
            Attention(Q,K,V) = softmax(QKᵀ/√d)V
          </motion.span>
        </div>
      </div>
    );
  }

  if (variant === 'ast-complexity') {
    // Skills: Abstract Syntax Tree (AST) + Rotating Big-O Orbital Rings
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Top-Right Subtle Rotating Big-O Ring */}
        <div className="hidden md:block absolute -right-16 top-20 w-[300px] h-[300px]">
          <motion.svg
            viewBox="0 0 240 240"
            fill="none"
            className="w-full h-full"
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="120"
              cy="120"
              r="96"
              stroke="#1D1D1F"
              strokeOpacity="0.08"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <circle
              cx="120"
              cy="120"
              r="68"
              stroke="#1D1D1F"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
            <circle cx="120" cy="24" r="3" fill="#1D1D1F" fillOpacity="0.35" />
            <circle cx="188" cy="120" r="2.5" fill="#1D1D1F" fillOpacity="0.3" />
          </motion.svg>
          <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-[#F5F5F7]/90 border border-black/[0.06] text-[10px] font-mono-code text-[#6E6E73]">
            O(n log n)
          </span>
        </div>

        {/* Left Margin: Binary AST Tree Traversal */}
        <div className="hidden xl:block absolute left-4 2xl:left-12 bottom-24 w-[180px] h-[240px]">
          <svg viewBox="0 0 180 240" fill="none" className="w-full h-full">
            <path
              d="M 90 28 L 48 96 M 90 28 L 132 96 M 48 96 L 26 168 M 48 96 L 70 168 M 132 96 L 110 168 M 132 96 L 154 168"
              stroke="#1D1D1F"
              strokeOpacity="0.12"
              strokeWidth="1.2"
            />
            {[
              [90, 28],
              [48, 96],
              [132, 96],
              [26, 168],
              [70, 168],
              [110, 168],
              [154, 168],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="4"
                fill="#FFFFFF"
                stroke="#1D1D1F"
                strokeOpacity="0.32"
                strokeWidth="1.2"
              />
            ))}
          </svg>
          {!prefersReduced && (
            <motion.span
              className="absolute left-0 top-0 w-2 h-2 rounded-full bg-[#1D1D1F]/55"
              animate={{
                x: [86, 44, 22, 44, 86, 128, 150],
                y: [24, 92, 164, 92, 24, 92, 164],
                opacity: [0.3, 1, 0.85, 0.7, 1, 0.85, 0.3],
              }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <div className="mt-1 text-center text-[10px] font-mono-code text-[#86868B]">
            AST · Binary Heap
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'microservice-mesh') {
    // Projects: Distributed Microservice Request & Inference Rail
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Subtle Architectural Grid on #F5F5F7 */}
        <div
          className="absolute inset-0 opacity-[0.36]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(29, 29, 31, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(29, 29, 31, 0.03) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Left Gutter Microservice Pipeline Rail */}
        <div className="hidden 2xl:flex flex-col items-center justify-between absolute left-7 top-40 h-[520px] w-14">
          <div className="w-px h-full bg-black/[0.08] relative">
            {!prefersReduced && (
              <motion.span
                className="absolute -left-[3px] top-0 w-2 h-2 rounded-full bg-[#1D1D1F]/65"
                animate={{ y: [0, 495], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </div>
          {['API', 'RBAC', 'SQL', 'LLM'].map((node, i) => (
            <span
              key={node}
              style={{ top: `${i * 31}%` }}
              className="absolute px-2 py-0.5 rounded bg-white border border-black/[0.08] text-[9px] font-mono-code text-[#6E6E73]"
            >
              {node}
            </span>
          ))}
        </div>

        {/* Right Margin Subtle Hexagonal Container Orbital */}
        <motion.div
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
          className="hidden xl:block absolute -right-20 top-48 w-[240px] h-[240px]"
        >
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
            <polygon
              points="100,14 174,57 174,143 100,186 26,143 26,57"
              stroke="#1D1D1F"
              strokeOpacity="0.08"
              strokeWidth="1.2"
            />
            <polygon
              points="100,42 150,71 150,129 100,158 50,129 50,71"
              stroke="#1D1D1F"
              strokeOpacity="0.06"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
          </svg>
        </motion.div>
      </div>
    );
  }

  if (variant === 'gradient-descent') {
    // Achievements: Gradient Descent Loss Landscape & Convergence Contours
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Top-Right Loss Landscape Contours */}
        <div className="hidden lg:block absolute right-4 xl:right-12 top-20 w-[260px] h-[260px]">
          <svg viewBox="0 0 260 260" fill="none" className="w-full h-full">
            {[112, 86, 60, 36, 16].map((r, i) => (
              <ellipse
                key={r}
                cx="140"
                cy="128"
                rx={r}
                ry={Math.round(r * 0.72)}
                transform="rotate(-18 140 128)"
                stroke="#1D1D1F"
                strokeOpacity={0.07 + i * 0.025}
                strokeWidth="1"
              />
            ))}
            <circle cx="140" cy="128" r="3" fill="#1D1D1F" fillOpacity="0.45" />
          </svg>
          {!prefersReduced && (
            <motion.span
              className="absolute left-0 top-0 w-2.5 h-2.5 rounded-full bg-[#1D1D1F]/70 border border-white"
              animate={{
                x: [48, 76, 106, 126, 136],
                y: [64, 86, 102, 118, 124],
                opacity: [0, 1, 1, 1, 0.3],
              }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
          <span className="absolute right-6 bottom-6 px-2.5 py-0.5 rounded bg-[#F5F5F7]/90 border border-black/[0.07] text-[10px] font-mono-code text-[#6E6E73]">
            θ* = argmin L(θ)
          </span>
        </div>

        {/* Bottom-Left Subtle Tensor Epoch Counter Motif */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xl:flex absolute left-8 2xl:left-16 bottom-24 px-3 py-1.5 rounded-lg bg-[#F5F5F7]/90 border border-black/[0.07] text-[11px] font-mono-code text-[#6E6E73]"
        >
          {'∇L(w) → 0.014'}
        </motion.div>
      </div>
    );
  }

  if (variant === 'transformer-tokens') {
    // Education (#111113 dark graphite): Transformer Token Stream & Attention Arcs
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="hidden lg:block absolute right-6 xl:right-14 top-16 w-[280px] h-[220px] opacity-80">
          <svg viewBox="0 0 280 220" fill="none" className="w-full h-full">
            <path
              d="M 24 140 Q 90 36 156 140"
              stroke="#F5F5F7"
              strokeOpacity="0.16"
              strokeWidth="1.1"
            />
            <path
              d="M 88 140 Q 154 22 220 140"
              stroke="#F5F5F7"
              strokeOpacity="0.14"
              strokeWidth="1.1"
            />
            <path
              d="M 24 140 Q 138 6 254 140"
              stroke="#F5F5F7"
              strokeOpacity="0.09"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            {[24, 88, 156, 220, 254].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy="140"
                r="3.5"
                fill="#111113"
                stroke="#F5F5F7"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            ))}
          </svg>
          {!prefersReduced && (
            <motion.span
              className="absolute left-0 top-0 w-2 h-2 rounded-full bg-white/75"
              animate={{
                x: [20, 88, 152, 216, 250],
                y: [136, 74, 136, 74, 136],
                opacity: [0, 1, 0.9, 1, 0],
              }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <div className="flex items-center justify-between px-2 text-[10px] font-mono-code text-[#A1A1A6]/80">
            <span>[CLS]</span>
            <span>DSA</span>
            <span>DBMS</span>
            <span>ML</span>
            <span>AI</span>
          </div>
        </div>

        <motion.div
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 65, repeat: Infinity, ease: 'linear' }}
          className="hidden xl:block absolute -left-24 bottom-12 w-[230px] h-[230px]"
        >
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
            <circle
              cx="100"
              cy="100"
              r="84"
              stroke="#F5F5F7"
              strokeOpacity="0.08"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
            <circle
              cx="100"
              cy="100"
              r="54"
              stroke="#F5F5F7"
              strokeOpacity="0.07"
              strokeWidth="1"
            />
          </svg>
        </motion.div>
      </div>
    );
  }

  // Contact: Encrypted TLS Handshake & Packet Stream
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="hidden xl:block absolute right-6 2xl:right-14 top-20 w-[230px] h-[220px]">
        <svg viewBox="0 0 230 220" fill="none" className="w-full h-full">
          <line x1="32" y1="28" x2="32" y2="196" stroke="#1D1D1F" strokeOpacity="0.15" strokeWidth="1.2" />
          <line x1="198" y1="28" x2="198" y2="196" stroke="#1D1D1F" strokeOpacity="0.15" strokeWidth="1.2" />
          <line x1="32" y1="56" x2="198" y2="86" stroke="#1D1D1F" strokeOpacity="0.12" strokeWidth="1.1" />
          <line x1="198" y1="106" x2="32" y2="136" stroke="#1D1D1F" strokeOpacity="0.12" strokeWidth="1.1" />
          <line x1="32" y1="154" x2="198" y2="182" stroke="#1D1D1F" strokeOpacity="0.12" strokeWidth="1.1" />
          <circle cx="32" cy="56" r="3" fill="#FFFFFF" stroke="#1D1D1F" strokeOpacity="0.4" />
          <circle cx="198" cy="86" r="3" fill="#FFFFFF" stroke="#1D1D1F" strokeOpacity="0.4" />
          <circle cx="198" cy="106" r="3" fill="#FFFFFF" stroke="#1D1D1F" strokeOpacity="0.4" />
          <circle cx="32" cy="136" r="3" fill="#FFFFFF" stroke="#1D1D1F" strokeOpacity="0.4" />
          <circle cx="32" cy="154" r="3" fill="#FFFFFF" stroke="#1D1D1F" strokeOpacity="0.4" />
          <circle cx="198" cy="182" r="3" fill="#FFFFFF" stroke="#1D1D1F" strokeOpacity="0.4" />
        </svg>
        {!prefersReduced && (
          <motion.span
            className="absolute left-0 top-0 w-2 h-2 rounded-full bg-[#1D1D1F]/65"
            animate={{
              x: [28, 194, 194, 28, 28, 194],
              y: [52, 82, 102, 132, 150, 178],
              opacity: [0, 1, 0.85, 1, 0.85, 0],
            }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
          />
        )}
        <div className="flex items-center justify-between text-[10px] font-mono-code text-[#6E6E73]">
          <span>SYN</span>
          <span>TLS 1.3</span>
          <span>200 OK</span>
        </div>
      </div>

      <motion.div
        animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden xl:flex absolute left-8 2xl:left-16 bottom-24 px-3 py-1.5 rounded-lg bg-white/85 border border-black/[0.07] text-[11px] font-mono-code text-[#6E6E73]"
      >
        {'POST /api/v1/connect'}
      </motion.div>
    </div>
  );
};
