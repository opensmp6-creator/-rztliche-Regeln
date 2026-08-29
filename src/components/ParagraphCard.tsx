import React, { useState } from 'react';
import { ParagraphSection } from '../types';
import { PriorityMatrix } from './PriorityMatrix';
import { SanctionsTable } from './SanctionsTable';
import { 
  ShieldCheck, 
  Radio, 
  HeartPulse, 
  Receipt, 
  Handshake, 
  Ambulance, 
  UserCheck, 
  Lock, 
  Award, 
  AlertTriangle, 
  FileText,
  Copy,
  Check,
  Bookmark,
  Share2,
  AlertCircle,
  FileCheck2,
  Stethoscope
} from 'lucide-react';

interface ParagraphCardProps {
  section: ParagraphSection;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  searchTerm?: string;
  onOpenConfirmationModal: () => void;
}

export const ParagraphCard: React.FC<ParagraphCardProps> = ({
  section,
  isBookmarked,
  onToggleBookmark,
  searchTerm = '',
  onOpenConfirmationModal
}) => {
  const [copied, setCopied] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      case 'Radio': return <Radio className="w-5 h-5" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5" />;
      case 'Receipt': return <Receipt className="w-5 h-5" />;
      case 'Handshake': return <Handshake className="w-5 h-5" />;
      case 'Ambulance': return <Ambulance className="w-5 h-5" />;
      case 'UserCheck': return <UserCheck className="w-5 h-5" />;
      case 'Lock': return <Lock className="w-5 h-5" />;
      case 'Award': return <Award className="w-5 h-5" />;
      case 'AlertTriangle': return <AlertTriangle className="w-5 h-5" />;
      case 'FileText': return <FileText className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Grundlagen': return 'bg-emerald-950/40 text-emerald-400 border-emerald-800/60 font-mono';
      case 'Einsatz': return 'bg-red-950/40 text-red-400 border-red-800/60 font-mono';
      case 'Recht & Finanzen': return 'bg-blue-950/40 text-blue-400 border-blue-800/60 font-mono';
      case 'Fraktion & Disziplin': return 'bg-purple-950/40 text-purple-400 border-purple-800/60 font-mono';
      case 'Strafen': return 'bg-rose-950/40 text-rose-400 border-rose-800/60 font-mono';
      default: return 'bg-slate-900 text-slate-300 border-slate-800 font-mono';
    }
  };

  const handleCopy = () => {
    const formatted = `${section.paragraphStr} ${section.title}\n` + 
      section.rules.map((r, idx) => `• ${r}`).join('\n');
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightText = (text: string, term: string) => {
    if (!term || term.trim() === '') return text;
    const parts = text.split(new RegExp(`(${term.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')})`, 'gi'));
    return (
      <>
        {parts.map((part, i) => 
          part.toLowerCase() === term.toLowerCase() ? (
            <mark key={i} className="bg-red-600/30 text-white font-semibold px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <article
      id={section.id}
      className="rounded-lg bg-[#0e1217] border border-slate-800 shadow-xl shadow-black/40 p-5 sm:p-7 transition duration-200 hover:border-slate-700 scroll-mt-24 relative"
    >
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
        
        {/* Paragraph Badge & Category */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center justify-center w-9 h-9 rounded bg-slate-900 border border-slate-800 text-red-500 font-bold text-sm font-mono">
            {section.paragraphStr}
          </div>
          <div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold border ${getCategoryBadgeClass(section.category)}`}>
              {section.category}
            </span>
          </div>
        </div>

        {/* Action buttons (Bookmark & Copy) */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onToggleBookmark(section.id)}
            title={isBookmarked ? 'Aus gemerkten entfernen' : 'Paragraph merken'}
            className={`p-1.5 rounded text-xs transition border ${
              isBookmarked
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-800'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>
          
          <button
            onClick={handleCopy}
            title="Diesen Paragraphen kopieren"
            className="p-1.5 rounded text-xs bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition flex items-center gap-1.5 font-mono"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span className="hidden sm:inline text-[10px] uppercase tracking-wider">{copied ? 'Kopiert' : 'Kopieren'}</span>
          </button>
        </div>

      </div>

      {/* Header Info */}
      <div className="mb-5">
        <div className="flex items-center gap-2.5">
          <div className="text-red-500">
            {getIcon(section.iconName)}
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white uppercase italic">
            {section.paragraphStr} {highlightText(section.title, searchTerm)}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed font-sans">
          {section.summary}
        </p>
      </div>

      {/* Rules List */}
      <div className="space-y-2">
        {section.rules.map((rule, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-3 rounded bg-[#0a0c10]/80 border border-slate-800/80 hover:border-slate-700 transition"
          >
            <span className="flex items-center justify-center w-5 h-5 rounded bg-slate-900 text-slate-400 text-[11px] font-mono font-bold shrink-0 mt-0.5 border border-slate-800">
              {idx + 1}
            </span>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {highlightText(rule, searchTerm)}
            </p>
          </div>
        ))}
      </div>

      {/* Custom Special Features per Paragraph */}
      
      {/* §2 Special: Priority Matrix */}
      {section.specialType === 'priority' && (
        <PriorityMatrix />
      )}

      {/* §3 Special: Medical Treatment Best Practices Card */}
      {section.specialType === 'treatment' && (
        <div className="mt-5 p-4 rounded bg-[#0a0c10] border border-emerald-800/60 flex flex-col sm:flex-row items-start gap-3">
          <div className="p-1.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 shrink-0">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div className="text-xs text-emerald-200/90 leading-relaxed font-sans">
            <strong className="font-semibold text-emerald-400 block mb-1 uppercase tracking-wider font-mono text-[11px]">Qualitäts-Standard im Medizin-RP:</strong>
            Nutze realistische /me und /do Befehle zur Untersuchung (z.B. Vitalwerte messen, Wundkompression, Venenzugang). 
            Schwere Traumata oder Schusswunden erfordern zwingend eine klinische Versorgung im Pillbox Hill Hospital!
          </div>
        </div>
      )}

      {/* §8 Special: Schweigepflicht Warning Banner */}
      {section.specialType === 'confidentiality' && (
        <div className="mt-5 p-4 rounded bg-[#0a0c10] border border-red-800/60 flex items-start gap-3.5">
          <div className="p-1.5 rounded bg-red-950/60 text-red-400 border border-red-800/40 shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h5 className="text-[11px] font-bold text-red-400 uppercase tracking-widest font-mono">
              Höchste Sicherheitsstufe & Vertraulichkeit
            </h5>
            <p className="text-xs text-red-200/90 mt-1 leading-relaxed font-sans">
              Eine Verletzung der ärztlichen Schweigepflicht schadet dem Vertrauen der Bürger in das Medical Department.
              Jegliche Weitergabe von Patientendaten ohne richterlichen Beschluss oder RP-Rechtsgrundlage führt zur sofortigen Dienstenthebung!
            </p>
          </div>
        </div>
      )}

      {/* §10 Special: Full Interactive Sanctions Table */}
      {section.specialType === 'sanctions' && (
        <SanctionsTable />
      )}

      {/* §11 Special: Acceptance & Signature Callout */}
      {section.specialType === 'closing' && (
        <div className="mt-6 p-5 rounded bg-[#0a0c10] border border-red-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-red-400" />
              <h5 className="font-bold text-sm sm:text-base text-white uppercase tracking-wider font-mono">
                Dienstantritts-Bestätigung erforderlich
              </h5>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-xl font-sans">
              Jeder Mitarbeiter bestätigt mit Antritt seines Dienstes die uneingeschränkte Anerkennung dieses Regelwerks.
              Erstelle jetzt deine offizielle Bestätigung für die Personalakte.
            </p>
          </div>
          <button
            onClick={onOpenConfirmationModal}
            className="px-4 py-2 rounded bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(220,38,38,0.3)] transition flex items-center justify-center gap-2 shrink-0 border border-red-500"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Jetzt Bestätigung erstellen</span>
          </button>
        </div>
      )}

    </article>
  );
};
