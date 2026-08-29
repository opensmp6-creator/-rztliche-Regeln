import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/rulesData';
import { 
  GraduationCap, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  RotateCcw, 
  Award,
  BookOpen
} from 'lucide-react';

interface KnowledgeQuizProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToParagraph: (paragraphId: string) => void;
}

export const KnowledgeQuiz: React.FC<KnowledgeQuizProps> = ({
  isOpen,
  onClose,
  onJumpToParagraph
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentQuestionIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswerSubmitted(true);
    if (selectedOption === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);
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
            <div className="p-1.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/40">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight uppercase italic">
                MD Dienstwissen & Regel-Check
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                Teste dein Wissen zu Einsatzprioritäten, Schweigepflicht und Behandlungsrichtlinien.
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

        {/* Quiz Body */}
        <div className="p-6 overflow-y-auto font-sans">
          {!quizFinished ? (
            <div>
              {/* Progress & Question Counter */}
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3 font-mono">
                <span className="font-semibold text-slate-300 uppercase tracking-wider">
                  Frage {currentQuestionIndex + 1} von {QUIZ_QUESTIONS.length}
                </span>
                <span className="text-emerald-400 font-bold uppercase tracking-wider">
                  Aktuelle Punkte: {score}
                </span>
              </div>
              
              <div className="w-full bg-[#0a0c10] rounded-full h-1.5 mb-6 overflow-hidden border border-slate-800">
                <div 
                  className="bg-red-500 h-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <div className="mb-5">
                <span className="text-[11px] font-mono font-bold text-red-500 uppercase tracking-widest block mb-1">
                  Fallbeispiel / Einsatzsituation:
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {currentQ.question}
                </h4>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {currentQ.options.map((option, idx) => {
                  let buttonStyle = 'bg-[#0a0c10] border-slate-800 text-slate-300 hover:border-slate-700';
                  
                  if (selectedOption === idx) {
                    buttonStyle = 'bg-red-950/40 border-red-500 text-white font-medium';
                  }

                  if (isAnswerSubmitted) {
                    if (idx === currentQ.correctIndex) {
                      buttonStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-semibold';
                    } else if (selectedOption === idx && idx !== currentQ.correctIndex) {
                      buttonStyle = 'bg-red-950/60 border-red-600 text-red-300';
                    } else {
                      buttonStyle = 'bg-[#0a0c10]/40 border-slate-900 text-slate-600 opacity-50';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswerSubmitted}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-3.5 rounded border text-xs sm:text-sm transition flex items-start gap-3 ${buttonStyle}`}
                    >
                      <span className="w-5 h-5 rounded flex items-center justify-center text-xs font-mono font-bold bg-slate-900 text-slate-300 shrink-0 mt-0.5 border border-slate-800">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-relaxed font-sans">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation card after submit */}
              {isAnswerSubmitted && (
                <div className={`mt-5 p-4 rounded border text-xs leading-relaxed ${
                  selectedOption === currentQ.correctIndex
                    ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-200'
                    : 'bg-red-950/40 border-red-800/60 text-red-200'
                }`}>
                  <div className="flex items-center gap-2 font-bold mb-1 font-mono uppercase tracking-wider">
                    {selectedOption === currentQ.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Richtig beantwortet!</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-red-400" />
                        <span>Leider nicht ganz richtig.</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 text-slate-300 font-sans">{currentQ.explanation}</p>
                  <div className="mt-2 text-[11px] font-mono font-semibold text-slate-400 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-red-400" />
                    <span>Referenz: {currentQ.relevantParagraph}</span>
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* Results Screen */
            <div className="text-center py-6 space-y-4 font-sans">
              <div className="w-16 h-16 mx-auto rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 flex items-center justify-center">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white uppercase italic">
                  Regel-Check abgeschlossen!
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                  Du hast <span className="text-emerald-400 font-bold font-mono">{score}</span> von <span className="text-white font-bold font-mono">{QUIZ_QUESTIONS.length}</span> Fragen richtig beantwortet.
                </p>
              </div>

              <div className="max-w-md mx-auto p-4 rounded bg-[#0a0c10] border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans">
                {score === QUIZ_QUESTIONS.length ? (
                  <p className="text-emerald-300 font-semibold">
                    🎖️ Perfekt! Du kennst die Dienstvorschriften des Medical Departments auswendig und bist bestens für den Dienst vorbereitet.
                  </p>
                ) : score >= 3 ? (
                  <p className="text-amber-300 font-semibold">
                    👍 Solide Kenntnisse! Wirf vor Dienstantritt noch einen kurzen Blick in die Paragraphen, bei denen du unsicher warst.
                  </p>
                ) : (
                  <p className="text-red-300 font-semibold">
                    ⚠️ Bitte studiere das Regelwerk (§1–§11) nochmals gründlich, um Sanktionen im Dienst zu vermeiden.
                  </p>
                )}
              </div>

              <div className="pt-2 flex justify-center gap-3">
                <button
                  onClick={handleRestart}
                  className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Test wiederholen</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                >
                  Zum Regelwerk
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {!quizFinished && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-[#0a0c10]">
            <button
              onClick={onClose}
              className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition"
            >
              Abbrechen
            </button>

            {!isAnswerSubmitted ? (
              <button
                disabled={selectedOption === null}
                onClick={handleSubmitAnswer}
                className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition ${
                  selectedOption !== null
                    ? 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                Antwort prüfen
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              >
                <span>{currentQuestionIndex + 1 < QUIZ_QUESTIONS.length ? 'Nächste Frage' : 'Ergebnis anzeigen'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
