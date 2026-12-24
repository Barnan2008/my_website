import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SkillGlyph } from './BrandIcons';
import type { SkillItem } from '../data/portfolioData';

interface SkillsSectionProps {
  skills: SkillItem[];
  onOpenCustomizer?: (section: 'skills') => void;
}

type CategoryFilter = 'all' | SkillItem['category'];

const CATEGORY_META: Record<
  SkillItem['category'],
  { title: string; subtitle: string; index: string }
> = {
  languages: {
    title: 'Programming Languages',
    subtitle: 'Core languages for algorithms and structured logic',
    index: '01',
  },
  web: {
    title: 'Web Development',
    subtitle: 'Client-side markup, responsive styling, and interactivity',
    index: '02',
  },
  tools: {
    title: 'Tools & Environment',
    subtitle: 'Version control, collaboration, and code authoring',
    index: '03',
  },
  competencies: {
    title: 'Core Competencies',
    subtitle: 'Problem decomposition and team execution',
    index: '04',
  },
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const categoriesToRender = (
    ['languages', 'web', 'tools', 'competencies'] as SkillItem['category'][]
  ).filter((cat) => activeFilter === 'all' || activeFilter === cat);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-7 sm:pb-8">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-blue-400">
              02. Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-50 leading-[1.12]"
            >
              Foundational stack &amp; engineering competencies.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Verified directly from my academic curriculum and project work—focused on practical
              fluency rather than arbitrary rating bars.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Filter skills by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0A0E17] border border-white/[0.08]"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'languages', label: 'Languages' },
                  { id: 'web', label: 'Web' },
                  { id: 'tools', label: 'Tools' },
                  { id: 'competencies', label: 'Competencies' },
                ] as { id: CategoryFilter; label: string }[]
              ).map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-filter-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Categorized Cards Grid */}
        <div
          className={`grid grid-cols-1 ${
            categoriesToRender.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1'
          } gap-6 sm:gap-7`}
        >
          {categoriesToRender.map((categoryKey, idx) => {
            const meta = CATEGORY_META[categoryKey];
            const items = skills.filter((s) => s.category === categoryKey);

            return (
              <motion.div
                key={categoryKey}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32, delay: idx * 0.04, ease: 'easeOut' }}
                className="rounded-2xl surface-card surface-card-interactive p-6 sm:p-8 hover:-translate-y-0.5"
              >
                <div className="flex items-baseline justify-between gap-4 pb-3.5 border-b border-white/[0.07]">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-50">{meta.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{meta.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs text-blue-400/80 tabular-nums">
                    {meta.index}
                  </span>
                </div>

                <ul className="mt-3.5 divide-y divide-white/[0.05]">
                  {items.map((skill) => (
                    <li
                      key={skill.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4 group"
                    >
                      <div className="mt-0.5 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/10 border border-blue-400/20 group-hover:border-blue-400/45 text-blue-300 group-hover:text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] flex items-center justify-center shrink-0 transition-all duration-150">
                        <SkillGlyph id={skill.id} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm sm:text-[15px] font-semibold text-slate-100 group-hover:text-blue-200 transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500 whitespace-nowrap">
                            {skill.verifiedInResume ? 'Verified' : 'Custom'}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-400 mt-0.5 leading-relaxed">
                          {skill.summary}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
