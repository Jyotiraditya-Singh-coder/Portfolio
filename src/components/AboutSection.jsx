import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { GraduationCap, MapPin, Code2, Cpu, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { safeExternalUrl } from '../utils/security';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return undefined;

      gsap.from('.about-reveal', {
        y: 32,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
      return undefined;
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-10 lg:grid-cols-[0.9fr_1.15fr] lg:gap-16 lg:px-16">
        <div className="about-reveal relative mx-auto w-full max-w-sm lg:max-w-md">
          <div
            className="absolute -inset-3 rounded-[2rem] opacity-60 blur-2xl"
            style={{
              background:
                'linear-gradient(135deg, var(--glow-1), transparent 55%, var(--glow-2))',
            }}
          />
          <div
            ref={photoRef}
            className="bg-theme-surface relative overflow-hidden rounded-[2rem] border border-white/20 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
          >
            <img
              src={PROFILE.portrait}
              alt="Jyotiraditya Singh portrait"
              className="aspect-[3/4] w-full rounded-[1.5rem] object-cover object-top"
              loading="lazy"
            />
            <div className="mt-2 flex items-center justify-between rounded-2xl border border-white/10 bg-black/50 px-4 py-3">
              <div>
                <div className="font-heading text-sm font-bold text-white">{PROFILE.name}</div>
                <div className="text-theme-primary font-mono-tech text-[11px]">{PROFILE.handle}</div>
              </div>
              <span className="rounded-full border border-white/15 bg-white/8 px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-white">
                INDIA
              </span>
            </div>
          </div>
        </div>

        <div>
          <span className="about-reveal text-theme-primary font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase">
            <Cpu className="h-3.5 w-3.5" />
            Engineering Profile
          </span>

          <h2 className="about-reveal font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            From Full-Stack Foundations to AI Microservices.
          </h2>

          <p className="about-reveal mt-5 text-base leading-relaxed text-slate-300">
            I&apos;m Jyotiraditya Singh, a Computer Science &amp; BCA (Full Stack Development)
            student from India focused on building software that solves tangible operational,
            educational, and analytical problems.
          </p>

          <p className="about-reveal mt-4 text-base leading-relaxed text-slate-400">
            My projects span modular Node.js/Express APIs, MySQL &amp; MongoDB architectures,
            Python FastAPI services, workflow automation with{' '}
            <span className="text-slate-200">n8n, Zapier &amp; Activepieces</span>, and modern
            WebGL / GSAP frontends.
          </p>

          <div className="about-reveal mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="bg-theme-surface rounded-2xl border border-white/10 p-4 backdrop-blur-md">
              <div className="text-theme-primary flex items-center gap-2 font-mono-tech text-xs uppercase">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <div className="font-heading mt-1.5 text-sm font-semibold text-white">
                {PROFILE.education}
              </div>
            </div>

            <div className="bg-theme-surface rounded-2xl border border-white/10 p-4 backdrop-blur-md">
              <div className="text-theme-secondary flex items-center gap-2 font-mono-tech text-xs uppercase">
                <MapPin className="h-4 w-4" />
                Location
              </div>
              <div className="font-heading mt-1.5 text-sm font-semibold text-white">
                {PROFILE.location} (Remote &amp; Global)
              </div>
            </div>

            <div className="bg-theme-surface rounded-2xl border border-white/10 p-4 backdrop-blur-md">
              <div className="text-theme-tertiary flex items-center gap-2 font-mono-tech text-xs uppercase">
                <Code2 className="h-4 w-4" />
                Core Stack
              </div>
              <div className="font-heading mt-1.5 text-sm font-semibold text-white">
                Next.js • Node.js • Python • MySQL
              </div>
            </div>

            <div className="bg-theme-surface rounded-2xl border border-white/10 p-4 backdrop-blur-md">
              <div className="text-theme-primary flex items-center gap-2 font-mono-tech text-xs uppercase">
                <Cpu className="h-4 w-4" />
                Automation &amp; Ops
              </div>
              <div className="font-heading mt-1.5 text-sm font-semibold text-white">
                n8n • Zapier • Activepieces • Docker
              </div>
            </div>
          </div>

          <div className="about-reveal mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className="rounded-xl bg-white/10 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Explore Technical Matrix
            </button>
            <a
              href={safeExternalUrl(PROFILE.links.github)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-5 py-3 text-xs font-semibold text-slate-200 transition hover:border-white/40 hover:text-white"
            >
              View GitHub Profile
              <ArrowUpRight className="text-theme-secondary h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
