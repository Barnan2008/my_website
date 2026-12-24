import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'motion/react';
import { Download, Menu, X } from 'lucide-react';

interface NavbarProps {
  name: string;
  resumePdfPath: string;
  resumeDownloadFilename: string;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ name: _name, resumePdfPath, resumeDownloadFilename }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [barHovered, setBarHovered] = useState(false);

  const barMouseX = useMotionValue(0);
  const barMouseY = useMotionValue(0);
  const barSpotlight = useMotionTemplate`radial-gradient(280px circle at ${barMouseX}px ${barMouseY}px, rgba(59, 130, 246, 0.18), rgba(139, 92, 246, 0.08) 50%, transparent 80%)`;

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const sectionIds = ['home', 'about', 'skills', 'projects', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleBarMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    barMouseX.set(e.clientX - rect.left);
    barMouseY.set(e.clientY - rect.top);
  };

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-2.5 pb-1.5 pointer-events-none">
      {/* Top Viewport Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-50 origin-left h-[2px] bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500 shadow-[0_0_12px_rgba(96,165,250,0.8)]"
      />

      {/* Selected Floating Sculpted Obsidian-Glass Bar (div:nth-of-type(2)) */}
      <div
        onMouseEnter={() => setBarHovered(true)}
        onMouseMove={handleBarMouseMove}
        onMouseLeave={() => {
          setBarHovered(false);
          setHoveredItem(null);
        }}
        className={`pointer-events-auto relative max-w-6xl mx-auto h-[62px] px-4 sm:px-6 rounded-2xl flex items-center justify-between gap-6 lg:gap-8 overflow-hidden transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#080C16]/88 backdrop-blur-2xl border border-blue-400/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_20px_50px_-12px_rgba(0,0,0,0.9),0_0_36px_-10px_rgba(59,130,246,0.35)]'
            : 'bg-[#080C16]/72 backdrop-blur-xl border border-white/[0.11] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_14px_36px_-12px_rgba(0,0,0,0.75)]'
        }`}
      >
        {/* Top & Bottom Specular Rim Highlights */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-blue-300/55 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-20 right-20 h-[1px] bg-gradient-to-r from-transparent via-violet-400/35 to-transparent"
        />

        {/* Cursor-Reactive Iridescent Glass Spotlight */}
        <motion.span
          aria-hidden="true"
          style={{ background: barSpotlight }}
          animate={{ opacity: barHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Zone 1: Custom Animated Prism Logo + "My Portfolio" */}
        <a
          href="#home"
          className="relative z-10 group inline-flex items-center gap-3 font-display text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
        >
          <span
            aria-hidden="true"
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600/30 via-indigo-500/20 to-violet-600/30 border border-blue-400/40 group-hover:border-blue-300/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_6px_18px_-4px_rgba(37,99,235,0.55)] group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_8px_24px_-3px_rgba(124,58,237,0.7)] group-hover:scale-105 group-hover:-rotate-3 transition-all duration-200"
          >
            <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5">
              <defs>
                <linearGradient id="navLogoGrad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#60A5FA" />
                  <stop offset="0.5" stopColor="#818CF8" />
                  <stop offset="1" stopColor="#C084FC" />
                </linearGradient>
              </defs>
              <path
                d="M14 2.5L24 8.25V19.75L14 25.5L4 19.75V8.25L14 2.5Z"
                stroke="url(#navLogoGrad)"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M10.5 10.75L7.25 14L10.5 17.25M17.5 10.75L20.75 14L17.5 17.25M15.25 9.5L12.75 18.5"
                stroke="#F8FAFC"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="transition-colors duration-150 group-hover:text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400">
              Portfolio
            </span>
          </span>
        </a>

        {/* Zone 2: Liquid-Glide Navigation Track with Luminous Active Beam */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 hidden md:flex items-center gap-1 lg:gap-1.5 text-sm font-medium p-1 rounded-xl bg-white/[0.025] border border-white/[0.06]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            const isHovered = hoveredItem === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredItem(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {/* Sliding Hover Glass Highlight */}
                {isHovered && (
                  <motion.span
                    layoutId="navbar-hover-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="pointer-events-none absolute inset-0 rounded-lg bg-white/[0.07]"
                  />
                )}

                {/* Active Section Luminous Pill & Bottom Beam */}
                {isActive && (
                  <>
                    <motion.span
                      layoutId="navbar-active-surface"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/18 to-violet-500/18 border border-blue-400/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                    />
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="pointer-events-none absolute left-2.5 right-2.5 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 shadow-[0_0_10px_rgba(96,165,250,0.9)]"
                    />
                  </>
                )}

                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Mobile Toggle */}
        <div className="relative z-10 flex items-center gap-2.5 shrink-0">

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-blue-400/25 bg-[#090D18]/95 backdrop-blur-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] px-4 py-4 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500/20 to-violet-500/15 border border-blue-400/25 text-white'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-3 mt-3 border-t border-white/[0.08]">
              <a
                href={resumePdfPath}
                download={resumeDownloadFilename}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-all duration-150"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
