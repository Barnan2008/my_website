import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  RotateCcw,
  X,
} from 'lucide-react';
import { GitHubMark } from './BrandIcons';
import type { PortfolioData, ProjectItem } from '../data/portfolioData';

interface PortfolioAssistantDrawerProps {
  data: PortfolioData;
  onPreviewResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ParsedAction {
  token: string;
  label: string;
  kind: 'resume' | 'contact' | 'skills' | 'education' | 'projects' | 'github' | 'project';
  projectId?: string;
}

const SESSION_STORAGE_KEY = 'barnan_assistant_chat_v1';

const STARTER_PROMPTS = [
  "Tell me about Barnan's VIT experience",
  'What are his strongest technical skills?',
  'Walk me through his projects',
  'How can I contact him for an internship?',
];

function loadInitialMessages(): ChatMessage[] {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (m): m is ChatMessage =>
        Boolean(m) &&
        typeof m === 'object' &&
        typeof (m as ChatMessage).id === 'string' &&
        ((m as ChatMessage).role === 'user' || (m as ChatMessage).role === 'assistant') &&
        typeof (m as ChatMessage).text === 'string'
    );
  } catch {
    return [];
  }
}

function parseAssistantOutput(
  rawText: string,
  projects: ProjectItem[]
): { visibleText: string; actions: ParsedAction[] } {
  const actions: ParsedAction[] = [];
  const seen = new Set<string>();

  const completeRegex = /\[\[action:([a-z0-9:-]+)\]\]/gi;
  let match: RegExpExecArray | null;
  while ((match = completeRegex.exec(rawText)) !== null) {
    const token = match[1].toLowerCase();
    if (seen.has(token)) continue;
    seen.add(token);

    if (token === 'resume') {
      actions.push({ token, label: 'Preview Resume', kind: 'resume' });
    } else if (token === 'contact') {
      actions.push({ token, label: 'Go to Contact', kind: 'contact' });
    } else if (token === 'skills') {
      actions.push({ token, label: 'View Skills', kind: 'skills' });
    } else if (token === 'education') {
      actions.push({ token, label: 'VIT Education', kind: 'education' });
    } else if (token === 'projects') {
      actions.push({ token, label: 'Browse Projects', kind: 'projects' });
    } else if (token === 'github') {
      actions.push({ token, label: 'Open GitHub', kind: 'github' });
    } else if (token.startsWith('project:')) {
      const projectId = token.slice('project:'.length);
      const found = projects.find((p) => p.id === projectId);
      if (found) {
        actions.push({
          token,
          label: `Inspect ${found.title}`,
          kind: 'project',
          projectId: found.id,
        });
      }
    }
  }

  // Strip both complete tags and any in-progress trailing "[[act..." fragment during streaming
  const visibleText = rawText
    .replace(completeRegex, '')
    .replace(/\[\[[^\]]*$/, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return { visibleText, actions: actions.slice(0, 3) };
}

function renderInlineBold(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-slate-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

function FormattedMessage({
  text,
  streaming,
}: {
  text: string;
  streaming?: boolean;
}) {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (idx: number) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`list-${idx}`} className="list-disc pl-4 space-y-1 text-slate-200/95">
        {listItems.map((item, itemIdx) => (
          <li key={`li-${idx}-${itemIdx}`} className="leading-relaxed">
            {renderInlineBold(item, `li-${idx}-${itemIdx}`)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList(idx);
      return;
    }

    const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }

    flushList(idx);
    blocks.push(
      <p key={`p-${idx}`} className="leading-relaxed text-slate-200/95">
        {renderInlineBold(trimmed, `p-${idx}`)}
      </p>
    );
  });

  flushList(lines.length);

  return (
    <div className="space-y-2 text-[13.5px]">
      {blocks}
      {streaming && (
        <span
          aria-hidden="true"
          className="inline-block w-1.5 h-3.5 align-middle rounded-[1px] bg-cyan-400 animate-pulse"
        />
      )}
    </div>
  );
}

function MiniBotIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path d="M18 10.5V6.5" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="18" cy="5.2" r="2" fill="#38BDF8" />
      <rect x="3.5" y="16.5" width="3" height="6.5" rx="1.4" fill="#38BDF8" fillOpacity="0.7" />
      <rect x="29.5" y="16.5" width="3" height="6.5" rx="1.4" fill="#818CF8" fillOpacity="0.75" />
      <path
        d="M11 11H25C27.2091 11 29 12.7909 29 15V23.5C29 25.9853 26.9853 28 24.5 28H11.5C9.01472 28 7 25.9853 7 23.5V15C7 12.7909 8.79086 11 11 11Z"
        fill="#131D31"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />
      <rect
        x="10"
        y="14.5"
        width="16"
        height="8.5"
        rx="3.2"
        fill="#050B18"
        stroke="#38BDF8"
        strokeOpacity="0.5"
        strokeWidth="0.9"
      />
      <rect x="12.7" y="16.9" width="3.6" height="3.7" rx="1.2" fill="#7DD3FC" />
      <rect x="19.7" y="16.9" width="3.6" height="3.7" rx="1.2" fill="#7DD3FC" />
      <rect x="14" y="24.8" width="8" height="1.5" rx="0.75" fill="#60A5FA" fillOpacity="0.7" />
    </svg>
  );
}

export function PortfolioAssistantDrawer({
  data,
  onPreviewResume,
  onSelectProject,
}: PortfolioAssistantDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(loadInitialMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [error, setError] = useState<{ message: string; retryPrompt?: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const endRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(messages.slice(-24)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (finePointer) {
      window.setTimeout(() => textareaRef.current?.focus(), 140);
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [messages, loading, open, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const executeAction = (action: ParsedAction) => {
    if (action.kind === 'resume') {
      setOpen(false);
      onPreviewResume();
      return;
    }

    if (action.kind === 'project' && action.projectId) {
      const target = data.projects.find((p) => p.id === action.projectId);
      if (target) {
        setOpen(false);
        onSelectProject(target);
      }
      return;
    }

    if (action.kind === 'github') {
      // Standard anchor behavior handled directly on <a>
      return;
    }

    const sectionId =
      action.kind === 'contact'
        ? 'contact'
        : action.kind === 'skills'
        ? 'skills'
        : action.kind === 'education'
        ? 'education'
        : 'projects';

    setOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }, 120);
  };

  const renderActionIcon = (kind: ParsedAction['kind']) => {
    switch (kind) {
      case 'resume':
        return <FileText className="w-3 h-3" aria-hidden="true" />;
      case 'contact':
        return <Mail className="w-3 h-3" aria-hidden="true" />;
      case 'skills':
        return <Code2 className="w-3 h-3" aria-hidden="true" />;
      case 'education':
        return <GraduationCap className="w-3 h-3" aria-hidden="true" />;
      case 'project':
      case 'projects':
        return <Layers className="w-3 h-3" aria-hidden="true" />;
      case 'github':
        return <GitHubMark className="w-3 h-3" />;
    }
  };

  const sendQuestion = async (rawPrompt: string, isRetry = false) => {
    const prompt = rawPrompt.trim();
    if (!prompt || loading) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setError(null);
    const historySnapshot = messages
      .slice(-10)
      .map(({ role, text }) => ({
        role,
        text: role === 'assistant' ? parseAssistantOutput(text, data.projects).visibleText : text,
      }));

    if (!isRetry) {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', text: prompt },
      ]);
      setInput('');
    }

    const assistantId = `a-${Date.now()}`;
    setLoading(true);
    setStreamingId(null);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
        },
        signal: controller.signal,
        body: JSON.stringify({
          message: prompt,
          stream: true,
          history: isRetry ? historySnapshot.slice(0, -1) : historySnapshot,
          context: {
            skills: data.skills.map(({ name, category, summary }) => ({
              name,
              category,
              summary,
            })),
            projects: data.projects.map(
              ({ title, statusLabel, description, technologies, liveUrl, repoUrl }) => ({
                title,
                statusLabel,
                description,
                technologies,
                liveUrl,
                repoUrl,
              })
            ),
            certifications: data.certifications.map(
              ({ title, issuer, entryType, completionDate, certificateUrl }) => ({
                title,
                issuer,
                entryType,
                completionDate,
                certificateUrl,
              })
            ),
          },
        }),
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
        const payload = (await response.json().catch(() => ({}))) as {
          reply?: string;
          error?: string;
        };
        if (response.ok && payload.reply) {
          setMessages((prev) => [
            ...prev,
            { id: assistantId, role: 'assistant', text: payload.reply! },
          ]);
          return;
        }
        setError({
          message:
            payload.error ||
            'Could not get a response right now. Please try again in a moment.',
          retryPrompt: prompt,
        });
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let addedMessage = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const rawEvent of events) {
          const line = rawEvent
            .split('\n')
            .find((l) => l.startsWith('data:'));
          if (!line) continue;

          const dataStr = line.slice(5).trim();
          if (!dataStr) continue;

          let parsed: { type?: string; text?: string; error?: string };
          try {
            parsed = JSON.parse(dataStr) as { type?: string; text?: string; error?: string };
          } catch {
            continue;
          }

          if (parsed.type === 'delta' && typeof parsed.text === 'string') {
            accumulated += parsed.text;
            if (!addedMessage) {
              addedMessage = true;
              setStreamingId(assistantId);
              setMessages((prev) => [
                ...prev,
                { id: assistantId, role: 'assistant', text: accumulated },
              ]);
            } else {
              const snapshot = accumulated;
              setMessages((prev) =>
                prev.map((m) => (m.id === assistantId ? { ...m, text: snapshot } : m))
              );
            }
          } else if (parsed.type === 'error') {
            if (addedMessage) {
              setMessages((prev) => prev.filter((m) => m.id !== assistantId));
            }
            setError({
              message:
                parsed.error || 'Could not complete the response. Please try again.',
              retryPrompt: prompt,
            });
            return;
          }
        }
      }

      if (!addedMessage) {
        setError({
          message: 'The assistant returned an empty response. Please try rephrasing your question.',
          retryPrompt: prompt,
        });
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError({
        message: 'Network error while reaching the assistant. Please check your connection and retry.',
        retryPrompt: prompt,
      });
    } finally {
      setLoading(false);
      setStreamingId(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendQuestion(input);
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setError(null);
    setInput('');
    setLoading(false);
    setStreamingId(null);
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleCopy = async (id: string, visibleText: string) => {
    try {
      await navigator.clipboard.writeText(visibleText);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <>
      {/* Floating Robotic Agent Launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open Barnan's portfolio assistant"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
            whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className="group/bot fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 h-[54px] pl-2.5 pr-2.5 sm:pr-4 rounded-2xl overflow-hidden bg-gradient-to-b from-[#11192E]/95 via-[#0B1120]/96 to-[#070B14]/98 border border-cyan-400/40 hover:border-cyan-300/80 text-slate-50 shadow-[inset_0_1px_0_0_rgba(165,243,252,0.28),inset_0_-1px_0_0_rgba(59,130,246,0.22),0_16px_40px_-10px_rgba(14,165,233,0.45),0_0_24px_-8px_rgba(99,102,241,0.5)] hover:shadow-[inset_0_1px_0_0_rgba(186,230,253,0.45),inset_0_-1px_0_0_rgba(129,140,248,0.35),0_20px_48px_-8px_rgba(14,165,233,0.65),0_0_32px_-6px_rgba(139,92,246,0.65)] backdrop-blur-xl transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06080D]"
          >
            {/* Top Specular Visor Sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-3 right-3 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
            />

            {/* Precision Corner Micro-Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-cyan-300/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-indigo-300/60"
            />

            {/* Metallic Scan Sweep on Hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[160%] -skew-x-12 bg-gradient-to-r from-transparent via-cyan-300/18 to-transparent transition-transform duration-500 ease-out group-hover/bot:translate-x-[340%]"
            />

            {/* Recessed Robotic Head Socket & Animated SVG Avatar */}
            <span className="relative z-10 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F1B33] via-[#091022] to-[#12102B] border border-cyan-400/35 group-hover/bot:border-cyan-300/75 shadow-[inset_0_2px_6px_rgba(0,0,0,0.7),0_0_16px_-4px_rgba(56,189,248,0.55)] shrink-0 transition-colors">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="w-7 h-7"
              >
                <defs>
                  <linearGradient id="botChassisGrad" x1="6" y1="9" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#E2E8F0" stopOpacity="0.95" />
                    <stop offset="0.5" stopColor="#93C5FD" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#818CF8" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="botShellFill" x1="7" y1="10" x2="29" y2="29" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#1E293B" />
                    <stop offset="1" stopColor="#0B1120" />
                  </linearGradient>
                  <linearGradient id="botVisorGrad" x1="10" y1="15" x2="26" y2="23" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#040914" />
                    <stop offset="1" stopColor="#0A162E" />
                  </linearGradient>
                </defs>

                {/* Antenna Mast & Sensor Tip */}
                <path
                  d="M18 10.5V6.5"
                  stroke="url(#botChassisGrad)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <circle cx="18" cy="5.2" r="2" fill="#38BDF8" />
                <circle cx="18" cy="5.2" r="3.6" fill="#38BDF8" fillOpacity="0.22" />

                {/* Left & Right Ear Sensor Pods */}
                <rect x="3.5" y="16.5" width="3" height="6.5" rx="1.4" fill="#38BDF8" fillOpacity="0.7" />
                <rect x="29.5" y="16.5" width="3" height="6.5" rx="1.4" fill="#818CF8" fillOpacity="0.75" />

                {/* Armored Head Casing */}
                <path
                  d="M11 11H25C27.2091 11 29 12.7909 29 15V23.5C29 25.9853 26.9853 28 24.5 28H11.5C9.01472 28 7 25.9853 7 23.5V15C7 12.7909 8.79086 11 11 11Z"
                  fill="url(#botShellFill)"
                  stroke="url(#botChassisGrad)"
                  strokeWidth="1.5"
                />

                {/* Recessed Glass Visor */}
                <rect
                  x="10"
                  y="14.5"
                  width="16"
                  height="8.5"
                  rx="3.2"
                  fill="url(#botVisorGrad)"
                  stroke="#38BDF8"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                />

                {/* Animated Blinking Glowing Cyan Eyes */}
                <motion.g
                  style={{ transformOrigin: '18px 18.75px' }}
                  animate={
                    prefersReducedMotion
                      ? { scaleY: 1 }
                      : { scaleY: [1, 1, 1, 0.14, 1, 1, 1] }
                  }
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    times: [0, 0.45, 0.48, 0.51, 0.54, 0.85, 1],
                    ease: 'easeInOut',
                  }}
                >
                  <rect
                    x="12.7"
                    y="16.9"
                    width="3.6"
                    height="3.7"
                    rx="1.2"
                    fill="#7DD3FC"
                    className="group-hover/bot:fill-[#E0F2FE] transition-colors"
                  />
                  <rect
                    x="19.7"
                    y="16.9"
                    width="3.6"
                    height="3.7"
                    rx="1.2"
                    fill="#7DD3FC"
                    className="group-hover/bot:fill-[#E0F2FE] transition-colors"
                  />
                </motion.g>

                {/* Subtle Lower Voice Grille */}
                <rect x="14" y="24.8" width="8" height="1.5" rx="0.75" fill="#60A5FA" fillOpacity="0.65" />
              </svg>
            </span>

            <span className="relative z-10 hidden sm:flex flex-col items-start leading-none pr-0.5">
              <span className="text-[13px] font-semibold tracking-tight text-slate-50 group-hover/bot:text-cyan-100 transition-colors whitespace-nowrap">
                Ask about Barnan
              </span>
              <span className="mt-1 font-mono text-[10px] font-medium tracking-[0.08em] text-cyan-300/85 group-hover/bot:text-cyan-200 transition-colors whitespace-nowrap">
                AI Agent
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Slide-Over Assistant Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="assistant-drawer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={prefersReducedMotion ? { opacity: 1 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md h-full bg-[#080C16] border-l border-white/[0.1] shadow-[-24px_0_64px_-20px_rgba(0,0,0,0.9)] flex flex-col"
            >
              {/* Subtle top specular accent */}
              <div
                aria-hidden="true"
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/60 to-violet-400/50 shrink-0"
              />

              {/* Header */}
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/[0.08] bg-[#0B101D] shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F1B33] to-[#12102B] border border-cyan-400/35 shrink-0">
                    <MiniBotIcon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="assistant-drawer-title"
                      className="text-sm font-bold text-slate-50 truncate"
                    >
                      Ask about {data.profile.name.split(' ')[0]}
                    </h2>
                    <p className="text-[11px] text-slate-400 truncate">
                      AI Agent · VIT Vellore · Skills · Projects
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label="Clear conversation"
                      title="Clear conversation"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close assistant drawer"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Quick Recruiter Shortcut Strip */}
              <div className="px-5 py-2.5 border-b border-white/[0.06] bg-[#090D18] flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onPreviewResume();
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-cyan-200 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/25 rounded-lg transition-colors whitespace-nowrap"
                >
                  <FileText className="w-3 h-3" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3 h-3 text-slate-400" aria-hidden="true" />
                  <span>Jump to Contact</span>
                </a>
              </div>

              {/* Message Area */}
              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
                {messages.length === 0 ? (
                  <div className="space-y-5 pt-2">
                    <div className="rounded-2xl border border-cyan-400/15 bg-white/[0.025] p-4 space-y-1.5">
                      <p className="text-sm font-semibold text-slate-100">
                        Hi! Curious about Barnan&apos;s background?
                      </p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Ask anything about his B.Tech IT coursework at VIT Vellore, programming
                        skills, project concepts, certifications, or internship availability. Replies
                        stream live with quick links to jump right to relevant sections.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[11px] font-medium text-slate-400 px-0.5">
                        Suggested questions
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {STARTER_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => void sendQuestion(prompt)}
                            className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-200 hover:text-white bg-white/[0.03] hover:bg-cyan-500/10 border border-white/[0.08] hover:border-cyan-400/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => {
                    if (msg.role === 'user') {
                      return (
                        <div key={msg.id} className="flex justify-end">
                          <div className="max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-[13.5px] leading-relaxed text-white bg-gradient-to-br from-blue-600/90 to-indigo-600/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]">
                            {msg.text}
                          </div>
                        </div>
                      );
                    }

                    const isStreamingThis = streamingId === msg.id;
                    const { visibleText, actions } = parseAssistantOutput(msg.text, data.projects);

                    return (
                      <div key={msg.id} className="flex justify-start">
                        <div className="group relative max-w-[92%] rounded-2xl rounded-tl-sm px-4 py-3 bg-[#0D1322] border border-white/[0.08] space-y-2.5">
                          <FormattedMessage text={visibleText} streaming={isStreamingThis} />

                          {/* Clickable Portfolio Action Buttons */}
                          {!isStreamingThis && actions.length > 0 && (
                            <div className="pt-2 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                              {actions.map((action) =>
                                action.kind === 'github' ? (
                                  <a
                                    key={action.token}
                                    href={data.profile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-cyan-200 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/25 hover:border-cyan-300/50 transition-colors"
                                  >
                                    {renderActionIcon(action.kind)}
                                    <span>{action.label}</span>
                                    <ArrowUpRight className="w-3 h-3 opacity-80" aria-hidden="true" />
                                  </a>
                                ) : (
                                  <button
                                    key={action.token}
                                    type="button"
                                    onClick={() => executeAction(action)}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-cyan-200 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/25 hover:border-cyan-300/50 transition-colors"
                                  >
                                    {renderActionIcon(action.kind)}
                                    <span>{action.label}</span>
                                  </button>
                                )
                              )}
                            </div>
                          )}

                          {!isStreamingThis && visibleText && (
                            <div className="flex justify-end pt-0.5">
                              <button
                                type="button"
                                onClick={() => void handleCopy(msg.id, visibleText)}
                                aria-label="Copy answer"
                                className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-200 transition-colors"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                                    <span className="text-emerald-300">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" aria-hidden="true" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}

                {loading && !streamingId && (
                  <div className="flex justify-start" role="status" aria-live="polite">
                    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm px-4 py-3 bg-[#0D1322] border border-white/[0.08]">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={
                            prefersReducedMotion
                              ? { opacity: 0.7 }
                              : { opacity: [0.3, 1, 0.3], y: [0, -3, 0] }
                          }
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            delay: i * 0.16,
                            ease: 'easeInOut',
                          }}
                          className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                        />
                      ))}
                      <span className="sr-only">Thinking...</span>
                    </div>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-xs text-rose-200 space-y-2"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" aria-hidden="true" />
                      <p className="leading-relaxed">{error.message}</p>
                    </div>
                    {error.retryPrompt && (
                      <button
                        type="button"
                        onClick={() => void sendQuestion(error.retryPrompt!, true)}
                        className="inline-flex items-center gap-1.5 font-semibold text-rose-100 hover:text-white underline underline-offset-2"
                      >
                        Try again
                      </button>
                    )}
                  </div>
                )}

                <div ref={endRef} />
              </div>

              {/* Composer */}
              <form
                onSubmit={handleSubmit}
                className="p-4 border-t border-white/[0.08] bg-[#0B101D] shrink-0 space-y-2"
              >
                <div className="flex items-end gap-2 rounded-xl bg-[#060912] border border-white/[0.12] focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-500/25 p-2 transition-colors">
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    maxLength={1200}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about VIT, skills, or projects..."
                    aria-label="Ask a question about Barnan"
                    className="flex-1 resize-none max-h-28 bg-transparent px-2 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    aria-label="Send question"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-[10.5px] text-slate-500 px-1">
                  Grounded in Barnan&apos;s published resume and portfolio entries.
                </p>
              </form>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
