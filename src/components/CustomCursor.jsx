import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor({ enabled = true }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [isPointerFine, setIsPointerFine] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const updateMedia = () => setIsPointerFine(media.matches);
    updateMedia();
    media.addEventListener('change', updateMedia);
    return () => media.removeEventListener('change', updateMedia);
  }, []);

  useEffect(() => {
    if (!enabled || !isPointerFine) {
      document.documentElement.classList.remove('custom-cursor-active');
      return undefined;
    }

    document.documentElement.classList.add('custom-cursor-active');
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: 'auto' });
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      if (!target) {
        setLabel('');
        gsap.to(ring, {
          scale: 1,
          duration: 0.25,
        });
        return;
      }

      const customText = target.getAttribute('data-cursor-label') || '';
      setLabel(customText);
      gsap.to(ring, {
        scale: customText ? 2.1 : 1.55,
        duration: 0.25,
      });
    };

    const onLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, isPointerFine]);

  if (!enabled || !isPointerFine) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-[1px]"
        style={{
          borderColor: 'color-mix(in srgb, var(--accent-primary) 55%, transparent)',
          backgroundColor: 'color-mix(in srgb, var(--accent-primary) 6%, transparent)',
        }}
        aria-hidden="true"
      >
        {label && (
          <span className="text-theme-secondary font-mono-tech text-[7px] font-semibold tracking-wider uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full"
        style={{
          backgroundColor: 'var(--accent-primary)',
          boxShadow: '0 0 12px var(--accent-primary)',
        }}
        aria-hidden="true"
      />
    </>
  );
}
