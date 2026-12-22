import React, { useEffect } from 'react';
import { X, ArrowUpRight, Globe, Layers, Cpu, Lock } from 'lucide-react';
import { safeExternalUrl } from '../utils/security';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const repoHref = project.repoUrl ? safeExternalUrl(project.repoUrl) : null;
  const liveHref = project.liveUrl ? safeExternalUrl(project.liveUrl) : null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="bg-theme-canvas relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-theme-primary font-mono-tech text-xs tracking-widest uppercase">
              CASE STUDY // {project.code} • {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="text-theme-secondary mt-1 text-sm font-medium">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.summary}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
            >
              <div className="font-mono-tech text-[10px] tracking-wider text-slate-400 uppercase">
                {m.label}
              </div>
              <div className="font-heading mt-1 text-sm font-bold text-white">{m.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.03] p-5">
          <div className="text-theme-primary flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider uppercase">
            <Layers className="h-4 w-4" />
            Verified System Architecture
          </div>
          <ul className="mt-3 space-y-2.5">
            {project.architecture.map((line, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: 'var(--accent-secondary)' }}
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-xs text-slate-400 uppercase">
            <Cpu className="text-theme-primary h-3.5 w-3.5" />
            Technologies Used
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 font-mono-tech text-xs text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
          >
            Close
          </button>
          {liveHref && (
            <a
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15"
            >
              <Globe className="text-theme-primary h-4 w-4" />
              Open Live App
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {repoHref ? (
            <a
              href={repoHref}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="bg-theme-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:brightness-110"
            >
              Inspect Source on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono-tech text-xs text-slate-300">
              <Lock className="h-3.5 w-3.5" />
              Private Monorepo
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
