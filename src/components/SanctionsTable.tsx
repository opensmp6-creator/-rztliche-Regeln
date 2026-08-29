import React, { useState } from 'react';
import { SANCTIONS_ITEMS } from '../data/rulesData';
import { SanctionItem } from '../types';
import { AlertOctagon, Scale, ShieldAlert, CheckCircle2, Search, Filter } from 'lucide-react';

export const SanctionsTable: React.FC = () => {
  const [sanctionFilter, setSanctionFilter] = useState<string>('all');
  const [sanctionSearch, setSanctionSearch] = useState<string>('');

  const filteredSanctions = SANCTIONS_ITEMS.filter((item) => {
    const matchesSearch = 
      item.infraction.toLowerCase().includes(sanctionSearch.toLowerCase()) ||
      item.penalty.toLowerCase().includes(sanctionSearch.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(sanctionSearch.toLowerCase()));
    
    if (sanctionFilter === 'all') return matchesSearch;
    if (sanctionFilter === 'warning') return matchesSearch && item.severity === 'warning';
    if (sanctionFilter === 'demotion') return matchesSearch && item.severity === 'demotion';
    if (sanctionFilter === 'suspension') return matchesSearch && (item.severity === 'suspension' || item.penalty.includes('Suspendierung'));
    if (sanctionFilter === 'termination') return matchesSearch && (item.severity === 'termination' || item.severity === 'instant_termination');
    return matchesSearch;
  });

  const getPenaltyBadge = (penalty: string, severity: SanctionItem['severity']) => {
    switch (severity) {
      case 'warning':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-yellow-950/40 text-yellow-300 border border-yellow-800/60">
            {penalty}
          </span>
        );
      case 'demotion':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-amber-950/40 text-amber-300 border border-amber-800/60">
            {penalty}
          </span>
        );
      case 'suspension':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-orange-950/40 text-orange-300 border border-orange-800/60">
            {penalty}
          </span>
        );
      case 'termination':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-red-950/40 text-red-300 border border-red-800/60">
            {penalty}
          </span>
        );
      case 'instant_termination':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-red-950 text-red-200 border border-red-700 shadow-sm">
            🚨 {penalty}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-slate-900 text-slate-300 border border-slate-800">
            {penalty}
          </span>
        );
    }
  };

  return (
    <div className="mt-5 rounded-lg bg-[#0a0c10] border border-slate-800 p-4 sm:p-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-red-950/60 text-red-400 border border-red-800/40">
              <Scale className="w-5 h-5" />
            </span>
            <h4 className="text-base font-bold text-white tracking-wide uppercase italic">
              Offizieller Sanktionskatalog (§10 Sanktionen)
            </h4>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Übersicht über Vergehen gegen Dienstpflichten und das vorgesehene Strafmaß.
          </p>
        </div>

        {/* Quick Filter buttons */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Alle (9)' },
            { id: 'warning', label: 'Verwarnung' },
            { id: 'demotion', label: 'Rangabzug' },
            { id: 'suspension', label: 'Suspendierung' },
            { id: 'termination', label: 'Kündigung' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSanctionFilter(tab.id)}
              className={`px-2.5 py-1 rounded text-xs font-mono uppercase tracking-wider transition border ${
                sanctionFilter === tab.id
                  ? 'bg-red-600 text-white border-red-500 shadow-[0_0_10px_rgba(220,38,38,0.3)]'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Internal Search bar */}
      <div className="relative mb-3.5">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={sanctionSearch}
          onChange={(e) => setSanctionSearch(e.target.value)}
          placeholder="Sanktion oder Verstoß filtern (z.B. Diebstahl, Korruption, Fail-RP)..."
          className="w-full pl-9 pr-4 py-2 text-xs bg-[#0e1217] border border-slate-800 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:border-red-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded border border-slate-800">
        <table className="w-full text-left border-collapse font-sans">
          <thead>
            <tr className="bg-[#0e1217] text-slate-400 text-[11px] uppercase tracking-wider font-mono font-semibold border-b border-slate-800">
              <th className="py-3 px-4">Verstoß</th>
              <th className="py-3 px-4">Mögliche Strafe</th>
              <th className="py-3 px-4 hidden sm:table-cell">Erläuterung & Relevanz</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-xs">
            {filteredSanctions.map((item) => (
              <tr 
                key={item.id}
                className="hover:bg-slate-900/40 transition bg-[#0a0c10]"
              >
                <td className="py-3 px-4 font-semibold text-white">
                  {item.infraction}
                </td>
                <td className="py-3 px-4">
                  {getPenaltyBadge(item.penalty, item.severity)}
                </td>
                <td className="py-3 px-4 text-slate-400 hidden sm:table-cell">
                  {item.notes}
                </td>
              </tr>
            ))}
            {filteredSanctions.length === 0 && (
              <tr>
                <td colSpan={3} className="py-6 text-center text-slate-500">
                  Keine Sanktion für diesen Suchbegriff gefunden.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer hint */}
      <div className="mt-3 text-[11px] font-mono text-slate-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
        <span>* Das genaue Strafmaß liegt im Ermessen der zuständigen Direktion / Führungsebene.</span>
        <span>Stand: MD Disziplinarordnung</span>
      </div>

    </div>
  );
};
