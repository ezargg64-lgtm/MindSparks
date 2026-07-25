import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, History, PlusCircle } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-[#e5e5e5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-[#58cc02] border-b-4 border-[#46a302] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
            <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300 fill-current text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-2xl tracking-tight text-[#4b4b4b] flex items-center gap-1">
              Mind<span className="text-[#58cc02]">Sparks</span>
            </span>
            <span className="text-[11px] text-[#777777] font-bold uppercase tracking-widest -mt-1 hidden sm:inline">
              Interactive Quiz AI
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-3">
          <Link
            to="/history"
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold border-2 transition-all duration-200 ${
              location.pathname === '/history'
                ? 'bg-[#1cb0f6] text-white border-[#1899d6] border-b-4'
                : 'bg-white text-[#777777] border-[#e5e5e5] border-b-4 hover:bg-[#f7f7f7] hover:text-[#4b4b4b]'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="hidden sm:inline uppercase tracking-wider text-xs">Riwayat Kuis</span>
          </Link>

          <Link
            to="/"
            className="btn-duo-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs uppercase tracking-wider font-extrabold text-white shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Buat Kuis</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
