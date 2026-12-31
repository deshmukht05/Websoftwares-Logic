import React, { useRef, useState } from 'react';

export default function TiltCard3D({ children, className = '', maxTilt = 10, popIn = true }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setIsHovering(true);
    setTransform(
      `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
    );
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div className={popIn ? 'ws-pop-in' : ''}>
      <div className={`ws-tilt-scene relative ${isHovering ? '' : 'ws-float-idle'}`}>
        {/* Ambient 3D crimson & terracotta glow behind the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[30px] blur-2xl transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle at 30% 20%, rgba(144, 12, 198, 0.45), transparent 60%), radial-gradient(circle at 80% 85%, rgba(142, 21, 35, 0.55), transparent 60%)',
            opacity: isHovering ? 0.9 : 0.55,
          }}
        />

        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`ws-tilt-card relative ${className}`}
          style={{
            transform,
            transition: isHovering
              ? 'transform 90ms ease-out, box-shadow 200ms ease-out'
              : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease-out',
            boxShadow: isHovering
              ? '0 32px 64px -16px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(242, 131, 102, 0.35)'
              : '0 24px 50px -14px rgba(0, 0, 0, 0.55)',
          }}
        >
          <div className="relative z-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
