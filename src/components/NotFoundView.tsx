import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface NotFoundViewProps {
  onNavigateHome: () => void;
}

export function NotFoundView({ onNavigateHome }: NotFoundViewProps) {
  return (
    <main className="min-h-screen bg-[#06080D] bg-subtle-dots flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-2xl surface-card">
        <p className="font-mono text-sm font-medium text-blue-400 tabular-nums">404</p>
        <h1 className="text-3xl font-bold text-slate-50">Page Not Found</h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          The route you requested does not exist on Barnan Mandal&apos;s portfolio. Return to the
          main page to explore projects, skills, and resume details.
        </p>
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-xl transition-all"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
