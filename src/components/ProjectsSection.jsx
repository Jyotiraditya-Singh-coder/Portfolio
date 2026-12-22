import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, FolderGit2, Globe, Layers, Lock, Sparkles } from 'lucide-react';
import TiltCard from './TiltCard';
import { ARCHIVE_PROJECTS, FLAGSHIP_PROJECTS, PROFILE } from '../data/portfolioData';
import { safeExternalUrl } from '../utils/security';

gsap.registerPlugin(ScrollTrigger);

const ARCHIVE_CATEGORIES = [
  'All',
  'Full Stack',
  'Backend & Security',
  'Creative Web',
];

export default function ProjectsSection({ onSelectProject }) {
  const sectionRef = useRef(null);
  const pinWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return undefined;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const wrapper = pinWrapperRef.current;
        if (!track || !wrapper) return undefined;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth + 64);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 10%',
            end: () => `+=${Math.max(900, getScrollDistance())}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        return () => {
          tween.kill();
        };
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.from('.flagship-card', {
          y: 36,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pinWrapperRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const safeCategory = ARCHIVE_CATEGORIES.includes(activeCategory) ? activeCategory : 'All';
  const filteredArchive =
    safeCategory === 'All'
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === safeCategory);

  return (
    <section id="work" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-theme-primary font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Selected GitHub Engineering
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Flagship Systems &amp; Architectures
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Curated directly from{' '}
            <a
              href={safeExternalUrl(PROFILE.links.github)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-theme-primary font-medium underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              github.com/Jyotiraditya-Singh-coder
            </a>{' '}
            — microservices, real-time fintech dashboards, orbital physics, and AI workflows.
          </p>
        </div>
      </div>

      {/* Pinned Horizontal Flagship Deck */}
      <div ref={pinWrapperRef} className="mt-12 overflow-hidden px-5 sm:px-10 lg:px-16">
        <div
          ref={trackRef}
          className="mx-auto flex max-w-7xl flex-col gap-6 lg:max-w-none lg:flex-row lg:gap-8 lg:pr-16"
        >
          {FLAGSHIP_PROJECTS.map((project) => (
            <TiltCard
              key={project.id}
              className="flagship-card bg-theme-surface flex w-full shrink-0 flex-col justify-between rounded-3xl border border-white/12 p-6 backdrop-blur-xl sm:p-8 lg:w-[540px] xl:w-[590px]"
              options={{ max: 5, 'max-glare': 0.12 }}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tech rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                    {project.code} // {project.category}
                  </span>
                  <span className="bg-theme-gradient h-2 w-14 rounded-full" />
                </div>

                <h3 className="font-display mt-5 text-2xl font-bold text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="text-theme-secondary mt-1 font-heading text-sm font-medium">
                  {project.tagline}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
                  <div className="mb-2 font-mono-tech text-[10px] tracking-widest text-slate-400 uppercase">
                    Architecture Highlights
                  </div>
                  <ul className="space-y-1.5">
                    {project.architecture.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent-primary)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
                  data-cursor-label="INSPECT"
                >
                  <Layers className="text-theme-primary h-3.5 w-3.5" />
                  Inspect Architecture
                </button>
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={safeExternalUrl(project.liveUrl)}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      <Globe className="text-theme-primary h-3.5 w-3.5" />
                      Live App
                      <ArrowUpRight className="text-theme-secondary h-4 w-4" />
                    </a>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={safeExternalUrl(project.repoUrl)}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-slate-300 transition hover:text-white"
                    >
                      GitHub Repo
                      <ArrowUpRight className="text-theme-secondary h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-slate-400">
                      <Lock className="h-3 w-3" />
                      Private Repo
                    </span>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Filterable Repository Archive */}
      <div className="mx-auto mt-24 max-w-7xl px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-center">
          <div>
            <span className="text-theme-secondary font-mono-tech inline-flex items-center gap-2 text-xs tracking-widest uppercase">
              <FolderGit2 className="h-3.5 w-3.5" />
              Repository Archive
            </span>
            <h3 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              More Production Builds &amp; Labs
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {ARCHIVE_CATEGORIES.map((category) => {
              const active = safeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-3.5 py-2 font-mono-tech text-xs font-medium transition ${
                    active
                      ? 'bg-theme-gradient font-bold text-slate-950'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredArchive.map((repo) => (
            <TiltCard
              key={repo.id}
              className="bg-theme-surface flex flex-col justify-between rounded-3xl border border-white/12 p-6 backdrop-blur-xl transition-colors hover:border-white/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-theme-primary font-mono-tech text-[11px] tracking-wider uppercase">
                    {repo.category}
                  </span>
                  <a
                    href={safeExternalUrl(repo.repoUrl)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    aria-label={`Open ${repo.title} on GitHub`}
                    className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 transition hover:border-white/35 hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <h4 className="font-heading mt-3 text-xl font-bold text-white">{repo.title}</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {repo.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {repo.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-slate-300">
                      <span
                        className="h-1 w-1 rounded-full"
                        style={{ backgroundColor: 'var(--accent-secondary)' }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {repo.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
