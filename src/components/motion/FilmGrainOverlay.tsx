import React from 'react';

/**
 * Tileable 240x240 monochrome SVG feTurbulence filter encoded as a data URI.
 * Rasterizes once into a seamless tile instead of recomputing a full-viewport
 * SVG filter on every animation frame, preserving 60fps scroll performance.
 */
const FILM_GRAIN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg>`;
const FILM_GRAIN_DATA_URI = `url("data:image/svg+xml,${encodeURIComponent(FILM_GRAIN_SVG)}")`;

/**
 * Full-page subtle monochrome film-grain noise overlay at 4% opacity
 * using a seamless SVG feTurbulence filter tile.
 */
export const FilmGrainOverlay: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      data-testid="film-grain-overlay"
      data-svg-filter="feTurbulence"
      className="pointer-events-none fixed inset-0 z-[100] opacity-[0.04]"
      style={{
        backgroundImage: FILM_GRAIN_DATA_URI,
        backgroundRepeat: 'repeat',
        backgroundSize: '240px 240px',
      }}
    />
  );
};
