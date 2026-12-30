import React, { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variantClass =
    variant === 'left'
      ? 'ws-reveal-left'
      : variant === 'right'
        ? 'ws-reveal-right'
        : variant === 'scale'
          ? 'ws-reveal-scale'
          : 'ws-reveal-up';

  return (
    <div
      ref={ref}
      className={`ws-reveal ${variantClass} ${visible ? 'ws-reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
