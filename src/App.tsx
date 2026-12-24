import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import {
  DEFAULT_PORTFOLIO_DATA,
  STORAGE_KEY,
  type CertificationItem,
  type PortfolioData,
  type ProjectItem,
  type SkillItem,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { CertificationsAndEducation } from './components/CertificationsAndEducation';
import { ContactSection } from './components/ContactSection';
import {
  PortfolioCustomizerModal,
  type PortfolioBackupPayload,
} from './components/PortfolioCustomizerModal';
import { ResumePreviewModal } from './components/ResumePreviewModal';
import { PortfolioAssistantDrawer } from './components/PortfolioAssistantDrawer';
import { Footer } from './components/Footer';
import { NotFoundView } from './components/NotFoundView';
import { PointerEffect } from './components/PointerEffect';

function loadInitialPortfolioData(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO_DATA.skills,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO_DATA.projects,
      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : DEFAULT_PORTFOLIO_DATA.certifications,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [data, setData] = useState<PortfolioData>(loadInitialPortfolioData);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [customizerState, setCustomizerState] = useState<{
    open: boolean;
    tab: 'skills' | 'certifications';
  }>({ open: false, tab: 'skills' });

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          skills: data.skills,
          projects: data.projects,
          certifications: data.certifications,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [data.skills, data.projects, data.certifications]);

  const isRootRoute = pathname === '/' || pathname === '' || pathname === '/index.html';

  if (!isRootRoute) {
    return (
      <NotFoundView
        onNavigateHome={() => {
          window.history.pushState({}, '', '/');
          setPathname('/');
        }}
      />
    );
  }

  const handleUpdateProjectLinks = (
    projectId: string,
    updates: { liveUrl: string | null; repoUrl: string | null; technologies: string[] }
  ) => {
    setData((prev) => {
      const nextProjects = prev.projects.map((proj) =>
        proj.id === projectId ? { ...proj, ...updates } : proj
      );
      const updated = nextProjects.find((p) => p.id === projectId) || null;
      setSelectedProject(updated);
      return { ...prev, projects: nextProjects };
    });
  };

  const handleAddSkill = (newSkill: Omit<SkillItem, 'id'>) => {
    const id = `${newSkill.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, { ...newSkill, id }],
    }));
  };

  const handleRemoveSkill = (id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const handleUpdateCertification = (id: string, updates: Partial<CertificationItem>) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }));
  };

  const handleImportBackup = (
    backup: Pick<PortfolioBackupPayload, 'skills' | 'projects' | 'certifications'>
  ) => {
    setData((prev) => {
      const mergedProjects = prev.projects.map((existing) => {
        const incoming = backup.projects.find((p) => p.id === existing.id);
        if (!incoming) return existing;
        return {
          ...existing,
          liveUrl: incoming.liveUrl,
          repoUrl: incoming.repoUrl,
          technologies:
            incoming.technologies.length > 0 ? incoming.technologies : existing.technologies,
        };
      });
      return {
        ...prev,
        skills: backup.skills,
        projects: mergedProjects,
        certifications: backup.certifications,
      };
    });
  };

  const handleResetDefaults = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setData(DEFAULT_PORTFOLIO_DATA);
  };

  const openResumePreview = () => setResumePreviewOpen(true);

  return (
    <div className="min-h-screen bg-[#06080D] text-slate-50 bg-subtle-dots flex flex-col">
      {/* Skip to Content Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        name={data.profile.name}
        resumePdfPath={data.profile.resumePdfPath}
        resumeDownloadFilename={data.profile.resumeDownloadFilename}
      />

      <main id="main-content" className="flex-1">
        <Hero
          profile={data.profile}
          education={data.education}
          onPreviewResume={openResumePreview}
        />

        <AboutSection
          profile={data.profile}
          education={data.education}
          journey={data.journey}
        />

        <SkillsSection
          skills={data.skills}
          onOpenCustomizer={(section) => setCustomizerState({ open: true, tab: section })}
        />

        <ProjectsSection
          projects={data.projects}
          githubProfileUrl={data.profile.github}
          onSelectProject={(proj) => setSelectedProject(proj)}
        />

        <CertificationsAndEducation
          certifications={data.certifications}
          education={data.education}
          resumePdfPath={data.profile.resumePdfPath}
          resumeDownloadFilename={data.profile.resumeDownloadFilename}
          onPreviewResume={openResumePreview}
          onOpenCustomizer={(section) => setCustomizerState({ open: true, tab: section })}
        />

        <ContactSection
          profile={data.profile}
          onPreviewResume={openResumePreview}
        />
      </main>

      <Footer
        profile={data.profile}
        onOpenCustomizer={() => setCustomizerState({ open: true, tab: 'skills' })}
      />

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            aria-label="Scroll back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
              })
            }
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-[76px] right-5 z-40 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0D1322]/90 hover:bg-blue-600/90 border border-white/[0.14] hover:border-blue-400/60 text-slate-200 hover:text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <PortfolioAssistantDrawer
        data={data}
        onPreviewResume={openResumePreview}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />

      <ProjectModal
        project={selectedProject}
        githubProfileUrl={data.profile.github}
        onClose={() => setSelectedProject(null)}
        onUpdateProjectLinks={handleUpdateProjectLinks}
      />

      <ResumePreviewModal
        open={resumePreviewOpen}
        resumePdfPath={data.profile.resumePdfPath}
        resumeDownloadFilename={data.profile.resumeDownloadFilename}
        ownerName={data.profile.name}
        onClose={() => setResumePreviewOpen(false)}
      />

      <PortfolioCustomizerModal
        open={customizerState.open}
        initialTab={customizerState.tab}
        skills={data.skills}
        projects={data.projects}
        certifications={data.certifications}
        onClose={() => setCustomizerState((prev) => ({ ...prev, open: false }))}
        onAddSkill={handleAddSkill}
        onRemoveSkill={handleRemoveSkill}
        onUpdateCertification={handleUpdateCertification}
        onImportBackup={handleImportBackup}
        onResetDefaults={handleResetDefaults}
      />

      <PointerEffect />
    </div>
  );
}
