import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Eye,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from 'lucide-react';
import { GitHubMark, LinkedInMark } from './BrandIcons';
import type { PortfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  profile: PortfolioData['profile'];
  onPreviewResume?: () => void;
}

interface ContactDraft {
  name: string;
  email: string;
  topic: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof ContactDraft, string>>;

const DRAFT_STORAGE_KEY = 'barnan_contact_draft_v1';

const TOPIC_OPTIONS = [
  'Internship Opportunity',
  'Project Collaboration',
  'Web Development',
  'General Inquiry',
];

const EMPTY_DRAFT: ContactDraft = {
  name: '',
  email: '',
  topic: TOPIC_OPTIONS[0],
  message: '',
};

function loadSavedDraft(): ContactDraft {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return EMPTY_DRAFT;
    const parsed = JSON.parse(raw) as Partial<ContactDraft>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      topic:
        typeof parsed.topic === 'string' && TOPIC_OPTIONS.includes(parsed.topic)
          ? parsed.topic
          : TOPIC_OPTIONS[0],
      message: typeof parsed.message === 'string' ? parsed.message : '',
    };
  } catch {
    return EMPTY_DRAFT;
  }
}

function validateDraft(draft: ContactDraft): FieldErrors {
  const errors: FieldErrors = {};
  if (!draft.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (draft.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!draft.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(draft.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!draft.message.trim()) {
    errors.message = 'Please write a short message.';
  } else if (draft.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function ContactSection({ profile, onPreviewResume }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [draft, setDraft] = useState<ContactDraft>(loadSavedDraft);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<ContactDraft | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);
  const [draftSavedHint, setDraftSavedHint] = useState(false);

  const hasContent = Boolean(draft.name.trim() || draft.email.trim() || draft.message.trim());

  useEffect(() => {
    if (!hasContent) {
      try {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      setDraftSavedHint(false);
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
        setDraftSavedHint(true);
      } catch {
        setDraftSavedHint(false);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [draft, hasContent]);

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    'Hello Barnan — Portfolio Inquiry'
  )}`;

  const activeDraft = submittedDraft ?? draft;
  const formattedBody = [
    `Hi ${profile.name.split(' ')[0]},`,
    '',
    activeDraft.message.trim(),
    '',
    '—',
    activeDraft.name.trim(),
    activeDraft.email.trim(),
  ].join('\n');

  const composedMailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[${activeDraft.topic}] From ${activeDraft.name.trim()}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleFieldChange = (field: keyof ContactDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateDraft(draft);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedDraft({
      name: draft.name.trim(),
      email: draft.email.trim(),
      topic: draft.topic,
      message: draft.message.trim(),
    });
  };

  const handleClearDraft = () => {
    setDraft(EMPTY_DRAFT);
    setErrors({});
    setSubmittedDraft(null);
    setDraftSavedHint(false);
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleCopyMessage = async () => {
    const fullText = `To: ${profile.email}\nSubject: [${activeDraft.topic}] From ${activeDraft.name}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setMessageCopied(true);
      window.setTimeout(() => setMessageCopied(false), 2400);
    } catch {
      setMessageCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: 'easeOut' }}
          className="relative rounded-2xl surface-card overflow-hidden p-7 sm:p-10 lg:p-12"
        >
          {/* Top Specular Gradient Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
          />

          {/* Subtle Ambient Illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-blue-600/14 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-violet-600/14 blur-[100px]"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Heading + Interactive Contact Form */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1.5">
                <p className="text-sm sm:text-base font-semibold tracking-wide text-blue-400">
                  06. Contact
                </p>
                <h2
                  id="contact-heading"
                  className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-50 leading-[1.12]"
                >
                  Have an Idea? Let&apos;s Build Something Great.
                </h2>
                <p className="text-sm sm:text-base text-slate-300/90 leading-[1.65] max-w-xl pt-0.5">
                  Send a quick note below for internships, collaborations, or project ideas—your
                  draft saves automatically while you type.
                </p>
              </div>

              {submittedDraft ? (
                <div className="rounded-xl border border-emerald-400/25 bg-[#060B12]/85 p-5 sm:p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Message Ready to Send</span>
                      </p>
                      <p className="text-xs text-slate-400">
                        Open it directly in your email app or copy the formatted message below.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] p-4 space-y-2 text-xs text-slate-200">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-400 pb-2 border-b border-white/[0.06]">
                      <span>
                        <strong className="text-slate-200 font-medium">From:</strong>{' '}
                        {submittedDraft.name} ({submittedDraft.email})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        <strong className="text-slate-200 font-medium">Topic:</strong>{' '}
                        {submittedDraft.topic}
                      </span>
                    </div>
                    <p className="whitespace-pre-wrap leading-relaxed text-slate-200 pt-1">
                      {submittedDraft.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={composedMailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.24)] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.11] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {messageCopied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                          <span className="text-emerald-300">Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedDraft(null)}
                      className="px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors whitespace-nowrap"
                    >
                      Edit Draft
                    </button>

                    <button
                      type="button"
                      onClick={handleClearDraft}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-400 hover:text-rose-300 transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>New Message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={draft.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Aarav Sharma"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#060912]/90 border text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/60 ${
                          errors.name
                            ? 'border-rose-400/70 focus:border-rose-400'
                            : 'border-white/[0.1] focus:border-blue-400'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1 text-xs text-rose-300">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={draft.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#060912]/90 border text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/60 ${
                          errors.email
                            ? 'border-rose-400/70 focus:border-rose-400'
                            : 'border-white/[0.1] focus:border-blue-400'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1 text-xs text-rose-300">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={draft.topic}
                      onChange={(e) => handleFieldChange('topic', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#060912]/90 border border-white/[0.1] text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/60 transition-colors"
                    >
                      {TOPIC_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#0B0F19]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Message
                      </label>
                      <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                        {draft.message.length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={draft.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#060912]/90 border text-slate-100 placeholder:text-slate-500 resize-y min-h-[112px] transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/60 ${
                        errors.message
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/[0.1] focus:border-blue-400'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1 text-xs text-rose-300">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_10px_28px_-6px_rgba(37,99,235,0.55)] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0E17]"
                      >
                        <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Prepare Message</span>
                      </button>

                      {hasContent && (
                        <button
                          type="button"
                          onClick={handleClearDraft}
                          className="text-xs font-medium text-slate-400 hover:text-rose-300 transition-colors"
                        >
                          Clear draft
                        </button>
                      )}
                    </div>

                    {draftSavedHint && (
                      <span className="text-[11px] text-slate-500">Draft saved locally</span>
                    )}
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Direct Channels & Resume Actions */}
            <div className="lg:col-span-5 space-y-3.5 lg:pt-1">
              <p className="text-xs font-semibold tracking-wide text-slate-400">
                Direct Channels
              </p>

              <a
                href={mailtoHref}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#060912]/80 hover:bg-[#0B101D] border border-white/[0.08] hover:border-blue-400/40 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:-translate-y-0.5 transition-all duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/10 border border-blue-400/25 text-blue-300 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-100">Direct Email</p>
                    <p className="text-xs text-slate-400 font-mono truncate">{profile.email}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-150"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#060912]/80 hover:bg-[#0B101D] border border-white/[0.08] hover:border-blue-400/40 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:-translate-y-0.5 transition-all duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/10 border border-blue-400/25 text-blue-300 flex items-center justify-center shrink-0">
                    <LinkedInMark className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-100">LinkedIn</p>
                    <p className="text-xs text-slate-400 truncate">
                      in/barnan-mandal-750b6b419
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-150"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#060912]/80 hover:bg-[#0B101D] border border-white/[0.08] hover:border-violet-400/40 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:-translate-y-0.5 transition-all duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/10 border border-violet-400/25 text-violet-300 flex items-center justify-center shrink-0">
                    <GitHubMark className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-100">GitHub</p>
                    <p className="text-xs text-slate-400 font-mono truncate">
                      github.com/Barnan2008
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-500 group-hover:text-violet-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-150"
                  aria-hidden="true"
                />
              </a>

              {/* Quick Actions Row */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                {onPreviewResume && (
                  <button
                    type="button"
                    onClick={onPreviewResume}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-300 hover:text-white bg-blue-500/10 hover:bg-blue-500/20 border border-blue-400/25 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Preview Resume</span>
                  </button>
                )}

                <a
                  href={profile.resumePdfPath}
                  download={profile.resumeDownloadFilename}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-transparent hover:bg-white/[0.06] border border-white/[0.08] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Download className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  <span>PDF</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>{profile.statusText}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
