import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MARQUEE_TECH } from '../data/portfolioData';

export default function TechMarquee({ velocityRef }) {
  const wrapperRef = useRef(null);
  const trackOneRef = useRef(null);
  const trackTwoRef = useRef(null);
  const tweenOneRef = useRef(null);
  const tweenTwoRef = useRef(null);

  useGSAP(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    tweenOneRef.current = gsap.to(trackOneRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 28,
      ease: 'none',
    });

    tweenTwoRef.current = gsap.fromTo(
      trackTwoRef.current,
      { xPercent: -50 },
      {
        xPercent: 0,
        repeat: -1,
        duration: 32,
        ease: 'none',
      }
    );

    const syncVelocity = () => {
      const vel = velocityRef?.current || 0;
      const speedBoost = 1 + Math.min(Math.abs(vel) * 0.08, 3.5);
      const skew = Math.max(-5, Math.min(5, vel * 0.08));
      tweenOneRef.current?.timeScale(speedBoost);
      tweenTwoRef.current?.timeScale(speedBoost);
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `skewX(${skew.toFixed(2)}deg)`;
      }
    };

    gsap.ticker.add(syncVelocity);

    return () => {
      gsap.ticker.remove(syncVelocity);
      tweenOneRef.current?.kill();
      tweenTwoRef.current?.kill();
    };
  }, [velocityRef]);

  return (
    <div
      className="bg-theme-surface relative z-10 overflow-hidden border-y border-white/10 py-5 backdrop-blur-md"
      aria-label="Technology Stack Marquee"
    >
      <div ref={wrapperRef} className="flex flex-col gap-3 will-change-transform">
        <div className="flex w-max whitespace-nowrap" ref={trackOneRef}>
          {[...MARQUEE_TECH, ...MARQUEE_TECH].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="mx-3 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono-tech text-xs tracking-wider text-slate-200 uppercase"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              />
              {item}
            </span>
          ))}
        </div>

        <div className="flex w-max whitespace-nowrap" ref={trackTwoRef}>
          {[...MARQUEE_TECH.slice().reverse(), ...MARQUEE_TECH.slice().reverse()].map(
            (item, idx) => (
              <span
                key={`r2-${idx}`}
                className="mx-3 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono-tech text-xs tracking-wider text-slate-200/90 uppercase"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent-secondary)' }}
                />
                {item}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
