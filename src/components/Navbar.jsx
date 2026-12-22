import React, { useState } from 'react';
import { Menu, X, Palette, ArrowUpRight } from 'lucide-react';
import { COLOR_THEMES, PROFILE, VANTA_PRESETS } from '../data/portfolioData';
import { safeExternalUrl } from '../utils/security';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  onNavigate,
  vantaPreset,
  onChangeVantaPreset,
  themeId,
  onChangeTheme,
  progressBarRef,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const githubUrl = safeExternalUrl(PROFILE.links.github);

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4 pt-4 sm:px-8">
      <div className="bg-theme-surface mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/12 shadow-[0_12px_44px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        {/* Scroll progress bar */}
        <div className="h-[2.5px] w-full bg-white/5">
          <div
            ref={progressBarRef}
            className="bg-theme-gradient h-full origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleLink('hero')}
            className="flex items-center gap-3 text-left focus:outline-none"
            data-cursor="magnetic"
          >
            <img
              src={PROFILE.logo}
              alt="JA Logo"
              className="h-8 w-8 rounded-lg border border-white/20 object-cover"
            />
            <span className="font-heading block text-sm font-bold tracking-wide text-white sm:text-base">
              Jyotiraditya<span className="text-theme-primary">.dev</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Palette + Vanta Quick Switcher */}
          <div className="hidden items-center gap-2.5 md:flex">
            {/* Color Theme Dots */}
            <div
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/30 px-2.5 py-1.5"
              title="Switch Background & Grid Color Theme"
            >
              <Palette className="h-3.5 w-3.5 text-slate-400" />
              {COLOR_THEMES.map((theme) => {
                const active = themeId === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onChangeTheme(theme.id)}
                    aria-label={`Switch theme to ${theme.label}`}
                    title={`${theme.label}: ${theme.subtitle}`}
                    className={`h-4 w-4 rounded-full transition ${
                      active ? 'scale-115 ring-2 ring-white ring-offset-2 ring-offset-black' : 'opacity-70 hover:opacity-100'
                    }`}
                    style={{
                      background:
                        theme.swatchCss ||
                        `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                    }}
                  />
                );
              })}
            </div>

            {/* Vanta Preset Selector */}
            <div
              className="hidden items-center gap-1 rounded-xl border border-white/10 bg-black/30 p-1 xl:flex"
              title="Switch Vanta.js WebGL Shader"
            >
              {VANTA_PRESETS.map((preset) => {
                const active = vantaPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChangeVantaPreset(preset.id)}
                    className={`font-mono-tech rounded-lg px-2 py-1 text-[10px] font-semibold tracking-wider transition ${
                      active
                        ? 'bg-white/15 text-white ring-1 ring-white/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="bg-theme-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold tracking-wide text-slate-950 transition hover:brightness-110"
              data-cursor-label="GITHUB"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-black/80 px-4 pt-3 pb-5 lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-4 border-t border-white/10 pt-3">
              <p className="font-mono-tech mb-2 text-[10px] tracking-widest text-slate-400 uppercase">
                Color Theme &amp; WebGL Shader
              </p>
              <div className="mb-3 flex flex-wrap gap-2">
                {COLOR_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onChangeTheme(theme.id)}
                    className={`font-mono-tech rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      themeId === theme.id
                        ? 'bg-white/20 text-white ring-1 ring-white/40'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {VANTA_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChangeVantaPreset(preset.id)}
                    className={`font-mono-tech rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      vantaPreset === preset.id
                        ? 'bg-white/20 text-white ring-1 ring-white/40'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
