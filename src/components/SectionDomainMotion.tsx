import React from 'react';
import { DomainBackdropVariant } from '../utils/portfolioUtils';

interface SectionDomainMotionProps {
  variant: DomainBackdropVariant;
}

/**
 * Intentional architectural vector backdrop layer strictly under 6% opacity.
 * All decorative floating code tags and margin badges have been removed.
 */
export const SectionDomainMotion: React.FC<SectionDomainMotionProps> = ({
  variant,
}) => {
  if (variant === 'microservice-mesh') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage:
            'radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 100%)',
        }}
      />
    </div>
  );
};
