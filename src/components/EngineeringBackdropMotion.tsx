import React from 'react';
import { HeroConstellationCanvas } from './HeroConstellationCanvas';

/**
 * Intentional architectural background layer combining a subtle interactive
 * particle constellation canvas with a crisp 8pt-aligned grid and micro-dot texture.
 */
export const EngineeringBackdropMotion: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle 8pt-aligned architectural grid (< 5% opacity) */}
      <div
        className="absolute inset-0 opacity-[0.045] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 42%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 42%, black 25%, transparent 100%)',
        }}
      />

      {/* Lightweight CSS dot grain overlay (< 3.5% opacity) */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(currentColor 0.75px, transparent 0.75px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Interactive Hero Particle Constellation Canvas */}
      <HeroConstellationCanvas />
    </div>
  );
};
