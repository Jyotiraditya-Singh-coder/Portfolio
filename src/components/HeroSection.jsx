import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';
import Typed from 'typed.js';
import { ArrowDown, ArrowUpRight, Code2, Grid3x3, Sparkles, Terminal } from 'lucide-react';
import { COLOR_THEMES, GRID_STYLES, PROFILE, VANTA_PRESETS } from '../data/portfolioData';
import { safeExternalUrl } from '../utils/security';

export default function HeroSection({
  onNavigate,
  vantaPreset,
  onChangeVantaPreset,
  themeId,
  onChangeTheme,
  gridStyle,
  onChangeGridStyle,
}) {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const typedRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !titleRef.current) return undefined;

      const split = new SplitType(titleRef.current, { types: 'words, chars' });

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.7 })
        .from(
          split.chars,
          {
            y: 48,
            opacity: 0,
            rotateX: -45,
            stagger: 0.018,
            duration: 0.85,
          },
          '-=0.45'
        )
        .from('.hero-stagger', { y: 26, opacity: 0, stagger: 0.1, duration: 0.75 }, '-=0.5')
        .from('.hero-hud', { y: 20, opacity: 0, duration: 0.7 }, '-=0.45');

      return () => {
        split.revert();
      };
    },
    { scope: heroRef }
  );

  useEffect(() => {
    if (!typedRef.current) return undefined;
    const typed = new Typed(typedRef.current, {
      strings: PROFILE.typedRoles,
      typeSpeed: 42,
      backSpeed: 24,
      backDelay: 1700,
      loop: true,
      smartBackspace: true,
      contentType: 'null', // Strictly plain-text typing for XSS prevention
    });
    return () => typed.destroy();
  }, []);

  const currentPresetMeta =
    VANTA_PRESETS.find((p) => p.id === vantaPreset) || VANTA_PRESETS[0];
  const currentTheme = COLOR_THEMES.find((t) => t.id === themeId) || COLOR_THEMES[0];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between px-5 pt-32 pb-10 sm:px-10 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        {/* Top Status Badge */}
        <div className="hero-badge bg-theme-surface mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ backgroundColor: 'var(--accent-secondary)' }}
            />
            <span
              className="relative inline-flex h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-secondary)' }}
            />
          </span>
          <span className="font-mono-tech text-xs font-medium tracking-wider text-slate-200">
            {PROFILE.availability}
          </span>
        </div>

        {/* Main Display Heading */}
        <div className="max-w-5xl">
          <p className="hero-stagger text-theme-primary font-mono-tech mb-3 text-xs tracking-[0.26em] uppercase sm:text-sm">
            {PROFILE.name} // {PROFILE.location}
          </p>
          <h1
            ref={titleRef}
            className="split-target font-display text-4xl leading-[0.98] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
          >
            Engineering Systems That Think &amp; Scale.
          </h1>
        </div>

        {/* Typed.js Role Stream + Studio Backdrop Controls */}
        <div className="hero-stagger mt-7 grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-end">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2 text-lg font-medium text-slate-200 sm:text-2xl">
              <Terminal className="text-theme-secondary h-5 w-5" />
              <span className="font-heading text-slate-400">Role:</span>
              <span ref={typedRef} className="font-heading text-theme-gradient font-bold" />
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {PROFILE.tagline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="bg-theme-gradient inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition hover:scale-[1.02] hover:brightness-110"
                data-cursor-label="EXPLORE"
              >
                Explore GitHub Work
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="bg-theme-surface inline-flex items-center gap-2 rounded-2xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/35"
              >
                Start a Conversation
                <ArrowUpRight className="text-theme-secondary h-4 w-4" />
              </button>

              <a
                href={safeExternalUrl(PROFILE.previousPortfolioUrl)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 font-mono-tech text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                <Code2 className="h-4 w-4 text-slate-400" />
                v1 Archive
              </a>
            </div>
          </div>

          {/* Interactive Background, Color & Grid Studio Card */}
          <div className="bg-theme-surface rounded-3xl border border-white/12 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="text-theme-primary h-4 w-4" />
                <span className="font-mono-tech text-xs font-semibold tracking-wider text-white uppercase">
                  Canvas, Grid &amp; Palette
                </span>
              </div>
              <span className="font-mono-tech rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] text-slate-200">
                {currentTheme.label} • VANTA.{currentPresetMeta.label}
              </span>
            </div>

            {/* Theme Pills */}
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {COLOR_THEMES.map((theme) => {
                const active = theme.id === themeId;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onChangeTheme(theme.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 font-mono-tech text-[10px] font-semibold transition ${
                      active
                        ? 'bg-white/18 text-white ring-1 ring-white/40'
                        : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        background:
                          theme.swatchCss ||
                          `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                      }}
                    />
                    {theme.label}
                  </button>
                );
              })}
            </div>

            {/* Grid Mode Pills */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <Grid3x3 className="mr-0.5 h-3.5 w-3.5 text-slate-400" />
              {GRID_STYLES.map((grid) => {
                const active = grid.id === gridStyle;
                return (
                  <button
                    key={grid.id}
                    type="button"
                    onClick={() => onChangeGridStyle(grid.id)}
                    className={`rounded-lg px-2 py-1 font-mono-tech text-[10px] transition ${
                      active
                        ? 'bg-white/15 text-white ring-1 ring-white/30'
                        : 'border border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    {grid.label}
                  </button>
                );
              })}
            </div>

            {/* Vanta Shader Switcher */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {VANTA_PRESETS.map((preset) => {
                const isActive = preset.id === vantaPreset;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChangeVantaPreset(preset.id)}
                    className={`font-mono-tech rounded-xl px-2.5 py-1 text-[10px] font-semibold transition ${
                      isActive
                        ? 'bg-white/18 text-white ring-1 ring-white/35'
                        : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="hero-hud mx-auto mt-10 flex w-full max-w-7xl items-center justify-end border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={() => onNavigate('work')}
          className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-wider text-slate-300 uppercase transition hover:text-white"
        >
          Scroll to explore
          <ArrowDown className="text-theme-primary h-3.5 w-3.5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
