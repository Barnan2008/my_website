import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';

interface ResumePreviewModalProps {
  open: boolean;
  resumePdfPath: string;
  resumeDownloadFilename: string;
  ownerName: string;
  onClose: () => void;
}

export function ResumePreviewModal({
  open,
  resumePdfPath,
  resumeDownloadFilename,
  ownerName,
  onClose,
}: ResumePreviewModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/82 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl h-[88vh] max-h-[920px] rounded-2xl border border-white/[0.12] bg-[#0A0E17] shadow-[0_28px_80px_-16px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Specular Hairline */}
            <div
              aria-hidden="true"
              className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-400/55 to-transparent shrink-0"
            />

            {/* Header Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.08] bg-[#0D121F] shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/25 text-blue-300 shrink-0">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="resume-preview-title"
                    className="text-sm sm:text-base font-semibold text-slate-50 truncate"
                  >
                    {ownerName} — Resume
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-mono truncate">
                    {resumeDownloadFilename}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={resumePdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/[0.2] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>

                <a
                  href={resumePdfPath}
                  download={resumeDownloadFilename}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-lg shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent hover:border-white/[0.1] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Canvas */}
            <div className="relative flex-1 bg-[#070A12] overflow-hidden">
              <iframe
                title={`${ownerName} Resume PDF preview`}
                src={`${resumePdfPath}#view=FitH&toolbar=1`}
                className="w-full h-full border-0 bg-[#111827]"
              />
            </div>

            {/* Helpful Footer Bar for Mobile / Non-Embedded PDF Browsers */}
            <div className="px-4 sm:px-6 py-2.5 border-t border-white/[0.06] bg-[#0B0F1A] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 shrink-0">
              <span>Press Esc to close · Scroll inside the document to read all pages.</span>
              <a
                href={resumePdfPath}
                download={resumeDownloadFilename}
                className="font-medium text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap"
              >
                If the preview looks blank, download the PDF directly
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
