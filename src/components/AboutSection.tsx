import React from 'react';
import { motion } from 'motion/react';
import type { PortfolioData } from '../data/portfolioData';

interface AboutSectionProps {
  profile: PortfolioData['profile'];
  education: PortfolioData['education'];
  journey: PortfolioData['journey'];
}

export function AboutSection({ profile, education, journey }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Narrative & Academic Perspective */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-4 sm:space-y-5"
          >
            <div className="space-y-1.5">
              <p className="text-sm sm:text-base font-semibold tracking-wide text-blue-400">
                01. About Me
              </p>
              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-50 leading-[1.12]"
              >
                Driven by curiosity, grounded in fundamentals.
              </h2>
            </div>

            <div className="space-y-3.5 text-base leading-[1.72]">
              <p className="text-slate-200 font-normal text-base sm:text-[1.0625rem]">
                {profile.summary}
              </p>
              <p className="text-slate-300/90">
                Currently pursuing my{' '}
                <strong className="font-semibold text-slate-100">
                  {education.degree} in {education.branch}
                </strong>{' '}
                at{' '}
                <strong className="font-semibold text-slate-100">
                  {education.institution}
                </strong>
                , I focus on strengthening core computer science and mathematical principles while
                translating classroom concepts into clean, responsive web software.
              </p>
              <p className="text-slate-300/90">
                Whether exploring real-time communication protocols, structuring multi-filter
                application workflows, or refining user interfaces, I approach every project with a
                commitment to continuous learning, logical clarity, and practical problem-solving.
              </p>
            </div>

            {/* Unboxed Metadata: Areas of Interest, Soft Skills & Languages */}
            <div className="pt-5 border-t border-white/[0.08] space-y-4">
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                  Areas of Interest
                </h3>
                <p className="mt-1 text-sm sm:text-[15px] text-slate-100 font-medium leading-relaxed">
                  {profile.areasOfInterest.join('  ·  ')}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                  Interpersonal Strengths
                </h3>
                <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                  {profile.softSkills.join('  ·  ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-slate-400">
                <span>
                  <strong className="font-semibold text-slate-200">Languages:</strong>{' '}
                  {profile.languages.join(' · ')}
                </span>
                <span>
                  <strong className="font-semibold text-slate-200">Base:</strong> {profile.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: "My Journey" Academic & Technical Development Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, delay: 0.05, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl surface-card p-6 sm:p-9">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/[0.07]">
                <div>
                  <h3 className="text-xl font-bold text-slate-50">My Journey</h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    Academic progression &amp; technical focus
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-blue-400 tabular-nums whitespace-nowrap">
                  VIT &apos;30
                </span>
              </div>

              <ol className="relative mt-5 space-y-5 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[1px] before:bg-gradient-to-b before:from-blue-500/50 before:via-violet-500/30 before:to-transparent">
                {journey.map((item) => (
                  <li key={item.id} className="relative pl-7 group">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full bg-[#0A0E17] border-2 border-blue-400/70 group-hover:border-violet-300 transition-colors duration-150"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-slate-100 group-hover:text-white transition-colors">
                        {item.title}
                      </h4>
                      <span className="font-mono text-xs text-blue-400 tabular-nums whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-violet-300/90 mt-0.5">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
