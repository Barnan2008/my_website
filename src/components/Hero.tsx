import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Eye, Terminal, Layers, BookOpen } from 'lucide-react';
import { GitHubMark, LinkedInMark } from './BrandIcons';
import { HeroBackground } from './HeroBackground';
import type { PortfolioData } from '../data/portfolioData';

interface HeroProps {
  profile: PortfolioData['profile'];
  education: PortfolioData['education'];
  onPreviewResume?: () => void;
}

type StudioTab = 'profile' | 'stack' | 'coursework';

const CODE_LINES = [
  { num: '01', content: 'profile: {' },
  { num: '02', content: "  name: 'Barnan Mandal'," },
  { num: '03', content: "  campus: 'VIT Vellore'," },
  { num: '04', content: "  program: 'B.Tech Information Technology'," },
  { num: '05', content: "  languages: ['Python', 'C++', 'JavaScript']," },
  { num: '06', content: "  focus: ['Software Dev', 'Web', 'AI']," },
  { num: '07', content: "  status: 'Open to Internships & Projects'" },
  { num: '08', content: '}' },
];

export function Hero({ profile, education, onPreviewResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(() =>
    profile.animatedRoles.length > 1 ? 1 : 0
  );
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('profile');
  const [hoveredLayer, setHoveredLayer] = useState<'web' | 'core' | 'tools' | null>(null);
  const [isNameHovered, setIsNameHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightBackground = useMotionTemplate`radial-gradient(130px circle at ${mouseX}px ${mouseY}px, rgba(96, 165, 250, 0.34), rgba(139, 92, 246, 0.16) 55%, transparent 80%)`;

  const [isStripHovered, setIsStripHovered] = useState(false);
  const stripMouseX = useMotionValue(0);
  const stripMouseY = useMotionValue(0);
  const stripSpotlight = useMotionTemplate`radial-gradient(260px circle at ${stripMouseX}px ${stripMouseY}px, rgba(59, 130, 246, 0.18), rgba(139, 92, 246, 0.08) 55%, transparent 82%)`;

  const handleStripMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stripMouseX.set(e.clientX - rect.left);
    stripMouseY.set(e.clientY - rect.top);
  };

  const handleNamePointerMove = (e: React.PointerEvent<HTMLParagraphElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  useEffect(() => {
    const roles = profile.animatedRoles;
    if (roles.length === 0) return;

    const currentFullText = roles[roleIndex % roles.length];

    if (prefersReducedMotion) {
      setDisplayedRole(currentFullText);
      return;
    }

    let timeoutId: number;

    if (!isDeleting && displayedRole.length < currentFullText.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayedRole(currentFullText.slice(0, displayedRole.length + 1));
      }, 65);
    } else if (!isDeleting && displayedRole.length === currentFullText.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && displayedRole.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayedRole(currentFullText.slice(0, displayedRole.length - 1));
      }, 35);
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 260);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedRole, isDeleting, roleIndex, profile.animatedRoles, prefersReducedMotion]);

  return (
    <section
      ref={heroSectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-white/[0.06]"
    >
      {/* Radial-Masked Architectural Hero Grid, Animated Gradient Mesh & Interactive Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <HeroBackground sectionRef={heroSectionRef} />
        <div className="absolute inset-0 bg-hero-grid opacity-85" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/5 w-[38rem] h-[32rem] rounded-full bg-blue-600/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/8 w-[32rem] h-[30rem] rounded-full bg-violet-600/11 blur-[130px]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Two-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-5">
            {/* Unboxed Status Line */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium tracking-wide text-blue-400">
              <span>{profile.statusText}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-slate-400">{education.shortInstitution}</span>
            </div>

            {/* Name & Animated Role */}
            <div className="space-y-3">
              <motion.p
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') setIsNameHovered(true);
                }}
                onPointerMove={handleNamePointerMove}
                onPointerLeave={() => setIsNameHovered(false)}
                onClick={() => setPulseCount((c) => c + 1)}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="group relative inline-block overflow-hidden select-none px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500/10 via-white/[0.04] to-violet-500/10 border border-blue-400/25 hover:border-blue-400/65 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_10px_28px_-8px_rgba(37,99,235,0.3)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2),0_16px_36px_-8px_rgba(99,102,241,0.5)] cursor-pointer"
              >
                {/* Cursor-Tracking Interactive Spotlight */}
                <motion.span
                  aria-hidden="true"
                  style={{ background: spotlightBackground }}
                  animate={{ opacity: isNameHovered ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute inset-0 z-0"
                />

                {/* Continuous Moving Shimmer Sweep */}
                <motion.span
                  aria-hidden="true"
                  animate={prefersReducedMotion ? { opacity: 0 } : { x: ['-140%', '240%'] }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 3.6,
                          repeat: Infinity,
                          repeatDelay: 1.4,
                          ease: 'easeInOut',
                        }
                  }
                  className="pointer-events-none absolute inset-y-0 z-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />

                <span className="relative z-10 inline-flex items-baseline gap-2.5 sm:gap-3.5 whitespace-nowrap">
                  <span className="inline-block pr-0.5 font-['Geistamond','Cormorant_Garamond','EB_Garamond',Garamond,Georgia,serif] font-semibold uppercase text-[1.6rem] sm:text-[2.45rem] leading-none tracking-[-0.02em] bg-[linear-gradient(95deg,#38BDF8_0%,#818CF8_32%,#C084FC_62%,#F472B6_88%,#38BDF8_100%)] bg-[length:165%_100%] bg-left group-hover:bg-right bg-clip-text text-transparent [-webkit-text-fill-color:transparent] transition-[background-position] duration-500 ease-out">
                    Hello I&apos;m
                  </span>
                  <span className="font-['Swis721_Cn_BT','Swiss_721_Condensed','Barlow_Condensed','Arial_Narrow',sans-serif] font-bold uppercase text-2xl sm:text-[2.35rem] leading-none tracking-[0.12em] text-slate-50 [-webkit-text-fill-color:rgba(248,250,252,0.08)] [-webkit-text-stroke-width:1.5px] [-webkit-text-stroke-color:#F8FAFC] group-hover:[-webkit-text-stroke-color:#93C5FD] group-hover:[text-shadow:0_0_16px_rgba(96,165,250,0.45)] transition-[color,text-shadow] duration-200">
                    {profile.name}
                  </span>
                </span>

                {/* Click Ripple Flash */}
                {pulseCount > 0 && !prefersReducedMotion && (
                  <motion.span
                    key={pulseCount}
                    aria-hidden="true"
                    initial={{ opacity: 0.45, scale: 0.92 }}
                    animate={{ opacity: 0, scale: 1.25 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 z-0 rounded-xl border border-blue-300/70 bg-blue-400/15"
                  />
                )}
              </motion.p>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base text-slate-400 min-h-[1.75rem]">
                <span className="text-slate-300 font-medium">Information Technology Student</span>
                <span aria-hidden="true" className="text-slate-600">
                  |
                </span>
                <span
                  aria-label={profile.animatedRoles[roleIndex % profile.animatedRoles.length]}
                  className="inline-flex items-center font-semibold"
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                    {displayedRole}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: [1, 1, 0, 0] }
                    }
                    transition={{
                      duration: 0.85,
                      repeat: Infinity,
                      times: [0, 0.49, 0.5, 1],
                      ease: 'linear',
                    }}
                    className="ml-0.5 inline-block w-[2px] h-[1.15em] bg-blue-400 rounded-full"
                  />
                </span>
              </div>
            </div>

            {/* Primary Display Headline */}
            <h1
              id="hero-heading"
              className="text-[2.5rem] sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.03em] text-slate-50 leading-[1.06]"
            >
              Building Ideas Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400">
                Digital Experiences.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-[1.075rem] text-slate-300/90 leading-[1.7] max-w-xl">
              {profile.supportingText}
            </p>

            {/* Primary & Secondary CTAs + Social Icon Links */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group/cta inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_10px_28px_-6px_rgba(37,99,235,0.55)] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06080D]"
              >
                <span>Explore My Projects</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <motion.a
                href={profile.resumePdfPath}
                download={profile.resumeDownloadFilename}
                whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { y: 0, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="group/dl relative overflow-hidden inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-100 hover:text-white bg-white/[0.04] hover:bg-gradient-to-r hover:from-blue-600/25 hover:via-indigo-500/20 hover:to-violet-600/25 border border-white/[0.12] hover:border-blue-400/70 rounded-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_14px_32px_-6px_rgba(59,130,246,0.55),0_0_20px_-4px_rgba(139,92,246,0.45)] transition-[background-color,border-color,box-shadow,color] duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[150%] -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover/dl:translate-x-[320%]"
                />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="relative z-10 w-5 h-5 shrink-0 drop-shadow-[0_0_8px_rgba(59,130,246,0.45)] transition-all duration-200 group-hover/dl:scale-110 group-hover/dl:drop-shadow-[0_0_12px_rgba(129,140,248,0.85)]"
                >
                  <defs>
                    <linearGradient
                      id="heroResumeIconBg"
                      x1="2"
                      y1="2"
                      x2="22"
                      y2="22"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#3B82F6" stopOpacity="0.28" />
                      <stop offset="0.5" stopColor="#6366F1" stopOpacity="0.22" />
                      <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.32" />
                    </linearGradient>
                    <linearGradient
                      id="heroResumeIconBorder"
                      x1="2"
                      y1="2"
                      x2="22"
                      y2="22"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#60A5FA" />
                      <stop offset="0.5" stopColor="#818CF8" />
                      <stop offset="1" stopColor="#C084FC" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="1.5"
                    y="1.5"
                    width="21"
                    height="21"
                    rx="6"
                    fill="url(#heroResumeIconBg)"
                    stroke="url(#heroResumeIconBorder)"
                    strokeWidth="1.4"
                  />
                  <g className="transition-transform duration-200 group-hover/dl:translate-y-[1.25px]">
                    <path
                      d="M12 6.25V13.75M8.75 10.75L12 14L15.25 10.75"
                      stroke="#F8FAFC"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <path
                    d="M8 17.25H16"
                    stroke="url(#heroResumeIconBorder)"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="relative z-10">My Resume</span>
              </motion.a>

              {onPreviewResume && (
                <button
                  type="button"
                  onClick={onPreviewResume}
                  aria-label="Preview resume PDF"
                  title="Preview resume PDF"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.03] hover:bg-blue-500/15 border border-white/[0.09] hover:border-blue-400/45 text-slate-300 hover:text-blue-200 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <div className="flex items-center gap-2.5 pl-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Barnan Mandal on GitHub"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.09] hover:border-blue-400/40 text-slate-300 hover:text-white hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <GitHubMark className="w-5 h-5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Barnan Mandal on LinkedIn"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.09] hover:border-blue-400/40 text-slate-300 hover:text-white hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <LinkedInMark className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Developer Architecture Studio */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/[0.1] glass-surface overflow-hidden">
              {/* Subtle Top Edge Accent */}
              <div
                aria-hidden="true"
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
              />

              {/* Top Window Header with Animated Segmented Switcher */}
              <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.07] bg-white/[0.015]">
                <div
                  role="tablist"
                  aria-label="Developer workspace views"
                  className="flex items-center gap-1 bg-[#06080D]/90 p-1 rounded-xl border border-white/[0.07]"
                >
                  {(
                    [
                      { id: 'profile', label: 'developer.ts', icon: Terminal },
                      { id: 'stack', label: 'architecture', icon: Layers },
                      { id: 'coursework', label: 'vit.json', icon: BookOpen },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = studioTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStudioTab(tab.id)}
                        className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-studio-tab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600/35 to-violet-600/35 border border-blue-400/30"
                          />
                        )}
                        <Icon className="relative z-10 w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[11px] text-slate-500 hidden sm:inline whitespace-nowrap">
                  TS · UTF-8
                </span>
              </div>

              {/* Studio Body */}
              <div className="p-5 sm:p-6 min-h-[305px] flex flex-col justify-between">
                {studioTab === 'profile' && (
                  <div className="font-mono text-xs sm:text-[12.5px] leading-[1.75] overflow-x-auto">
                    {CODE_LINES.map((line, i) => (
                      <div key={line.num} className="flex items-baseline gap-4">
                        <span className="text-slate-600 select-none tabular-nums text-[11px]">
                          {line.num}
                        </span>
                        <span
                          className={
                            i === 0 || i === CODE_LINES.length - 1
                              ? 'text-slate-300'
                              : i === 1
                              ? 'text-blue-200 font-medium'
                              : i === 6
                              ? 'text-emerald-300'
                              : 'text-slate-300/95'
                          }
                        >
                          {line.content}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {studioTab === 'stack' && (
                  <div className="space-y-3">
                    <svg
                      viewBox="0 0 360 190"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Interactive isometric layered software architecture graphic showing client web layer, application logic, and version-controlled tooling"
                    >
                      <defs>
                        <linearGradient id="layerTop" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.28" />
                        </linearGradient>
                        <linearGradient id="layerMid" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.18" />
                        </linearGradient>
                      </defs>

                      {/* Bottom Isometric Plane: Git & Tooling */}
                      <g
                        onMouseEnter={() => setHoveredLayer('tools')}
                        onMouseLeave={() => setHoveredLayer(null)}
                        className="cursor-pointer transition-opacity duration-150"
                      >
                        <polygon
                          points="180,108 316,144 180,180 44,144"
                          fill={
                            hoveredLayer === 'tools'
                              ? 'rgba(59,130,246,0.16)'
                              : 'rgba(255,255,255,0.035)'
                          }
                          stroke={
                            hoveredLayer === 'tools'
                              ? 'rgba(96,165,250,0.7)'
                              : 'rgba(148,163,184,0.3)'
                          }
                          strokeWidth="1.25"
                        />
                        <text
                          x="180"
                          y="148"
                          textAnchor="middle"
                          fill="#CBD5E1"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          Git · GitHub · VS Code
                        </text>
                      </g>

                      {/* Middle Isometric Plane: Programming Logic */}
                      <g
                        onMouseEnter={() => setHoveredLayer('core')}
                        onMouseLeave={() => setHoveredLayer(null)}
                        className="cursor-pointer transition-opacity duration-150"
                      >
                        <polygon
                          points="180,63 316,99 180,135 44,99"
                          fill="url(#layerMid)"
                          stroke={
                            hoveredLayer === 'core'
                              ? 'rgba(147,197,253,0.9)'
                              : 'rgba(96,165,250,0.48)'
                          }
                          strokeWidth="1.3"
                        />
                        <text
                          x="180"
                          y="103"
                          textAnchor="middle"
                          fill="#E2E8F0"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          Python · C++ · Problem-Solving
                        </text>
                      </g>

                      {/* Top Isometric Plane: Interactive Web */}
                      <g
                        onMouseEnter={() => setHoveredLayer('web')}
                        onMouseLeave={() => setHoveredLayer(null)}
                        className="cursor-pointer transition-opacity duration-150"
                      >
                        <polygon
                          points="180,18 316,54 180,90 44,54"
                          fill="url(#layerTop)"
                          stroke={
                            hoveredLayer === 'web'
                              ? 'rgba(196,181,253,0.95)'
                              : 'rgba(167,139,250,0.68)'
                          }
                          strokeWidth="1.45"
                        />
                        <text
                          x="180"
                          y="58"
                          textAnchor="middle"
                          fill="#F8FAFC"
                          fontSize="11.5"
                          fontWeight="600"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          HTML · CSS · JavaScript · WebSockets
                        </text>
                      </g>
                    </svg>
                    <p className="text-xs text-slate-400 text-center min-h-[1.25rem]">
                      {hoveredLayer === 'web'
                        ? 'Interactive client interfaces & real-time browser events.'
                        : hoveredLayer === 'core'
                        ? 'Algorithmic thinking & structured programming foundations.'
                        : hoveredLayer === 'tools'
                        ? 'Version-controlled workflows & modern IDE tooling.'
                        : 'Hover any architecture plane to inspect focus areas.'}
                    </p>
                  </div>
                )}

                {studioTab === 'coursework' && (
                  <div className="font-mono text-xs leading-relaxed text-slate-300 space-y-3">
                    <div className="flex items-center justify-between text-slate-400 pb-2.5 border-b border-white/[0.06]">
                      <span>Vellore Institute of Technology</span>
                      <span className="tabular-nums text-blue-400">2026–2030</span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-slate-400">Confirmed Coursework:</p>
                      {education.coursework.map((course, idx) => (
                        <div
                          key={course}
                          className="flex items-center justify-between py-2 px-3 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                        >
                          <span className="text-slate-100">{course}</span>
                          <span className="text-blue-400/80 tabular-nums">0{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
                  <span>Vellore, Tamil Nadu</span>
                  <a
                    href="#about"
                    className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                  >
                    Read Academic Bio →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Monograph Spec Strip Below Hero Split */}
        <motion.div
          onMouseEnter={() => setIsStripHovered(true)}
          onMouseMove={handleStripMouseMove}
          onMouseLeave={() => setIsStripHovered(false)}
          whileHover={prefersReducedMotion ? undefined : { y: -3 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="relative overflow-hidden mt-12 p-2 sm:p-2.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.035] border border-white/[0.08] hover:border-blue-400/35 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_16px_38px_-10px_rgba(37,99,235,0.28)] grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-0 md:divide-x md:divide-white/[0.07] transition-[background-color,border-color,box-shadow] duration-200 will-change-transform"
        >
          {/* Top Specular Rim Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-blue-400/45 to-transparent"
          />

          {/* Cursor-Reactive Glass Spotlight */}
          <motion.span
            aria-hidden="true"
            style={{ background: stripSpotlight }}
            animate={{ opacity: isStripHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0"
          />

          <div className="group/stat relative z-10 rounded-xl px-4 py-3.5 transition-all duration-200 hover:bg-gradient-to-br hover:from-blue-500/12 hover:via-indigo-500/8 hover:to-violet-500/12 hover:-translate-y-0.5 cursor-default">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-4 right-4 h-[2px] scale-x-0 group-hover/stat:scale-x-100 origin-left transition-transform duration-200 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 shadow-[0_0_8px_rgba(96,165,250,0.85)]"
            />
            <p className="text-xs font-medium text-slate-400 group-hover/stat:text-blue-300 transition-colors duration-150">
              Institution
            </p>
            <p className="mt-1 font-display text-base sm:text-lg font-semibold text-slate-100 group-hover/stat:text-white transition-colors duration-150">
              VIT Vellore
            </p>
          </div>

          <div className="group/stat relative z-10 rounded-xl px-4 py-3.5 transition-all duration-200 hover:bg-gradient-to-br hover:from-blue-500/12 hover:via-indigo-500/8 hover:to-violet-500/12 hover:-translate-y-0.5 cursor-default">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-4 right-4 h-[2px] scale-x-0 group-hover/stat:scale-x-100 origin-left transition-transform duration-200 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 shadow-[0_0_8px_rgba(96,165,250,0.85)]"
            />
            <p className="text-xs font-medium text-slate-400 group-hover/stat:text-blue-300 transition-colors duration-150">
              Academic Program
            </p>
            <p className="mt-1 font-display text-base sm:text-lg font-semibold text-slate-100 group-hover/stat:text-white transition-colors duration-150">
              B.Tech Information Technology
            </p>
          </div>

          <div className="group/stat relative z-10 rounded-xl px-4 py-3.5 transition-all duration-200 hover:bg-gradient-to-br hover:from-blue-500/12 hover:via-indigo-500/8 hover:to-violet-500/12 hover:-translate-y-0.5 cursor-default">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-4 right-4 h-[2px] scale-x-0 group-hover/stat:scale-x-100 origin-left transition-transform duration-200 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 shadow-[0_0_8px_rgba(96,165,250,0.85)]"
            />
            <p className="text-xs font-medium text-slate-400 group-hover/stat:text-blue-300 transition-colors duration-150">
              Expected Graduation
            </p>
            <p className="mt-1 text-base sm:text-lg font-semibold text-slate-100 group-hover/stat:text-white font-mono tabular-nums transition-colors duration-150">
              2030 (2026–2030)
            </p>
          </div>

          <div className="group/stat relative z-10 rounded-xl px-4 py-3.5 transition-all duration-200 hover:bg-gradient-to-br hover:from-blue-500/12 hover:via-indigo-500/8 hover:to-violet-500/12 hover:-translate-y-0.5 cursor-default">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-4 right-4 h-[2px] scale-x-0 group-hover/stat:scale-x-100 origin-left transition-transform duration-200 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 shadow-[0_0_8px_rgba(96,165,250,0.85)]"
            />
            <p className="text-xs font-medium text-slate-400 group-hover/stat:text-blue-300 transition-colors duration-150">
              Availability
            </p>
            <p className="mt-1 font-display text-base sm:text-lg font-semibold text-blue-400 group-hover/stat:text-blue-300 transition-colors duration-150">
              Internships &amp; Projects
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
