import React from 'react';
import plasterTexture from '../../assets/plaster-texture.jpg';

export default function NeonWavesLightBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Seamless light embossed plaster/stone texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${plasterTexture})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '420px 420px',
        }}
      />

      {/* Soft top/bottom fade & light radial polish so white cards pop cleanly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(255, 255, 255, 0.18) 0%, rgba(244, 238, 249, 0.42) 100%)',
        }}
      />
    </div>
  );
}
