import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8a5 5 0 1 1 10 0A5 5 0 0 1 3 8z" stroke="white" strokeWidth="1.5"/>
              <path d="M8 5v3l2 2" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-display font-bold text-slate-900 text-lg">Aria</span>
          <span className="text-xs font-semibold bg-brand-50 text-brand-600 px-2 py-0.5 rounded-full border border-brand-100">AI</span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600 font-medium">
          <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
          <a href="#demo" className="hover:text-slate-900 transition-colors">Demo</a>
        </div>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#demo"
            className="text-sm text-brand-600 font-semibold hover:text-brand-700 transition-colors"
          >
            Try demo
          </a>

          <a href="#demo"
            className="bg-brand-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand-600 transition-colors"
          >
            Get started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-1">
          <div className="w-5 h-0.5 bg-slate-700 mb-1"></div>
          <div className="w-5 h-0.5 bg-slate-700 mb-1"></div>
          <div className="w-5 h-0.5 bg-slate-700"></div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-4 text-sm font-medium text-slate-700">
          <a href="#features" onClick={() => setOpen(false)}>Features</a>
          <a href="#demo" onClick={() => setOpen(false)}>Demo</a>
          <a href="#demo" className="bg-brand-500 text-white text-center py-2 rounded-lg font-semibold">Try demo</a>
        </div>
      )}
    </nav>
  );
}