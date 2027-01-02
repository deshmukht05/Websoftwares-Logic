import React from 'react';

export default function HeroBackdrop({ image, objectPosition = 'object-center' }) {
  return (
    <>
      {/* Realistic Twilight Studio Background Photo with Smooth Fade-In Reveal */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className={`ws-hero-bg-reveal absolute inset-0 w-full h-full object-cover ${objectPosition} pointer-events-none select-none`}
      />

      {/* Directional Contrast Scrim: keeps text & glass widgets crisp while letting studio depth breathe */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(14, 5, 28, 0.85) 0%, rgba(18, 6, 36, 0.54) 50%, rgba(22, 6, 30, 0.64) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(12, 4, 24, 0.44) 0%, rgba(18, 6, 36, 0.14) 50%, rgba(12, 4, 24, 0.66) 100%)',
        }}
      />

      {/* Subtle Brand Color Grade Orbs (Purple Left / Crimson Right) */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full blur-3xl pointer-events-none opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(168, 68, 255, 0.52) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-0 w-[480px] h-[480px] rounded-full blur-3xl pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(142, 21, 35, 0.6) 0%, transparent 70%)',
        }}
      />
    </>
  );
}
