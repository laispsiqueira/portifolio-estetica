import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Plus, RotateCcw } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatCurrencyBRL,
  PROCEDURES,
  QUIZ_QUESTIONS,
  QUIZ_REASON_BY_COMPLAINT,
} from '../data/clinicData';
import { QuizRecommendation } from '../types/clinic';

interface QuizSectionProps {
  selectedUnitName: string;
  onStepCompleted: (stepIndex: number, optionLabel: string) => void;
  onQuizCompleted: (summary: string, recommendedIds: string[]) => void;
  onQuizReset: () => void;
  onAddProcedure: (procedureId: string) => void;
  onInspectProcedure: (procedureId: string) => void;
  onWhatsAppOpen: (context: string) => void;
}

export function QuizSection({
  selectedUnitName,
  onStepCompleted,
  onQuizCompleted,
  onQuizReset,
  onAddProcedure,
  onInspectProcedure,
  onWhatsAppOpen,
}: QuizSectionProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[step];

  const recommendations = useMemo<QuizRecommendation[]>(() => {
    if (!completed) return [];
    const scores: Record<string, number> = {};
    PROCEDURES.forEach((p) => {
      scores[p.id] = 0;
    });

    QUIZ_QUESTIONS.forEach((q) => {
      const selectedId = answers[q.id];
      const option = q.options.find((opt) => opt.id === selectedId);
      if (option) {
        Object.entries(option.weights).forEach(([procId, weight]) => {
          scores[procId] = (scores[procId] ?? 0) + weight;
        });
      }
    });

    const primaryComplaint = answers['queixa'] ?? 'vico';
    const sorted = [...PROCEDURES].sort((a, b) => (scores[b.id] ?? 0) - (scores[a.id] ?? 0));

    return sorted.slice(0, 3).map((procedure) => ({
      procedure,
      reason:
        QUIZ_REASON_BY_COMPLAINT[primaryComplaint]?.[procedure.id] ??
        'Selecionado pelo equilíbrio entre seu objetivo de naturalidade, conforto e região prioritária.',
    }));
  }, [answers, completed]);

  const handleSelectOption = (questionId: string, optionId: string, optionLabel: string) => {
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);
    onStepCompleted(step + 1, optionLabel);

    if (step < QUIZ_QUESTIONS.length - 1) {
      window.setTimeout(() => setStep((s) => s + 1), 160);
    } else {
      setCompleted(true);
      const complaintLabel =
        QUIZ_QUESTIONS[0].options.find((o) => o.id === nextAnswers.queixa)?.label ?? '';
      const computedScores: Record<string, number> = {};
      QUIZ_QUESTIONS.forEach((q) => {
        const opt = q.options.find((o) => o.id === nextAnswers[q.id]);
        if (opt) {
          Object.entries(opt.weights).forEach(([id, w]) => {
            computedScores[id] = (computedScores[id] ?? 0) + w;
          });
        }
      });
      const topIds = [...PROCEDURES]
        .sort((a, b) => (computedScores[b.id] ?? 0) - (computedScores[a.id] ?? 0))
        .slice(0, 3)
        .map((p) => p.id);
      onQuizCompleted(complaintLabel, topIds);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStep(0);
    setCompleted(false);
    onQuizReset();
  };

  const handleAddAllRecommended = () => {
    recommendations.forEach((rec) => onAddProcedure(rec.procedure.id));
  };

  const whatsappMessage = useMemo(() => {
    if (!completed) return '';
    const answerLines = QUIZ_QUESTIONS.map((q) => {
      const opt = q.options.find((o) => o.id === answers[q.id]);
      return `• ${opt?.label ?? 'Não informada'}`;
    }).join('\n');

    const recLines = recommendations
      .map(
        (rec) =>
          `• ${rec.procedure.name} (${formatCurrencyBRL(rec.procedure.price)})`
      )
      .join('\n');

    return [
      'Olá, equipe Clínica Alínea! Fiz o quiz "Qual o cuidado que combina mais comigo?" no site.',
      '',
      'Meu perfil:',
      answerLines,
      '',
      'Procedimentos sugeridos:',
      recLines,
      '',
      `Unidade de preferência: ${selectedUnitName}.`,
      'Gostaria de agendar uma avaliação natural.',
    ].join('\n');
  }, [answers, completed, recommendations, selectedUnitName]);

  const progressRatio = completed ? 100 : ((step + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section id="quiz" className="bg-[#D6C6C6] border-y border-[#BFAEA8]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left explanatory column */}
          <div className="lg:col-span-4">
            <p className="text-[13px] text-[#554448] mb-3">Diagnóstico orientativo</p>
            <h2 className="font-display text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.1] tracking-[-0.01em] text-[#2B1F23] font-medium">
              Qual o cuidado que combina mais comigo?
            </h2>
            <p className="mt-4 text-[15px] leading-[1.66] text-[#554448]">
              Quatro perguntas rápidas para cruzar sua queixa atual com os protocolos mais
              coerentes com o nosso jeito de trabalhar.
            </p>

            {/* Quiet progress hairline */}
            <div className="mt-8 pt-6 border-t border-[#BFAEA8]">
              <div className="flex items-center justify-between text-[12px] text-[#554448] mb-2">
                <span>{completed ? 'Resultado pronto' : currentQuestion.stepLabel}</span>
                <span className="font-mono tabular-nums">
                  {Math.round(progressRatio)}%
                </span>
              </div>
              <div className="w-full h-[2px] bg-[#BBA6A6] overflow-hidden">
                <div
                  className="h-full bg-[#5E3A47] transition-all duration-200 ease-out"
                  style={{ width: `${progressRatio}%` }}
                />
              </div>

              {completed && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 inline-flex items-center gap-2 text-[13px] text-[#2B1F23] border-b border-[#8A6471] hover:border-[#2B1F23] pb-0.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Refazer quiz</span>
                </button>
              )}
            </div>
          </div>

          {/* Right interactive card */}
          <div className="lg:col-span-8 bg-[#34242A] text-[#EFE6E0] border border-[#4D3840] rounded-sm p-6 md:p-10">
            {!completed ? (
              <div key={currentQuestion.id} className="animate-soft-reveal">
                <p className="text-[12px] font-mono text-[#C9B6BA] tabular-nums">
                  {currentQuestion.stepLabel}
                </p>
                <h3 className="mt-2 font-display text-[28px] md:text-[32px] leading-[1.18] text-[#EFE6E0] font-medium">
                  {currentQuestion.prompt}
                </h3>
                <p className="mt-2 text-[14px] text-[#C9B6BA]">{currentQuestion.helper}</p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentQuestion.options.map((opt) => {
                    const selected = answers[currentQuestion.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          handleSelectOption(currentQuestion.id, opt.id, opt.label)
                        }
                        className={`text-left p-5 rounded-sm border transition-colors duration-150 flex flex-col justify-between gap-2 min-h-[108px] ${
                          selected
                            ? 'bg-[#5E3A47] border-[#CFAAB4] text-[#F3ECE7]'
                            : 'bg-[#422F36] border-[#59414A] hover:border-[#B8939E] hover:bg-[#4E3740] text-[#EFE6E0]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[15px] font-medium leading-snug">
                            {opt.label}
                          </span>
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                              selected
                                ? 'bg-[#EFE6E0] border-[#EFE6E0] text-[#34242A]'
                                : 'border-[#8C7079]'
                            }`}
                          >
                            {selected && <Check className="w-2.5 h-2.5" strokeWidth={2.5} />}
                          </span>
                        </div>
                        <span
                          className={`text-[13px] leading-relaxed ${
                            selected ? 'text-[#EFE6E0]/90' : 'text-[#C9B6BA]'
                          }`}
                        >
                          {opt.detail}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 pt-5 border-t border-[#4D3840] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className="inline-flex items-center gap-2 text-[13px] text-[#C9B6BA] hover:text-[#EFE6E0] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
                    <span>Voltar</span>
                  </button>

                  {answers[currentQuestion.id] && step < QUIZ_QUESTIONS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => s + 1)}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#EFE6E0] hover:text-[#CFAAB4] transition-colors"
                    >
                      <span>Próxima pergunta</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="animate-soft-reveal">
                <p className="text-[12px] text-[#C9B6BA]">Curadoria alinhada ao seu perfil</p>
                <h3 className="mt-2 font-display text-[30px] leading-[1.15] text-[#EFE6E0] font-medium">
                  Três caminhos para começarmos a conversa.
                </h3>
                <p className="mt-2 text-[14px] text-[#C9B6BA]">
                  Estes protocolos respondem à sua queixa sem abrir mão de leveza. A
                  indicação final é sempre confirmada em avaliação presencial.
                </p>

                <div className="mt-7 divide-y divide-[#4D3840] border-y border-[#4D3840]">
                  {recommendations.map((rec, idx) => (
                    <div
                      key={rec.procedure.id}
                      className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex-1">
                        <div className="text-[12px] text-[#C9B6BA] flex flex-wrap items-center gap-2">
                          <span className="font-mono tabular-nums">
                            0{idx + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{rec.procedure.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {rec.procedure.durationMin} min
                          </span>
                        </div>
                        <h4 className="mt-1 text-[17px] font-medium text-[#EFE6E0]">
                          {rec.procedure.name}
                        </h4>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#C9B6BA] max-w-[54ch]">
                          {rec.reason}
                        </p>
                      </div>

                      <div className="flex flex-wrap md:flex-col items-center md:items-end justify-between gap-2.5 shrink-0">
                        <span className="font-mono tabular-nums text-[15px] font-medium text-[#EFE6E0]">
                          {formatCurrencyBRL(rec.procedure.price)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onInspectProcedure(rec.procedure.id)}
                            className="px-3 py-1.5 text-[12px] text-[#EFE6E0] border border-[#6A4F59] hover:border-[#EFE6E0] rounded-sm transition-colors whitespace-nowrap"
                          >
                            Detalhes
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddProcedure(rec.procedure.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#F3ECE7] bg-[#5E3A47] hover:bg-[#734857] rounded-sm transition-colors whitespace-nowrap"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={1.7} />
                            <span>Sacola</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onWhatsAppOpen('Resultado do Quiz')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-medium text-[#F3ECE7] bg-[#2C624A] hover:bg-[#234F3C] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
                    <span>Enviar resultado ao WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleAddAllRecommended}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-medium text-[#EFE6E0] border border-[#6A4F59] hover:border-[#EFE6E0] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.7} />
                    <span>Adicionar os 3 à sacola</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
