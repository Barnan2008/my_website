import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Link2, Plus, X } from 'lucide-react';
import { GitHubMark } from './BrandIcons';
import { ProjectVisual } from './ProjectVisual';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  githubProfileUrl: string;
  onClose: () => void;
  onUpdateProjectLinks: (
    projectId: string,
    updates: { liveUrl: string | null; repoUrl: string | null; technologies: string[] }
  ) => void;
}

export function ProjectModal({
  project,
  githubProfileUrl,
  onClose,
  onUpdateProjectLinks,
}: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [simulatedBid, setSimulatedBid] = useState(24800);
  const [bidCount, setBidCount] = useState(14);
  const [propertyCategory, setPropertyCategory] = useState<'all' | 'apartment' | 'villa'>('all');

  const [editingLinks, setEditingLinks] = useState(false);
  const [draftLiveUrl, setDraftLiveUrl] = useState('');
  const [draftRepoUrl, setDraftRepoUrl] = useState('');
  const [draftTech, setDraftTech] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!project) return;
    setEditingLinks(false);
    setDraftLiveUrl(project.liveUrl && project.liveUrl !== '#home' ? project.liveUrl : '');
    setDraftRepoUrl(project.repoUrl ?? '');
    setDraftTech(project.technologies.join(', '));
    setSavedNotice(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    const cleanedTech = draftTech
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onUpdateProjectLinks(project.id, {
      liveUrl: draftLiveUrl.trim() || (project.id === 'personal-portfolio' ? '#home' : null),
      repoUrl: draftRepoUrl.trim() || null,
      technologies: cleanedTech.length > 0 ? cleanedTech : project.technologies,
    });
    setEditingLinks(false);
    setSavedNotice(true);
  };

  const sampleProperties = [
    { name: 'Skyline Residency', category: 'apartment', city: 'Bengaluru', price: '₹72L' },
    { name: 'Greenwood Courtyard', category: 'villa', city: 'Chennai', price: '₹1.15Cr' },
    { name: 'Vellore Tech Suites', category: 'apartment', city: 'Vellore', price: '₹48L' },
  ].filter((p) => propertyCategory === 'all' || p.category === propertyCategory);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-2xl border border-white/[0.12] bg-[#0B0F19] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Top Close Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08] bg-[#0E121B]">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-blue-400 font-medium">{project.statusLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.subtitle}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          <div className="rounded-xl overflow-hidden border border-white/[0.08]">
            <ProjectVisual type={project.visualType} title={project.title} />
          </div>

          <div className="space-y-2">
            <h3 id="project-modal-title" className="text-2xl font-bold text-slate-50">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Resume-Confirmed Key Highlights */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold text-slate-400">Key Scope &amp; Design Focus</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {project.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="text-blue-400 font-mono select-none" aria-hidden="true">
                    —
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Concept Sandbox for Concept Projects */}
          {project.visualType === 'bidding' && (
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-200">
                  Interactive Concept Sandbox: Live Bid State
                </p>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {bidCount} total bids
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400">Simulated Current Bid</p>
                  <p className="text-xl font-bold font-mono text-blue-300 tabular-nums">
                    ₹{simulatedBid.toLocaleString('en-IN')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSimulatedBid((b) => b + 500);
                    setBidCount((c) => c + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Place Test Bid (+₹500)</span>
                </button>
              </div>
            </div>
          )}

          {project.visualType === 'realestate' && (
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-200">
                  Interactive Concept Sandbox: Property Filtering
                </p>
                <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#07090E] border border-white/[0.07]">
                  {(['all', 'apartment', 'villa'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPropertyCategory(cat)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-md capitalize transition-colors ${
                        propertyCategory === cat
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {sampleProperties.map((prop) => (
                  <div
                    key={prop.name}
                    className="p-2.5 rounded-lg bg-[#07090E]/70 border border-white/[0.06] text-xs"
                  >
                    <p className="font-medium text-slate-200">{prop.name}</p>
                    <p className="text-slate-400 mt-0.5 flex justify-between font-mono text-[11px] tabular-nums">
                      <span>{prop.city}</span>
                      <span className="text-blue-400">{prop.price}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies & Verification Status */}
          <div className="pt-2 border-t border-white/[0.07] space-y-2">
            <h4 className="text-xs font-semibold text-slate-400">Technologies</h4>
            <p className="font-mono text-xs text-slate-200">
              {project.technologies.join(' · ')}
            </p>
            {project.techNote && (
              <p className="text-xs text-slate-500">{project.techNote}</p>
            )}
          </div>

          {/* Repository & Live URL Section */}
          <div className="pt-4 border-t border-white/[0.07] space-y-3">
            {project.repoPlaceholderNote && !project.repoUrl && (
              <p className="text-xs text-slate-400 bg-white/[0.03] border border-white/[0.07] rounded-xl p-3 leading-relaxed">
                {project.repoPlaceholderNote}
              </p>
            )}

            {savedNotice && (
              <p className="text-xs text-emerald-300 flex items-center gap-1.5">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Project links and stack saved in browser storage.</span>
              </p>
            )}

            {!editingLinks ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && project.liveUrl !== '#home' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl || githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-100 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-lg transition-colors"
                  >
                    <GitHubMark className="w-4 h-4" />
                    <span>
                      {project.repoUrl ? 'Open GitHub Repository' : 'Visit @Barnan2008 on GitHub'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setEditingLinks(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors"
                >
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Customize Links / Stack</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSaveLinks} className="space-y-3 bg-white/[0.02] p-4 rounded-xl border border-white/[0.08]">
                <p className="text-xs font-semibold text-slate-200">
                  Update Project URLs &amp; Verified Technologies
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Live Demo URL (optional)
                    </label>
                    <input
                      type="url"
                      value={draftLiveUrl}
                      onChange={(e) => setDraftLiveUrl(e.target.value)}
                      placeholder="https://your-demo.app"
                      className="w-full px-3 py-2 text-xs rounded-lg bg-[#07090E] border border-white/[0.12] text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      GitHub Repository URL (optional)
                    </label>
                    <input
                      type="url"
                      value={draftRepoUrl}
                      onChange={(e) => setDraftRepoUrl(e.target.value)}
                      placeholder="https://github.com/Barnan2008/repo"
                      className="w-full px-3 py-2 text-xs rounded-lg bg-[#07090E] border border-white/[0.12] text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    Technologies (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={draftTech}
                    onChange={(e) => setDraftTech(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#07090E] border border-white/[0.12] text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setEditingLinks(false)}
                    className="px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg"
                  >
                    Save Updates
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
