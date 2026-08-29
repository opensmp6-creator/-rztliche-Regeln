import React, { useState, useEffect, useMemo } from 'react';
import { PARAGRAPHS_DATA } from './data/rulesData';
import { ParagraphSection } from './types';
import { Navbar } from './components/Navbar';
import { HeroHeader } from './components/HeroHeader';
import { ParagraphCard } from './components/ParagraphCard';
import { QuickNavigation } from './components/QuickNavigation';
import { ConfirmationGeneratorModal } from './components/ConfirmationGeneratorModal';
import { KnowledgeQuiz } from './components/KnowledgeQuiz';
import { Footer } from './components/Footer';
import { Search, Bookmark, AlertCircle, Sparkles } from 'lucide-react';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Alle');
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('md_regelwerk_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showOnlyBookmarks, setShowOnlyBookmarks] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('p1');
  
  // Modals
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);

  // Save bookmarks to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('md_regelwerk_bookmarks', JSON.stringify(bookmarks));
    } catch (e) {
      console.error(e);
    }
  }, [bookmarks]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => 
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const categories = ['Alle', 'Grundlagen', 'Einsatz', 'Recht & Finanzen', 'Fraktion & Disziplin', 'Strafen'];

  // Filtered Paragraphs
  const filteredParagraphs = useMemo(() => {
    return PARAGRAPHS_DATA.filter((sec) => {
      // Category check
      const matchesCategory = selectedCategory === 'Alle' || sec.category === selectedCategory;
      
      // Bookmark check
      const matchesBookmark = !showOnlyBookmarks || bookmarks.includes(sec.id);

      // Search term check
      if (!searchTerm.trim()) {
        return matchesCategory && matchesBookmark;
      }

      const term = searchTerm.toLowerCase();
      const matchesTitle = sec.title.toLowerCase().includes(term);
      const matchesParagraphStr = sec.paragraphStr.toLowerCase().includes(term);
      const matchesSummary = sec.summary.toLowerCase().includes(term);
      const matchesRules = sec.rules.some((r) => r.toLowerCase().includes(term));
      
      return matchesCategory && matchesBookmark && (matchesTitle || matchesParagraphStr || matchesSummary || matchesRules);
    });
  }, [searchTerm, selectedCategory, showOnlyBookmarks, bookmarks]);

  // Scrollspy to set active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sec of PARAGRAPHS_DATA) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSectionId(sec.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const searchInput = document.getElementById('rules-search-input');
        if (searchInput) {
          searchInput.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleJumpToSection = (id: string) => {
    setShowOnlyBookmarks(false);
    setSelectedCategory('Alle');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-300 flex flex-col selection:bg-red-900/60 selection:text-white font-sans antialiased">
      
      {/* Top Navigation */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        openConfirmationModal={() => setIsConfirmationModalOpen(true)}
        openQuizModal={() => setIsQuizModalOpen(true)}
        bookmarkedCount={bookmarks.length}
        showOnlyBookmarks={showOnlyBookmarks}
        setShowOnlyBookmarks={setShowOnlyBookmarks}
        onPrint={handlePrint}
        onJumpToSection={handleJumpToSection}
      />

      {/* Hero Header */}
      <HeroHeader
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
        totalRulesCount={PARAGRAPHS_DATA.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Active Filter Notice if Bookmarks or Category is active */}
        {(showOnlyBookmarks || selectedCategory !== 'Alle' || searchTerm) && (
          <div className="mb-6 p-3 rounded-lg bg-[#0e1217] border border-slate-800 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300 font-mono">
              <span className="font-bold text-white uppercase tracking-wider text-[11px]">Filter aktiv:</span>
              {selectedCategory !== 'Alle' && (
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 text-[11px]">
                  Kategorie: {selectedCategory}
                </span>
              )}
              {showOnlyBookmarks && (
                <span className="px-2 py-0.5 rounded bg-amber-950/40 text-amber-300 border border-amber-800/60 flex items-center gap-1 text-[11px]">
                  <Bookmark className="w-3 h-3 fill-amber-400" /> Nur Gemerkte
                </span>
              )}
              {searchTerm && (
                <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-300 border border-red-800/60 text-[11px]">
                  Suche: "{searchTerm}"
                </span>
              )}
              <span className="text-slate-500 text-[11px]">({filteredParagraphs.length} Paragraphen)</span>
            </div>
            
            <button
              onClick={() => {
                setSelectedCategory('Alle');
                setShowOnlyBookmarks(false);
                setSearchTerm('');
              }}
              className="text-red-400 hover:text-red-300 font-mono uppercase tracking-wider text-[11px] font-bold underline transition"
            >
              Filter zurücksetzen
            </button>
          </div>
        )}

        {/* Layout with QuickNav Sidebar and Paragraph List */}
        <div className="flex gap-8 items-start">
          
          {/* Main Paragraph List */}
          <div className="flex-1 space-y-6 min-w-0">
            {filteredParagraphs.map((section) => (
              <ParagraphCard
                key={section.id}
                section={section}
                isBookmarked={bookmarks.includes(section.id)}
                onToggleBookmark={toggleBookmark}
                searchTerm={searchTerm}
                onOpenConfirmationModal={() => setIsConfirmationModalOpen(true)}
              />
            ))}

            {/* Empty Search Result Fallback */}
            {filteredParagraphs.length === 0 && (
              <div className="p-12 text-center rounded-lg bg-[#0e1217] border border-slate-800">
                <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white uppercase italic">Keine passenden Regeln gefunden</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                  Für den Suchbegriff oder die gewählten Filter wurden keine Paragraphen gefunden.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('Alle');
                    setShowOnlyBookmarks(false);
                  }}
                  className="mt-4 px-4 py-2 rounded bg-red-600 hover:bg-red-500 text-white text-xs font-mono uppercase tracking-wider font-bold transition shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                >
                  Alle Regeln anzeigen
                </button>
              </div>
            )}
          </div>

          {/* Sticky Sidebar Navigation */}
          <QuickNavigation
            sections={PARAGRAPHS_DATA}
            activeSectionId={activeSectionId}
            onJumpToSection={handleJumpToSection}
            bookmarks={bookmarks}
          />

        </div>

      </main>

      {/* Footer */}
      <Footer
        onOpenConfirmationModal={() => setIsConfirmationModalOpen(true)}
        onOpenQuizModal={() => setIsQuizModalOpen(true)}
        onJumpToSection={handleJumpToSection}
      />

      {/* Modals */}
      <ConfirmationGeneratorModal
        isOpen={isConfirmationModalOpen}
        onClose={() => setIsConfirmationModalOpen(false)}
      />

      <KnowledgeQuiz
        isOpen={isQuizModalOpen}
        onClose={() => setIsQuizModalOpen(false)}
        onJumpToParagraph={handleJumpToSection}
      />

    </div>
  );
}
