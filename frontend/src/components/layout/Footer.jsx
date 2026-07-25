import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#58cc02] text-white py-12 mt-20 border-t-4 border-[#46a302]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl tracking-tight">MindSparks</h3>
            <p className="text-xs text-[#d7ffb8] font-bold mt-0.5">
              Turn any document into an interactive quiz in seconds.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
          <span className="px-4 py-2 rounded-2xl bg-white/15 text-white border border-white/20">
            Powered by <span className="text-[#d7ffb8]">Gemini 2.5 Flash</span>
          </span>
          <span className="text-[#d7ffb8]">MIT License</span>
        </div>
      </div>
    </footer>
  );
}
