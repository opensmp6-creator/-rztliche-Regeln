import React from 'react';
import { PRIORITY_ITEMS } from '../data/rulesData';
import { Siren, AlertTriangle, UserCheck, Clock, ShieldAlert } from 'lucide-react';

export const PriorityMatrix: React.FC = () => {
  return (
    <div className="mt-5 rounded-lg bg-[#0a0c10] border border-slate-800 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-red-950/60 text-red-400 border border-red-800/40">
              <Siren className="w-5 h-5 animate-pulse" />
            </span>
            <h4 className="text-base font-bold text-white tracking-wide uppercase italic">
              Einsatz-Prioritätenstaffel (§2 Einsatzregeln)
            </h4>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Bei mehreren gleichzeitigen Notrufen entscheidet die Dringlichkeitsstufe über die Anfahrtsreihenfolge.
          </p>
        </div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase tracking-wider bg-red-950/60 text-red-400 border border-red-800/60 self-start sm:self-auto">
          Verbindliche Staffelung
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {PRIORITY_ITEMS.map((prio) => {
          return (
            <div
              key={prio.level}
              className={`rounded p-4 bg-[#0e1217] border ${prio.borderColor} transition-all hover:border-slate-700 shadow-md relative overflow-hidden`}
            >
              {/* Top Accent bar */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded flex items-center justify-center font-mono font-extrabold text-sm ${prio.badgeBg} border`}>
                    {prio.level}
                  </span>
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-slate-400 block">
                      {prio.code}
                    </span>
                    <h5 className={`font-bold text-sm sm:text-base uppercase tracking-wider ${prio.textColor}`}>
                      {prio.name}
                    </h5>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs mt-3 font-sans">
                <div className="bg-[#0a0c10] rounded p-2.5 border border-slate-800">
                  <span className="text-slate-400 font-semibold block mb-0.5 uppercase tracking-wider font-mono text-[10px]">Typisches Lagebild & Beispiele:</span>
                  <p className="text-slate-200">{prio.examples}</p>
                </div>
                
                <div className="bg-[#0a0c10] rounded p-2.5 border border-slate-800">
                  <span className="text-slate-400 font-semibold block mb-0.5 uppercase tracking-wider font-mono text-[10px]">Verhalten & Rechte:</span>
                  <p className="text-slate-300">{prio.actionRequired}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety notice for §2 */}
      <div className="mt-4 p-3.5 rounded bg-[#0e1217] border border-amber-800/60 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-200 leading-relaxed font-sans">
          <strong className="font-semibold text-amber-400 uppercase tracking-wider font-mono text-[11px] block sm:inline mr-1">Gefahrenbereich & Eigensicherung:</strong> Bei aktiven Schießereien oder laufenden Gefechten darf das Einsatzgebiet erst betreten werden, wenn die zuständige Polizei das Gebiet ausdrücklich gesichert und freigegeben hat!
        </div>
      </div>
    </div>
  );
};
