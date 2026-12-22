import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { COLOR_THEMES } from './data/portfolioData';
import VantaBackground from './components/VantaBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TechMarquee from './components/TechMarquee';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const progressBarRef = useRef(null);
  const velocityRef = useRef(0);

  const [vantaPreset, setVantaPreset] = useState('fog');
  const [themeId, setThemeId] = useState('fusion');
  const [gridStyle, setGridStyle] = useState('dots');
  const [selectedProject, setSelectedProject] = useState(null);

  // Apply dynamic theme CSS variables & meta theme-color
  useEffect(() => {
    const theme = COLOR_THEMES.find((t) => t.id === themeId) || COLOR_THEMES[0];
    const root = document.documentElement;
    root.setAttribute('data-theme', theme.id);
    root.setAttribute('data-grid', gridStyle);

    root.style.setProperty('--bg-canvas', theme.canvas);
    root.style.setProperty('--bg-surface', theme.surface);
    root.style.setProperty('--accent-primary', theme.primary);
    root.style.setProperty('--accent-secondary', theme.secondary);
    root.style.setProperty('--accent-tertiary', theme.tertiary);
    root.style.setProperty('--accent-quaternary', theme.quaternary || theme.tertiary);
    root.style.setProperty('--grid-major', theme.gridMajor);
    root.style.setProperty('--grid-minor', theme.gridMinor);
    root.style.setProperty('--glow-1', theme.glow1);
    root.style.setProperty('--glow-2', theme.glow2);
    root.style.setProperty('--glow-3', theme.glow3 || theme.glow2);
    root.style.setProperty('--glow-4', theme.glow4 || theme.glow1);
    root.style.setProperty(
      '--gradient-bg',
      theme.gradientCss || `linear-gradient(110deg, ${theme.primary}, ${theme.secondary})`
    );
    root.style.setProperty(
      '--gradient-text',
      theme.textGradientCss ||
        `linear-gradient(95deg, ${theme.primary}, ${theme.secondary}, ${theme.tertiary})`
    );

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme.canvas);
    }
  }, [themeId, gridStyle]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      autoRaf: false,
      duration: prefersReduced ? 0.1 : 1.15,
      smoothWheel: !prefersReduced,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const onLenisScroll = ({ progress, velocity }) => {
      ScrollTrigger.update();
      velocityRef.current = velocity || 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress || 0))})`;
      }

      const scrim = document.getElementById('vanta-scroll-scrim');
      if (scrim) {
        const extraOpacity = Math.min(0.96, 0.32 + (progress || 0) * 1.15);
        scrim.style.opacity = String(extraOpacity);
      }
    };

    lenis.on('scroll', onLenisScroll);

    const tickerUpdate = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(0);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(tickerUpdate);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject]);

  const handleNavigate = useCallback((sectionId) => {
    const lenis = lenisRef.current;
    if (sectionId === 'hero') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectVantaPreset = useCallback((presetId) => {
    setVantaPreset(presetId);
  }, []);

  return (
    <div className="bg-theme-canvas relative min-h-screen text-slate-100">
      <VantaBackground
        preset={vantaPreset}
        themeId={themeId}
        gridStyle={gridStyle}
        enabled
      />
      <CustomCursor enabled />

      <Navbar
        onNavigate={handleNavigate}
        vantaPreset={vantaPreset}
        onChangeVantaPreset={handleSelectVantaPreset}
        themeId={themeId}
        onChangeTheme={setThemeId}
        progressBarRef={progressBarRef}
      />

      <main className="relative z-10">
        <HeroSection
          onNavigate={handleNavigate}
          vantaPreset={vantaPreset}
          onChangeVantaPreset={handleSelectVantaPreset}
          themeId={themeId}
          onChangeTheme={setThemeId}
          gridStyle={gridStyle}
          onChangeGridStyle={setGridStyle}
        />

        <TechMarquee velocityRef={velocityRef} />

        <ProjectsSection onSelectProject={setSelectedProject} />

        <AboutSection onNavigate={handleNavigate} />

        <SkillsSection themeId={themeId} />

        <ContactSection themeId={themeId} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
