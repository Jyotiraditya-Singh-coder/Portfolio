import React, { useEffect, useRef, useState } from 'react';
import THREE from '../utils/threeSetup';
import { COLOR_THEMES } from '../data/portfolioData';

async function loadVantaEffect(preset) {
  switch (preset) {
    case 'halo':
      return (await import('vanta/dist/vanta.halo.min.js')).default;
    case 'waves':
      return (await import('vanta/dist/vanta.waves.min.js')).default;
    case 'fog':
      return (await import('vanta/dist/vanta.fog.min.js')).default;
    case 'rings':
      return (await import('vanta/dist/vanta.rings.min.js')).default;
    case 'net':
    default:
      return (await import('vanta/dist/vanta.net.min.js')).default;
  }
}

function getPresetConfig(preset, theme) {
  const base = {
    THREE,
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.0,
    minWidth: 200.0,
    scale: 1.0,
    scaleMobile: 1.0,
  };

  switch (preset) {
    case 'halo':
      return {
        ...base,
        backgroundColor: theme.bgHex,
        baseColor: theme.midtoneHex,
        amplitudeFactor: 1.65,
        xOffset: 0.14,
        yOffset: 0.04,
        size: 1.25,
      };
    case 'waves':
      return {
        ...base,
        color: theme.midtoneHex,
        shininess: 36.0,
        waveHeight: 16.0,
        waveSpeed: 0.85,
        zoom: 0.85,
      };
    case 'fog':
      return {
        ...base,
        highlightColor: theme.secondaryHex,
        midtoneColor: theme.primaryHex,
        lowlightColor: theme.lowlightHex || theme.midtoneHex,
        baseColor: theme.bgHex,
        blurFactor: 0.65,
        speed: 1.2,
        zoom: 0.9,
      };
    case 'rings':
      return {
        ...base,
        backgroundColor: theme.bgHex,
        color: theme.primaryHex,
        backgroundAlpha: 1,
      };
    case 'net':
    default:
      return {
        ...base,
        color: theme.primaryHex,
        backgroundColor: theme.bgHex,
        points: 11.0,
        maxDistance: 21.0,
        spacing: 16.0,
        showDots: true,
      };
  }
}

export default function VantaBackground({
  preset = 'fog',
  themeId = 'fusion',
  gridStyle = 'dots',
  enabled = true,
}) {
  const containerRef = useRef(null);
  const effectRef = useRef(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  const activeTheme =
    COLOR_THEMES.find((t) => t.id === themeId) || COLOR_THEMES[0];

  useEffect(() => {
    let cancelled = false;

    if (!enabled) {
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
      return undefined;
    }

    async function mountVanta() {
      if (!containerRef.current) return;

      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }

      try {
        const mod = await loadVantaEffect(preset);
        const factory = typeof mod === 'function' ? mod : mod?.default;

        if (cancelled || !containerRef.current || typeof factory !== 'function') {
          return;
        }

        const instance = factory({
          el: containerRef.current,
          ...getPresetConfig(preset, activeTheme),
        });

        if (cancelled) {
          instance?.destroy?.();
          return;
        }

        effectRef.current = instance;
        setFallbackActive(false);
      } catch (err) {
        console.warn('[VantaBackground] WebGL fallback enabled:', err);
        if (!cancelled) {
          setFallbackActive(true);
        }
      }
    }

    mountVanta();

    return () => {
      cancelled = true;
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
    };
  }, [preset, activeTheme, enabled]);

  return (
    <div
      className="bg-theme-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500"
      aria-hidden="true"
    >
      {/* Live Vanta WebGL Canvas */}
      <div
        ref={containerRef}
        className={`h-full w-full transition-opacity duration-700 ${
          enabled ? 'opacity-90' : 'opacity-15'
        }`}
      />

      {/* Atmospheric Multi-Tone Radial Blooms */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `
            radial-gradient(760px circle at 15% 18%, var(--glow-1), transparent 60%),
            radial-gradient(680px circle at 85% 22%, var(--glow-2), transparent 58%),
            radial-gradient(700px circle at 22% 82%, var(--glow-3, var(--glow-2)), transparent 60%),
            radial-gradient(720px circle at 84% 78%, var(--glow-4, var(--glow-1)), transparent 60%)
          `,
          opacity: fallbackActive || !enabled ? 1 : 0.78,
        }}
      />

      {/* Selectable Architectural Color Grid */}
      {gridStyle === 'matrix' && (
        <div className="bg-grid-matrix absolute inset-0 opacity-85" />
      )}
      {gridStyle === 'isometric' && (
        <div className="bg-grid-isometric absolute inset-0 opacity-80" />
      )}
      {gridStyle === 'dots' && (
        <div className="bg-grid-dots absolute inset-0" />
      )}
      {gridStyle === 'horizon' && (
        <>
          <div className="bg-grid-matrix absolute inset-0 opacity-40" />
          <div className="bg-grid-horizon-floor absolute right-0 bottom-0 left-0 h-[55vh] opacity-90" />
        </>
      )}

      {/* Scroll-Reactive Depth Scrim */}
      <div
        id="vanta-scroll-scrim"
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            'linear-gradient(180deg, color-mix(in srgb, var(--bg-canvas) 22%, transparent) 0%, color-mix(in srgb, var(--bg-canvas) 62%, transparent) 55%, color-mix(in srgb, var(--bg-canvas) 95%, transparent) 100%)',
        }}
      />
    </div>
  );
}
