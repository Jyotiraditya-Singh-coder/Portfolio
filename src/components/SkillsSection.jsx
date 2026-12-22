import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Layers } from 'lucide-react';
import SkillConstellation from './SkillConstellation';
import { COLOR_THEMES, SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsSection({ themeId = 'solar' }) {
  const [activeTab, setActiveTab] = useState(SKILL_GROUPS[0].id);
  const barsContainerRef = useRef(null);

  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeTab) || SKILL_GROUPS[0];
  const currentTheme = COLOR_THEMES.find((t) => t.id === themeId) || COLOR_THEMES[0];

  useGSAP(
    () => {
      const bars = barsContainerRef.current?.querySelectorAll('.skill-bar-fill');
      if (!bars || bars.length === 0) return undefined;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        bars.forEach((bar) => {
          bar.style.width = `${bar.dataset.level}%`;
        });
        return undefined;
      }

      gsap.fromTo(
        bars,
        { width: '0%' },
        {
          width: (idx, el) => `${el.dataset.level}%`,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
        }
      );
      return undefined;
    },
    { dependencies: [activeTab], scope: barsContainerRef }
  );

  return (
    <section
      id="skills"
      className="relative z-10 border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-theme-secondary font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase">
              <Layers className="h-3.5 w-3.5" />
              Capabilities &amp; Benchmarks
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Technical &amp; Automation Matrix
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Evolved from my core Full-Stack foundation into distributed AI backends, relational
            database design, and WebGL motion engineering.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {SKILL_GROUPS.map((group) => {
            const isActive = group.id === activeTab;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveTab(group.id)}
                className={`rounded-xl px-4 py-2.5 font-mono-tech text-xs font-semibold transition ${
                  isActive
                    ? 'bg-theme-gradient text-slate-950 shadow-lg'
                    : 'bg-theme-surface border border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[0.9fr_1.15fr]">
          <SkillConstellation
            accentColor={activeGroup.accent}
            secondaryColor={currentTheme.secondary}
            activeLabel={activeGroup.shortLabel}
          />

          <div
            ref={barsContainerRef}
            className="bg-theme-surface rounded-3xl border border-white/12 p-6 backdrop-blur-xl sm:p-8"
          >
            <div className="border-b border-white/10 pb-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold text-white">
                  {activeGroup.label}
                </h3>
                <span
                  className="h-3 w-3 rounded-full"
                  style={{
                    backgroundColor: activeGroup.accent,
                    boxShadow: `0 0 16px ${activeGroup.accent}`,
                  }}
                />
              </div>
              <p className="mt-2 text-sm text-slate-400">{activeGroup.description}</p>
            </div>

            <div className="mt-6 space-y-5">
              {activeGroup.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-heading font-semibold text-slate-100">
                      {skill.name}
                    </span>
                    <span className="text-theme-primary font-mono-tech text-xs font-semibold">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      data-level={skill.level}
                      className="skill-bar-fill h-full rounded-full"
                      style={{
                        width: '0%',
                        background: `linear-gradient(90deg, ${activeGroup.accent}, ${currentTheme.secondary})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
