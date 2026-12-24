import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
  AlertCircle,
} from 'lucide-react';
import type { CertificationItem, ProjectItem, SkillItem } from '../data/portfolioData';

export interface PortfolioBackupPayload {
  version: number;
  exportedAt: string;
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
}

interface PortfolioCustomizerModalProps {
  open: boolean;
  initialTab: 'skills' | 'certifications';
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  onClose: () => void;
  onAddSkill: (skill: Omit<SkillItem, 'id'>) => void;
  onRemoveSkill: (id: string) => void;
  onUpdateCertification: (id: string, updates: Partial<CertificationItem>) => void;
  onImportBackup: (data: Pick<PortfolioBackupPayload, 'skills' | 'projects' | 'certifications'>) => void;
  onResetDefaults: () => void;
}

const VALID_SKILL_CATEGORIES = new Set<SkillItem['category']>([
  'languages',
  'web',
  'tools',
  'competencies',
]);

function isSafeUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('#') || url.startsWith('/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function validateBackupPayload(
  raw: unknown
): { ok: true; data: Pick<PortfolioBackupPayload, 'skills' | 'projects' | 'certifications'> } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Backup file must contain a JSON object.' };
  }

  const record = raw as Record<string, unknown>;
  const source =
    record.data && typeof record.data === 'object'
      ? (record.data as Record<string, unknown>)
      : record;

  if (!Array.isArray(source.skills) || !Array.isArray(source.certifications)) {
    return {
      ok: false,
      error: 'Missing valid "skills" or "certifications" arrays in backup file.',
    };
  }

  const skills: SkillItem[] = [];
  for (const item of source.skills) {
    if (!item || typeof item !== 'object') {
      return { ok: false, error: 'One or more skill entries are invalid.' };
    }
    const s = item as Record<string, unknown>;
    if (
      typeof s.id !== 'string' ||
      typeof s.name !== 'string' ||
      !s.name.trim() ||
      !VALID_SKILL_CATEGORIES.has(s.category as SkillItem['category'])
    ) {
      return { ok: false, error: 'Each skill must include a valid id, name, and category.' };
    }
    skills.push({
      id: s.id,
      name: s.name.trim(),
      category: s.category as SkillItem['category'],
      verifiedInResume: Boolean(s.verifiedInResume),
      summary: typeof s.summary === 'string' ? s.summary : '',
    });
  }

  const certifications: CertificationItem[] = [];
  for (const item of source.certifications) {
    if (!item || typeof item !== 'object') {
      return { ok: false, error: 'One or more certification entries are invalid.' };
    }
    const c = item as Record<string, unknown>;
    if (typeof c.id !== 'string' || typeof c.title !== 'string' || typeof c.issuer !== 'string') {
      return {
        ok: false,
        error: 'Each certification must include a valid id, title, and issuer.',
      };
    }
    const certificateUrl = typeof c.certificateUrl === 'string' ? c.certificateUrl.trim() : '';
    if (!isSafeUrl(certificateUrl)) {
      return { ok: false, error: `Invalid URL found in certification "${c.title}".` };
    }
    certifications.push({
      id: c.id,
      title: c.title,
      issuer: c.issuer,
      entryType: typeof c.entryType === 'string' ? c.entryType : 'Learning Credential',
      completionDate: typeof c.completionDate === 'string' ? c.completionDate : '',
      certificateUrl,
      verificationNote: typeof c.verificationNote === 'string' ? c.verificationNote : '',
    });
  }

  const projects: ProjectItem[] = [];
  if (Array.isArray(source.projects)) {
    for (const item of source.projects) {
      if (!item || typeof item !== 'object') {
        return { ok: false, error: 'One or more project entries are invalid.' };
      }
      const p = item as Record<string, unknown>;
      if (typeof p.id !== 'string' || typeof p.title !== 'string') {
        return { ok: false, error: 'Each project must include a valid id and title.' };
      }
      const liveUrl = typeof p.liveUrl === 'string' ? p.liveUrl.trim() : null;
      const repoUrl = typeof p.repoUrl === 'string' ? p.repoUrl.trim() : null;
      if ((liveUrl && !isSafeUrl(liveUrl)) || (repoUrl && !isSafeUrl(repoUrl))) {
        return { ok: false, error: `Invalid URL found in project "${p.title}".` };
      }
      projects.push({
        ...(p as unknown as ProjectItem),
        liveUrl: liveUrl || null,
        repoUrl: repoUrl || null,
        technologies: Array.isArray(p.technologies)
          ? p.technologies.filter((t): t is string => typeof t === 'string')
          : [],
      });
    }
  }

  return { ok: true, data: { skills, projects, certifications } };
}

export function PortfolioCustomizerModal({
  open,
  initialTab,
  skills,
  projects,
  certifications,
  onClose,
  onAddSkill,
  onRemoveSkill,
  onUpdateCertification,
  onImportBackup,
  onResetDefaults,
}: PortfolioCustomizerModalProps) {
  const [tab, setTab] = useState<'skills' | 'certifications'>(initialTab);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillItem['category']>('languages');
  const [newSkillSummary, setNewSkillSummary] = useState('');
  const [backupStatus, setBackupStatus] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (!open) {
      setBackupStatus(null);
      return;
    }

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
  }, [open, onClose]);

  if (!open) return null;

  const handleAddSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    onAddSkill({
      name: newSkillName.trim(),
      category: newSkillCategory,
      verifiedInResume: false,
      summary:
        newSkillSummary.trim() ||
        'Added via Portfolio Customizer — verify against latest coursework or projects.',
    });
    setNewSkillName('');
    setNewSkillSummary('');
    setBackupStatus({ kind: 'success', message: `Added "${newSkillName.trim()}" locally.` });
  };

  const handleExportJson = () => {
    try {
      const payload: PortfolioBackupPayload = {
        version: 1,
        exportedAt: new Date().toISOString(),
        skills,
        projects,
        certifications,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const dateStamp = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.download = `barnan-portfolio-backup-${dateStamp}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setBackupStatus({
        kind: 'success',
        message: `Exported ${skills.length} skills, ${projects.length} projects, and ${certifications.length} certifications.`,
      });
    } catch {
      setBackupStatus({
        kind: 'error',
        message: 'Could not generate backup file. Please try again.',
      });
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      const result = validateBackupPayload(parsed);

      if (!result.ok) {
        setBackupStatus({ kind: 'error', message: result.error });
        return;
      }

      onImportBackup({
        skills: result.data.skills,
        projects: result.data.projects.length > 0 ? result.data.projects : projects,
        certifications: result.data.certifications,
      });

      setBackupStatus({
        kind: 'success',
        message: `Restored ${result.data.skills.length} skills, ${
          result.data.projects.length > 0 ? result.data.projects.length : projects.length
        } projects, and ${result.data.certifications.length} certifications.`,
      });
    } catch {
      setBackupStatus({
        kind: 'error',
        message: 'Selected file is not valid JSON. Please choose a portfolio backup file.',
      });
    }
  };

  const handleReset = () => {
    onResetDefaults();
    setBackupStatus({
      kind: 'success',
      message: 'Restored default portfolio entries from resume.',
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl border border-white/[0.12] bg-[#0B0F19] shadow-2xl overflow-hidden my-auto max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08] bg-[#0E121B]">
          <div>
            <h3 id="customizer-title" className="text-base font-bold text-slate-50">
              Update &amp; Verify Portfolio Entries
            </h3>
            <p className="text-xs text-slate-400">
              Changes save locally in your browser. Export a JSON backup anytime to move or restore edits.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#07090E] border border-white/[0.07]">
            <button
              type="button"
              onClick={() => setTab('skills')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                tab === 'skills' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Technical Skills
            </button>
            <button
              type="button"
              onClick={() => setTab('certifications')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                tab === 'certifications'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Certifications &amp; Links
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-300 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset to Defaults</span>
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {tab === 'skills' ? (
            <>
              <form
                onSubmit={handleAddSkillSubmit}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-3"
              >
                <p className="text-xs font-semibold text-slate-200">Add a New Skill</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="e.g., TypeScript or SQL"
                    className="px-3 py-2 text-xs rounded-lg bg-[#07090E] border border-white/[0.12] text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                  <select
                    value={newSkillCategory}
                    onChange={(e) =>
                      setNewSkillCategory(e.target.value as SkillItem['category'])
                    }
                    className="px-3 py-2 text-xs rounded-lg bg-[#07090E] border border-white/[0.12] text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="languages">Programming Languages</option>
                    <option value="web">Web Development</option>
                    <option value="tools">Tools</option>
                    <option value="competencies">Core Competencies</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSkillSummary}
                    onChange={(e) => setNewSkillSummary(e.target.value)}
                    placeholder="Short description of how you use it..."
                    className="flex-1 px-3 py-2 text-xs rounded-lg bg-[#07090E] border border-white/[0.12] text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </form>

              <ul className="divide-y divide-white/[0.06]">
                {skills.map((skill) => (
                  <li key={skill.id} className="py-2.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-100">{skill.name}</p>
                      <p className="text-xs text-slate-500">
                        {skill.verifiedInResume ? 'Confirmed in uploaded resume' : 'Custom entry'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveSkill(skill.id)}
                      aria-label={`Remove ${skill.name}`}
                      className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-100">
                      {cert.title} — <span className="text-violet-300">{cert.issuer}</span>
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">
                        Verified Completion Date (optional)
                      </label>
                      <input
                        type="text"
                        value={cert.completionDate}
                        onChange={(e) =>
                          onUpdateCertification(cert.id, { completionDate: e.target.value })
                        }
                        placeholder="e.g., Aug 2026"
                        className="w-full px-3 py-2 text-xs rounded-lg bg-[#07090E] border border-white/[0.12] text-slate-100 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">
                        Certificate Verification URL (optional)
                      </label>
                      <input
                        type="url"
                        value={cert.certificateUrl}
                        onChange={(e) =>
                          onUpdateCertification(cert.id, { certificateUrl: e.target.value })
                        }
                        placeholder="https://..."
                        className="w-full px-3 py-2 text-xs rounded-lg bg-[#07090E] border border-white/[0.12] text-slate-100 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* JSON Backup Export / Import Footer */}
        <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0D111C] space-y-2.5 shrink-0">
          {backupStatus && (
            <div
              role="status"
              className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg border ${
                backupStatus.kind === 'success'
                  ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-200'
                  : 'bg-rose-500/10 border-rose-400/25 text-rose-200'
              }`}
            >
              {backupStatus.kind === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" aria-hidden="true" />
              )}
              <span>{backupStatus.message}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-slate-400">
              Backup includes skills, project links, and certification details.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="sr-only"
                aria-label="Import JSON backup file"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/[0.2] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Import JSON</span>
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export JSON</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
