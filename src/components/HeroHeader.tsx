import React from 'react';
import { 
  Search, 
  X, 
  ShieldCheck, 
  Radio, 
  Lock, 
  AlertOctagon, 
  Sparkles,
  BookOpen,
  Filter
} from 'lucide-react';

interface HeroHeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  categories: string[];
  totalRulesCount: number;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories,
  totalRulesCount
}) => {
  return (
    <div className="relative overflow-hidden bg-[#0a0c10] border-b border-slate-800 pt-8 pb-10">
      {/* Subtle background emergency grid pattern & red glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-red-950/40 text-red-400 border border-red-800/60 font-mono text-[11px] uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span>Dienstvorschrift • Stand 2026</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800 font-mono text-[11px] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Neutrale Fraktion & Schweigepflicht</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800 font-mono text-[11px] uppercase tracking-wider">
            <Radio className="w-3.5 h-3.5 text-blue-400" />
            <span>Leitstelle: 911 / Funkkanal MD</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase italic">
            Medical Department <span className="text-red-500">Regelwerk</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto font-sans">
            Verbindliche Dienstvorschriften, Einsatzprioritäten, Behandlungs-Standards, 
            Schweigepflicht und Sanktionskatalog für alle Mitarbeiter des Rettungsdienstes.
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="mt-7 max-w-2xl mx-auto">
          <div className="relative flex items-center rounded-lg bg-[#0e1217] border border-slate-800 focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500/30 transition group shadow-lg shadow-black/50">
            <div className="pl-4 pr-2 pointer-events-none text-slate-500 group-focus-within:text-red-400 transition">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="rules-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Regeln, Paragraphen, Stichworte durchsuchen (z.B. 'Schweigepflicht', 'Wiederbelebung', 'Blaulicht', 'Sanktion')..."
              className="w-full py-3 bg-transparent text-sm sm:text-base text-slate-200 placeholder-slate-500 focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="p-1.5 mr-2 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition"
                title="Suche zurücksetzen"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="hidden sm:flex items-center pr-3">
              <kbd className="px-2 py-0.5 text-[10px] font-mono font-semibold text-slate-400 bg-slate-900 border border-slate-800 rounded">
                /
              </kbd>
            </div>
          </div>
        </div>

        {/* Category Pill Filter */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider transition border ${
                  isActive
                    ? 'bg-red-600 text-white border-red-500 shadow-[0_0_12px_rgba(220,38,38,0.35)]'
                    : 'bg-slate-900/90 text-slate-400 hover:text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Quick Highlights Summary Bar */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto pt-4 border-t border-slate-800/80">
          <div className="bg-[#0e1217] border border-slate-800/90 rounded-lg p-3 text-center">
            <span className="text-xl font-bold font-mono text-white block">11</span>
            <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Paragraphen (§1–§11)</span>
          </div>
          <div className="bg-[#0e1217] border border-slate-800/90 rounded-lg p-3 text-center">
            <span className="text-xl font-bold font-mono text-red-400 block">4 Stufen</span>
            <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Einsatzprioritäten</span>
          </div>
          <div className="bg-[#0e1217] border border-slate-800/90 rounded-lg p-3 text-center">
            <span className="text-xl font-bold font-mono text-amber-400 block">9 Vergehen</span>
            <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Im Sanktionskatalog</span>
          </div>
          <div className="bg-[#0e1217] border border-slate-800/90 rounded-lg p-3 text-center">
            <span className="text-xl font-bold font-mono text-emerald-400 block">100%</span>
            <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Ärztl. Schweigepflicht</span>
          </div>
        </div>

      </div>
    </div>
  );
};
