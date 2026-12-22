import React, { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

export default function TiltCard({
  children,
  className = '',
  options = {},
  ...props
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    VanillaTilt.init(node, {
      max: 8,
      speed: 450,
      glare: true,
      'max-glare': 0.14,
      scale: 1.015,
      perspective: 1100,
      ...options,
    });

    return () => {
      node.vanillaTilt?.destroy();
    };
  }, [options]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--spotlight-x', `${x}px`);
    e.currentTarget.style.setProperty('--spotlight-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden ${className}`}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), color-mix(in srgb, var(--accent-primary) 16%, transparent), transparent 60%)',
        }}
      />
      {children}
    </div>
  );
}
