import React from 'react';
import { HeartPulse, Shield, Radio, Lock, FileCheck2, Scale } from 'lucide-react';

interface FooterProps {
  onOpenConfirmationModal: () => void;
  onOpenQuizModal: () => void;
  onJumpToSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenConfirmationModal,
  onOpenQuizModal,
  onJumpToSection
}) => {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-[#0a0c10] text-slate-400 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center text-white font-bold shadow-[0_0_12px_rgba(220,38,38,0.35)]">
                <HeartPulse className="w-4 h-4" />
              </div>
              <span className="font-bold text-base text-white tracking-tight uppercase italic">
                Medical <span className="text-red-500">Department</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Offizielle Dienstvorschrift und Einsatzrichtlinien für alle Beschäftigten des Rettungs- und Krankenhausdienstes.
              Jeder Mitarbeiter ist an die hier definierten Bestimmungen (§1 bis §11) gebunden.
            </p>
            <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-2 font-mono">
              <span>STATUS: AKTIV</span>
              <span>•</span>
              <span>VERSION: 2.6 RP</span>
              <span>•</span>
              <span>LEITSTELLE: 911</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-2.5">
            <h5 className="font-mono text-xs uppercase tracking-wider text-slate-300 font-semibold">
              Wichtige Abschnitte
            </h5>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => onJumpToSection('p1')} className="hover:text-red-400 transition">
                  §1 Allgemeine Regeln & Neutralität
                </button>
              </li>
              <li>
                <button onClick={() => onJumpToSection('p2')} className="hover:text-red-400 transition">
                  §2 Einsatzregeln & Prioritäten
                </button>
              </li>
              <li>
                <button onClick={() => onJumpToSection('p3')} className="hover:text-red-400 transition">
                  §3 Behandlungs-Standards
                </button>
              </li>
              <li>
                <button onClick={() => onJumpToSection('p8')} className="hover:text-red-400 transition">
                  §8 Ärztliche Schweigepflicht
                </button>
              </li>
              <li>
                <button onClick={() => onJumpToSection('p10')} className="hover:text-red-400 transition">
                  §10 Sanktionskatalog
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-2.5">
            <h5 className="font-mono text-xs uppercase tracking-wider text-slate-300 font-semibold">
              Dienstwerkzeuge
            </h5>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={onOpenConfirmationModal} className="hover:text-red-400 transition flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-red-400" />
                  <span>Dienstantritt-Bestätigung</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenQuizModal} className="hover:text-red-400 transition flex items-center gap-1.5">
                  <HeartPulse className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Regelwerk-Wissenscheck</span>
                </button>
              </li>
              <li>
                <button onClick={() => onJumpToSection('p10')} className="hover:text-red-400 transition flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-amber-400" />
                  <span>Strafmaß-Übersicht</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div>
            Medical Department Roleplay Dienstvorschrift &bull; Erstellt für Rettungsdienst- und Krankenhaus-Fraktionen.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">§11: Unwissenheit schützt vor Strafe nicht.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
