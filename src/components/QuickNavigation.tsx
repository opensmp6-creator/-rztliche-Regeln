import React from 'react';
import { ParagraphSection } from '../types';
import { Bookmark, Shield, AlertTriangle, ArrowUp } from 'lucide-react';

interface QuickNavigationProps {
  sections: ParagraphSection[];
  activeSectionId: string;
  onJumpToSection: (id: string) => void;
  bookmarks: string[];
}

export const QuickNavigation: React.FC<QuickNavigationProps> = ({
  sections,
  activeSectionId,
  onJumpToSection,
  bookmarks
}) => {
  return (
    <aside className="hidden lg:block w-72 shrink-0">
      <div className="sticky top-24 space-y-4">
        
        {/* Navigation Card */}
        <div className="rounded-lg bg-[#0e1217] border border-slate-800 p-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
              Inhaltsverzeichnis
            </span>
            <span className="text-[11px] font-mono text-red-500 font-bold">
              11 Paragraphen
            </span>
          </div>

          <nav className="space-y-1 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
            {sections.map((sec) => {
              const isActive = activeSectionId === sec.id;
              const isBookmarked = bookmarks.includes(sec.id);

              return (
                <button
                  key={sec.id}
                  onClick={() => onJumpToSection(sec.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-medium transition flex items-center justify-between group ${
                    isActive
                      ? 'bg-red-950/40 text-red-400 border border-red-800/60 font-semibold'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className={`font-mono font-bold text-[10px] px-1.5 py-0.2 rounded ${
                      isActive ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}>
                      {sec.paragraphStr}
                    </span>
                    <span className="truncate font-sans">{sec.title}</span>
                  </div>
                  
                  {isBookmarked && (
                    <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0 ml-1" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Emergency Note Card */}
        <div className="rounded-lg bg-[#0a0c10] border border-red-800/60 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-red-500" />
            <h5 className="text-[11px] font-bold text-red-400 uppercase tracking-widest font-mono">
              Grundsatz der Neutralität
            </h5>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
            Das MD ist eine strikt neutrale Fraktion. Medizinische Hilfe wird ausnahmslos jedem Bürger unabhängig von Fraktion oder Vorstrafen gewährt.
          </p>
        </div>

        {/* Back to top button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-full py-2 px-3 rounded bg-[#0e1217] hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 text-xs font-mono uppercase tracking-wider transition flex items-center justify-center gap-1.5"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Nach oben scrollen</span>
        </button>

      </div>
    </aside>
  );
};
