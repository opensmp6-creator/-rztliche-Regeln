import React, { useState } from 'react';
import { X, Check, Copy, FileCheck2, User, Hash, Award, Calendar, Sparkles } from 'lucide-react';

interface ConfirmationGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConfirmationGeneratorModal: React.FC<ConfirmationGeneratorModalProps> = ({
  isOpen,
  onClose
}) => {
  const [name, setName] = useState('');
  const [badgeNumber, setBadgeNumber] = useState('');
  const [rank, setRank] = useState('Notfallsanitäter');
  const [accepted, setAccepted] = useState(true);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const ranks = [
    'Praktikant / Anwärter',
    'Rettungshelfer',
    'Rettungssanitäter',
    'Notfallsanitäter',
    'Lehrrettungsassistent',
    'Assistenzarzt',
    'Facharzt / Notarzt',
    'Oberarzt / Leitender Notarzt',
    'Stellvertretende Leitung',
    'Leitung des Medical Departments'
  ];

  const currentDate = new Date().toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const generatedText = `╔══════════════════════════════════════════════════════════╗
║     🏥 MEDICAL DEPARTMENT – DIENSTANTRITTSBESTÄTIGUNG     ║
╚══════════════════════════════════════════════════════════╝

📋 **PERSONALANGABEN:**
• Mitarbeiter: ${name || '[Vorname Nachname]'}
• Dienstnummer: ${badgeNumber ? `#${badgeNumber}` : '[#Dienstnummer]'}
• Dienstgrad: ${rank}
• Datum: ${currentDate}

📜 **BESTÄTIGUNG DES REGELWERKS:**
Hiermit bestätige ich mit meinem Dienstantritt verbindlich gemäß §11 des Medical Department Regelwerks:
1. Ich habe alle Bestimmungen von §1 bis §11 vollständig gelesen und verstanden.
2. Ich verpflichte mich zur Einhaltung der Neutralität, der ärztlichen Schweigepflicht (§8) und des professionellen Dienstverhaltens (§7).
3. Mir ist bewusst, dass Zuwiderhandlungen gemäß dem Sanktionskatalog (§10) geahndet werden.

✍️ *Bestätigt im MD-Dienstportal am ${currentDate}*`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#0e1217] border border-slate-800 rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0a0c10]">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded bg-red-950/60 text-red-400 border border-red-800/40">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight uppercase italic">
                Dienstantritts-Bestätigung (§11)
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                Generiere deinen offiziellen Nachweis für Discord, MDT oder Personalakten.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 font-sans">
          
          {/* Input Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>Mitarbeiter / RP-Name</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="z.B. Dr. Max Miller"
                className="w-full px-3.5 py-2.5 text-sm bg-[#0a0c10] border border-slate-800 rounded text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5 text-slate-400" />
                <span>Dienstnummer (DN)</span>
              </label>
              <input
                type="text"
                value={badgeNumber}
                onChange={(e) => setBadgeNumber(e.target.value)}
                placeholder="z.B. 42"
                className="w-full px-3.5 py-2.5 text-sm bg-[#0a0c10] border border-slate-800 rounded text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-slate-400" />
                <span>Aktueller Dienstgrad</span>
              </label>
              <select
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#0a0c10] border border-slate-800 rounded text-white focus:outline-none focus:border-red-500"
              >
                {ranks.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Dienstantritts-Datum</span>
              </label>
              <input
                type="text"
                disabled
                value={currentDate}
                className="w-full px-3.5 py-2.5 text-sm bg-[#0a0c10]/50 border border-slate-800 rounded text-slate-400 cursor-not-allowed font-mono"
              />
            </div>

          </div>

          {/* Checkbox */}
          <div className="p-3.5 rounded bg-[#0a0c10] border border-slate-800">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-slate-700 text-red-600 focus:ring-red-500 bg-slate-900"
              />
              <span className="text-xs text-slate-300 leading-relaxed font-sans">
                Ich bestätige hiermit, dass ich das <strong className="text-white">Medical Department Regelwerk (§1 bis §11)</strong> vollständig zur Kenntnis genommen habe und mich zur strikten Einhaltung verpflichte.
              </span>
            </label>
          </div>

          {/* Live Preview Box */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Vorschau (Formatierter Text):</span>
              <span className="text-[11px] text-slate-500 font-mono">Discord & MDT kompatibel</span>
            </div>
            <pre className="p-3.5 bg-[#0a0c10] rounded border border-slate-800 text-[11px] text-slate-300 font-mono whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto select-all">
              {generatedText}
            </pre>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-[#0a0c10]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white rounded transition"
          >
            Schließen
          </button>

          <button
            onClick={handleCopy}
            disabled={!accepted}
            className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 shadow-lg ${
              accepted
                ? 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>In Zwischenablage kopiert!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Text kopieren (Discord / MDT)</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
