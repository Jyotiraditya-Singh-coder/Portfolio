import React, { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { COLOR_THEMES, PROFILE } from '../data/portfolioData';
import { safeExternalUrl, validateContactBrief } from '../utils/security';

const SCOPES = [
  'Full-Stack Web Platform',
  'AI & Workflow Automation',
  'Creative WebGL / GSAP Site',
  'Internship / Role Inquiry',
];

export default function ContactSection({ themeId = 'solar' }) {
  const [senderName, setSenderName] = useState('');
  const [scope, setScope] = useState(SCOPES[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const currentTheme = COLOR_THEMES.find((t) => t.id === themeId) || COLOR_THEMES[0];

  const validation = useMemo(
    () => validateContactBrief({ name: senderName, scope, notes }, SCOPES),
    [senderName, scope, notes]
  );

  const builtBrief = `Hi Jyotiraditya,\n\nI'm ${
    validation.sanitized.name || 'reaching out'
  } regarding: ${validation.sanitized.scope}.\n${
    validation.sanitized.notes ||
    'Would love to connect and discuss engineering opportunities or collaboration.'
  }`;

  const handleCopyBrief = async () => {
    if (!validation.ok) return;
    try {
      await navigator.clipboard.writeText(builtBrief);
      setCopied(true);
      confetti({
        particleCount: 55,
        spread: 60,
        origin: { y: 0.75 },
        colors: [currentTheme.primary, currentTheme.secondary, '#ffffff'],
      });
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsAppSend = (e) => {
    e.preventDefault();
    if (!validation.ok) return;

    const targetUrl = safeExternalUrl(
      `${PROFILE.links.whatsapp}?text=${encodeURIComponent(builtBrief)}`
    );
    if (targetUrl === '#') return;

    confetti({
      particleCount: 50,
      spread: 65,
      origin: { y: 0.75 },
      colors: [currentTheme.primary, currentTheme.secondary],
    });
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <span className="text-theme-secondary font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase">
              <MessageSquare className="h-3.5 w-3.5" />
              Get In Touch
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s Build Something High-Impact.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-400">
              Open to full-stack engineering roles, AI automation collaborations, and interactive
              web experiences. Reach out directly through any channel below.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={safeExternalUrl(PROFILE.links.github)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="bg-theme-surface group flex items-center justify-between rounded-2xl border border-white/12 p-4 backdrop-blur-xl transition hover:border-white/35"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/8 text-white">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-white">GitHub</div>
                    <div className="font-mono-tech text-xs text-slate-400">
                      github.com/Jyotiraditya-Singh-coder
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              <a
                href={safeExternalUrl(PROFILE.links.linkedin)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="bg-theme-surface group flex items-center justify-between rounded-2xl border border-white/12 p-4 backdrop-blur-xl transition hover:border-white/35"
              >
                <div className="flex items-center gap-3.5">
                  <div className="text-theme-primary flex h-11 w-11 items-center justify-center rounded-xl bg-white/8">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-white">LinkedIn</div>
                    <div className="font-mono-tech text-xs text-slate-400">
                      Jyotiraditya Singh • Professional Profile
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              <a
                href={safeExternalUrl(PROFILE.links.whatsapp)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="bg-theme-surface group flex items-center justify-between rounded-2xl border border-white/12 p-4 backdrop-blur-xl transition hover:border-white/35"
              >
                <div className="flex items-center gap-3.5">
                  <div className="text-theme-secondary flex h-11 w-11 items-center justify-center rounded-xl bg-white/8">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-white">WhatsApp Direct</div>
                    <div className="font-mono-tech text-xs text-slate-400">
                      {PROFILE.links.whatsappDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Hardened Quick Brief Composer */}
          <form
            onSubmit={handleWhatsAppSend}
            noValidate
            className="bg-theme-surface rounded-3xl border border-white/12 p-6 backdrop-blur-xl sm:p-8"
          >
            <div className="border-b border-white/10 pb-4">
              <h3 className="font-display text-xl font-bold text-white">
                Quick Brief Dispatcher
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Compose an inquiry to send via WhatsApp or copy directly to your clipboard.
              </p>
            </div>

            {!validation.ok && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/15 p-3.5 text-xs text-rose-200"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <div className="space-y-1">
                  {validation.errors.map((err, i) => (
                    <div key={i}>{err}</div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="brief-name"
                  className="font-mono-tech mb-1.5 block text-xs text-slate-300 uppercase"
                >
                  Your Name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  maxLength={80}
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-white/40 focus:outline-none"
                />
              </div>

              <div>
                <span className="font-mono-tech mb-2 block text-xs text-slate-300 uppercase">
                  Focus Area
                </span>
                <div className="flex flex-wrap gap-2">
                  {SCOPES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setScope(item)}
                      className={`rounded-xl px-3 py-1.5 font-mono-tech text-[11px] transition ${
                        scope === item
                          ? 'bg-white/18 text-white ring-1 ring-white/40'
                          : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief-notes"
                  className="font-mono-tech mb-1.5 block text-xs text-slate-300 uppercase"
                >
                  Project or Opportunity Details
                </label>
                <textarea
                  id="brief-notes"
                  rows={4}
                  maxLength={600}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share project timeline, architecture goals, or role details..."
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-white/40 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={!validation.ok}
                className="bg-theme-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
                Send via WhatsApp
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                disabled={!validation.ok}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 font-mono-tech text-xs font-semibold text-white transition hover:border-white/40 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {copied ? (
                  <>
                    <Check className="text-theme-secondary h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="text-theme-primary h-4 w-4" />
                    Copy Brief
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <div className="font-mono-tech">
            © {new Date().getFullYear()} {PROFILE.name} — Full Stack &amp; Creative Web Engineer
          </div>
          <div className="flex items-center gap-4 font-mono-tech">
            <a
              href={safeExternalUrl(PROFILE.previousPortfolioUrl)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="hover:text-white"
            >
              Previous Portfolio (v1)
            </a>
            <span>•</span>
            <a
              href={safeExternalUrl(PROFILE.links.github)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="hover:text-white"
            >
              GitHub
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
