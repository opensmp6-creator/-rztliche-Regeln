import React from 'react';
import { 
  HeartPulse, 
  Search, 
  FileCheck2, 
  GraduationCap, 
  Printer, 
  ShieldAlert, 
  Activity,
  Bookmark,
  Scale
} from 'lucide-react';

interface NavbarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  openConfirmationModal: () => void;
  openQuizModal: () => void;
  bookmarkedCount: number;
  showOnlyBookmarks: boolean;
  setShowOnlyBookmarks: (val: boolean) => void;
  onPrint: () => void;
  onJumpToSection: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchTerm,
  setSearchTerm,
  openConfirmationModal,
  openQuizModal,
  bookmarkedCount,
  showOnlyBookmarks,
  setShowOnlyBookmarks,
  onPrint,
  onJumpToSection
}) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0a0c10]/95 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo / Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-[0_0_15px_rgba(220,38,38,0.35)] shrink-0">
              <HeartPulse className="w-5 h-5 sm:w-6 sm:h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-white uppercase italic">
                  Medical <span className="text-red-500">Department</span>
                </h1>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300 uppercase tracking-wider border border-slate-700">
                  Protocol 2026
                </span>
              </div>
              <p className="text-[10px] text-slate-500 tracking-[0.18em] uppercase font-semibold hidden sm:block">
                Official Protocol & Codified Conduct
              </p>
            </div>
          </div>

          {/* Quick Jump & Nav Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Quick jump to Key Rules */}
            <div className="hidden lg:flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-slate-400 mr-2">
              <button 
                onClick={() => onJumpToSection('p2')}
                className="px-2.5 py-1.5 rounded bg-slate-900/60 hover:bg-slate-800 hover:text-white transition flex items-center gap-1.5 border border-slate-800 text-[11px]"
              >
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>§2 Prioritäten</span>
              </button>
              <button 
                onClick={() => onJumpToSection('p10')}
                className="px-2.5 py-1.5 rounded bg-slate-900/60 hover:bg-slate-800 hover:text-white transition flex items-center gap-1.5 border border-slate-800 text-[11px]"
              >
                <Scale className="w-3.5 h-3.5 text-red-400" />
                <span>§10 Sanktionen</span>
              </button>
            </div>

            {/* Bookmarks Toggle */}
            <button
              onClick={() => setShowOnlyBookmarks(!showOnlyBookmarks)}
              title="Gespeicherte Paragraphen filtern"
              className={`relative px-3 py-1.5 rounded text-xs font-medium transition flex items-center gap-1.5 border ${
                showOnlyBookmarks
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${showOnlyBookmarks ? 'fill-amber-400 text-amber-400' : ''}`} />
              <span className="hidden sm:inline">Gemerkt</span>
              {bookmarkedCount > 0 && (
                <span className="px-1.5 py-0.2 text-[10px] font-mono font-bold rounded bg-amber-500 text-slate-950">
                  {bookmarkedCount}
                </span>
              )}
            </button>

            {/* Quiz / Wissens-Check */}
            <button
              onClick={openQuizModal}
              className="px-3 py-1.5 rounded text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition flex items-center gap-1.5"
              title="Wissens-Check / Quiz starten"
            >
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Wissens-Check</span>
            </button>

            {/* Dienstantritt Bestätigung */}
            <button
              onClick={openConfirmationModal}
              className="px-3.5 py-1.5 rounded text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)] transition flex items-center gap-1.5"
              title="Dienstantritts-Bestätigung für Discord/MDT erstellen"
            >
              <FileCheck2 className="w-4 h-4" />
              <span className="hidden md:inline">Dienstantritt</span>
              <span className="md:hidden">Bestätigen</span>
            </button>

            {/* Print Button */}
            <button
              onClick={onPrint}
              className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition hidden sm:flex items-center justify-center"
              title="Regelwerk drucken / PDF-Ansicht"
            >
              <Printer className="w-4 h-4" />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
