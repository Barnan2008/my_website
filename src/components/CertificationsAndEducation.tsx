import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Download, Eye, GraduationCap } from 'lucide-react';
import type { CertificationItem, PortfolioData } from '../data/portfolioData';

interface CertificationsAndEducationProps {
  certifications: CertificationItem[];
  education: PortfolioData['education'];
  resumePdfPath: string;
  resumeDownloadFilename: string;
  onPreviewResume?: () => void;
  onOpenCustomizer?: (section: 'certifications') => void;
}

export function CertificationsAndEducation({
  certifications,
  education,
  resumePdfPath,
  resumeDownloadFilename,
  onPreviewResume,
}: CertificationsAndEducationProps) {
  return (
    <>
      {/* Certifications & Learning Section */}
      <section
        id="certifications"
        aria-labelledby="certifications-heading"
        className="py-16 sm:py-24 border-b border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-7 sm:pb-8">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-sm sm:text-base font-semibold tracking-wide text-blue-400">
                04. Certifications &amp; Coursework
              </p>
              <h2
                id="certifications-heading"
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-50 leading-[1.12]"
              >
                Continuous technical learning.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Courses and self-directed tracks listed in my resume, exploring cloud fundamentals,
                Python programming, and modern web development.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {certifications.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32, delay: index * 0.05, ease: 'easeOut' }}
                className="rounded-2xl surface-card surface-card-interactive p-6 sm:p-7 flex flex-col justify-between space-y-4 hover:-translate-y-0.5"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-violet-300">{cert.issuer}</span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {cert.completionDate ? cert.completionDate : `0${index + 1}`}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-50">{cert.title}</h3>

                  <p className="text-xs sm:text-[13px] text-slate-400">{cert.entryType}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                  {cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500 leading-relaxed">
                      {cert.verificationNote}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Education Section */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="py-16 sm:py-24 border-b border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="space-y-1.5 max-w-xl pb-6 sm:pb-7">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-blue-400">
              05. Education
            </p>
            <h2
              id="education-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-50 leading-[1.12]"
            >
              Academic foundation.
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="rounded-2xl surface-card p-6 sm:p-9"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
              <div className="lg:col-span-7 space-y-3.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Undergraduate Engineering Degree</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-slate-50 leading-tight">
                  {education.institution}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-lg text-slate-200">
                  <span className="font-semibold">{education.degree}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="text-blue-300 font-medium">{education.branch}</span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400 font-mono tabular-nums pt-0.5">
                  <span>Cohort: {education.duration}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>Expected Graduation: {education.expectedGraduation}</span>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-10 lg:border-l lg:border-white/[0.08] space-y-4">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                    Confirmed Relevant Coursework
                  </h4>
                  <ul className="mt-2.5 divide-y divide-white/[0.06] text-sm text-slate-200">
                    {education.coursework.map((course, idx) => (
                      <li
                        key={course}
                        className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                      >
                        <span className="font-medium">{course}</span>
                        <span className="font-mono text-xs text-blue-400/80 tabular-nums">
                          0{idx + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  {onPreviewResume && (
                    <button
                      type="button"
                      onClick={onPreviewResume}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Preview Resume</span>
                    </button>
                  )}
                  <a
                    href={resumePdfPath}
                    download={resumeDownloadFilename}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                  >
                    <Download className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
