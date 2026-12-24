import React from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
  title: string;
  featured?: boolean;
}

export function ProjectVisual({ type, title, featured = false }: ProjectVisualProps) {
  const heightClasses = featured
    ? 'h-64 sm:h-72 lg:h-full min-h-[260px]'
    : 'h-56 sm:h-64';

  if (type === 'bidding') {
    return (
      <div
        role="img"
        aria-label={`${title} concept preview showing live bid stream and WebSocket channel architecture`}
        className={`relative w-full ${heightClasses} bg-gradient-to-br from-[#090F1E] via-[#0D152C] to-[#15102E] overflow-hidden p-6 flex flex-col justify-between`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-blue-500/20 blur-3xl transition-transform duration-500 group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-violet-500/15 blur-3xl"
        />

        {/* Top Channel Header */}
        <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400 pb-3 border-b border-white/[0.06]">
          <span>ws://auction-engine/lot-042</span>
          <span className="text-blue-300 tabular-nums">Event Stream</span>
        </div>

        {/* Center Interactive-Style Wireframe */}
        <div className="relative grid grid-cols-12 gap-3.5 items-center my-auto py-4 transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <div className="col-span-7 space-y-2.5 rounded-xl bg-[#060912]/90 border border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] p-4">
            <p className="text-[10px] font-mono text-slate-400">Current Highest Bid</p>
            <p className="text-2xl sm:text-3xl font-bold font-mono text-slate-50 tabular-nums tracking-tight">
              ₹24,800
            </p>
            <div className="pt-1 space-y-1.5">
              <div className="flex justify-between text-[10px] font-mono text-slate-500 tabular-nums">
                <span>14 Bids Active</span>
                <span className="text-blue-400">+2.4%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500 rounded-full" />
              </div>
            </div>
          </div>

          <div className="col-span-5 space-y-2 font-mono text-[11px]">
            <div className="px-3 py-2 rounded-lg bg-blue-500/15 border border-blue-400/30 text-blue-100 flex justify-between tabular-nums shadow-sm">
              <span>#B94</span>
              <span className="text-blue-300 font-medium">+₹600</span>
            </div>
            <div className="px-3 py-2 rounded-lg bg-[#060912]/75 border border-white/[0.07] text-slate-300 flex justify-between tabular-nums">
              <span>#A12</span>
              <span>+₹400</span>
            </div>
            <div className="px-3 py-2 rounded-lg bg-[#060912]/50 border border-white/[0.05] text-slate-500 flex justify-between tabular-nums">
              <span>#C07</span>
              <span>+₹250</span>
            </div>
          </div>
        </div>

        {/* Bottom Spec Line */}
        <div className="relative flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-white/[0.06]">
          <span>Real-Time Bid Synchronization</span>
          <span className="font-mono text-slate-300">JS · WebSockets</span>
        </div>
      </div>
    );
  }

  if (type === 'realestate') {
    return (
      <div
        role="img"
        aria-label={`${title} concept preview showing multi-criteria property search and listing cards`}
        className={`relative w-full ${heightClasses} bg-gradient-to-br from-[#09111E] via-[#0E1729] to-[#14122B] overflow-hidden p-6 flex flex-col justify-between`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -bottom-10 w-48 h-48 rounded-full bg-violet-500/20 blur-3xl transition-transform duration-500 group-hover:scale-110"
        />

        {/* Simulated Filter Toolbar */}
        <div className="relative flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#060912]/85 border border-white/[0.09] text-[11px] text-slate-300 font-mono">
          <span className="truncate">Filter: Bengaluru · Residential</span>
          <span className="text-violet-300 shrink-0 tabular-nums">≤ ₹85L</span>
        </div>

        {/* Simulated Property Cards */}
        <div className="relative grid grid-cols-2 gap-3.5 my-auto py-3 transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <div className="rounded-xl bg-[#060912]/90 border border-white/[0.09] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-3.5 space-y-2.5">
            <div className="h-12 rounded-lg bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-transparent border border-white/[0.06]" />
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-slate-100 truncate">Skyline Residency</p>
              <div className="flex items-baseline justify-between text-[10px] font-mono tabular-nums">
                <span className="text-slate-400">3 BHK</span>
                <span className="text-blue-400">₹72L</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#060912]/90 border border-white/[0.09] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-3.5 space-y-2.5">
            <div className="h-12 rounded-lg bg-gradient-to-br from-violet-500/30 via-blue-500/20 to-transparent border border-white/[0.06]" />
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-slate-100 truncate">Parkview Villa</p>
              <div className="flex items-baseline justify-between text-[10px] font-mono tabular-nums">
                <span className="text-slate-400">4 BHK</span>
                <span className="text-violet-300">₹1.1Cr</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-white/[0.06]">
          <span>Multi-Criteria Property Discovery</span>
          <span className="font-mono text-slate-300">Search · Auth · DB</span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} preview illustrating responsive layout system and modular architecture`}
      className={`relative w-full ${heightClasses} bg-gradient-to-br from-[#080D1A] via-[#0D162C] to-[#161030] overflow-hidden p-6 flex flex-col justify-between`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 w-48 h-48 rounded-full bg-blue-500/20 blur-3xl transition-transform duration-500 group-hover:scale-110"
      />

      <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400 pb-3 border-b border-white/[0.06]">
        <span>barnan.portfolio</span>
        <span className="text-blue-300">Responsive · Accessible</span>
      </div>

      <div className="relative rounded-xl bg-[#060912]/90 border border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] p-4 my-auto space-y-3 transition-transform duration-300 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
          <span className="text-xs font-semibold text-slate-100">Barnan Mandal</span>
          <div className="flex gap-2.5 text-[10px] text-slate-400">
            <span>About</span>
            <span>Skills</span>
            <span className="text-blue-400">Projects</span>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-3 items-center">
          <div className="col-span-7 space-y-2">
            <div className="h-2.5 w-11/12 rounded bg-gradient-to-r from-blue-400/80 to-violet-400/80" />
            <div className="h-2 w-3/4 rounded bg-white/15" />
            <div className="h-2 w-1/2 rounded bg-white/10" />
          </div>
          <div className="col-span-5 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-violet-500/15 border border-blue-400/25" />
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-white/[0.06]">
        <span>Design System &amp; Resume Hub</span>
        <span className="font-mono text-slate-300">React · TS · CSS</span>
      </div>
    </div>
  );
}
