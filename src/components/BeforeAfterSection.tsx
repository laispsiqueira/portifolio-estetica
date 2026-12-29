import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal, Plus } from 'lucide-react';
import { BEFORE_AFTER_CASES, PROCEDURES } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface BeforeAfterSectionProps {
  onCompareLogged: (caseTitle: string, position: number) => void;
  onCaseChanged: (caseTitle: string) => void;
  onInspectProcedure: (procedureId: string) => void;
  onAddProcedure: (procedureId: string) => void;
}

export function BeforeAfterSection({
  onCompareLogged,
  onCaseChanged,
  onInspectProcedure,
  onAddProcedure,
}: BeforeAfterSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPercent, setSliderPercent] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const currentCase = BEFORE_AFTER_CASES[activeIndex];
  const relatedProcedure = PROCEDURES.find((p) => p.id === currentCase.relatedProcedureId);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, Math.round(raw)));
    setSliderPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    onCompareLogged(currentCase.title, sliderPercent);
  };

  const selectCase = (idx: number) => {
    setActiveIndex(idx);
    setSliderPercent(50);
    onCaseChanged(BEFORE_AFTER_CASES[idx].title);
  };

  return (
    <section id="resultados" className="bg-[#D8CCC2] border-t border-[#BFAEA8]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 md:py-24">
        {/* Section header & interactive case tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#BFAEA8]">
          <div className="max-w-[54ch]">
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-[#2B1F23] font-medium">
              Nossas transformações
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#554448]">
              Arraste o controle sobre a imagem e compare a evolução. Tempo entre as fotos
              de 1 mês (do início ao fim do tratamento).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Selecionar estudo comparativo"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#CBBAB4] border border-[#B5A39D] rounded-sm self-start lg:self-auto"
          >
            {BEFORE_AFTER_CASES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => selectCase(idx)}
                  className={`px-3.5 py-2 text-[13px] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#5E3A47] text-[#F3ECE7] font-medium'
                      : 'text-[#2B1F23] hover:bg-[#DFD4CC]/60'
                  }`}
                >
                  {item.indexLabel}. {item.title.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overlapping interactive comparison grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#CBBAB4] border border-[#BFAEA8] select-none touch-none cursor-ew-resize"
            >
              {/* Base layer: DEPOIS */}
              <div className="absolute inset-0">
                <SafeImage
                  src={currentCase.image}
                  alt={`${currentCase.imageAlt}, estado depois ilustrativo`}
                  className="w-full h-full object-cover object-[50%_28%] pointer-events-none"
                  style={{ filter: currentCase.afterFilter }}
                  fallbackTitle={currentCase.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: currentCase.afterOverlayTint }}
                />
              </div>

              {/* Clipped top layer: ANTES */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
              >
                <SafeImage
                  src={currentCase.image}
                  alt={`${currentCase.imageAlt}, estado antes ilustrativo`}
                  className="w-full h-full object-cover object-[50%_28%] pointer-events-none"
                  style={{ filter: currentCase.beforeFilter }}
                  fallbackTitle={currentCase.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#2B1F23]/[0.06] pointer-events-none"
                />
              </div>

              {/* Subtle corner labels */}
              <span className="pointer-events-none absolute top-4 left-4 px-2.5 py-1 text-[12px] tracking-[0.02em] bg-[#2B1F23]/78 text-[#F3ECE7] rounded-sm">
                Antes
              </span>
              <span className="pointer-events-none absolute top-4 right-4 px-2.5 py-1 text-[12px] tracking-[0.02em] bg-[#E6DDD5]/92 text-[#2B1F23] rounded-sm">
                Depois
              </span>

              {/* Draggable hairline divider & stone knob */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-[#F3ECE7]"
                style={{ left: `${sliderPercent}%`, transform: 'translateX(-50%)' }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#E6DDD5] text-[#2B1F23] border border-[#5E3A47]/40 shadow-sm flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={1.7} />
                </div>
              </div>

              {/* Accessible keyboard range overlay */}
              <input
                type="range"
                min={4}
                max={96}
                value={sliderPercent}
                aria-label={`Comparador antes e depois para ${currentCase.title}`}
                onChange={(e) => setSliderPercent(Number(e.target.value))}
                onKeyUp={() => onCompareLogged(currentCase.title, sliderPercent)}
                onMouseUp={() => onCompareLogged(currentCase.title, sliderPercent)}
                className="slider-range-overlay absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#554448]">
              <span>
                Simulação óptica ilustrativa sobre o mesmo retrato para preservar o alinhamento.
              </span>
              <span className="font-mono tabular-nums text-[#2B1F23]">
                {sliderPercent}% Antes · {100 - sliderPercent}% Depois
              </span>
            </div>
          </div>

          {/* Case narrative panel */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#E6DDD5] border border-[#BFAEA8] rounded-sm p-6 md:p-8">
            <div>
              <div className="text-[12px] text-[#554448] flex flex-wrap items-center gap-2">
                <span className="font-mono tabular-nums">
                  Estudo {currentCase.indexLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentCase.timeframe}</span>
              </div>

              <h3 className="mt-3 font-display text-[30px] leading-[1.15] text-[#2B1F23] font-medium">
                {currentCase.title}
              </h3>

              <p className="mt-2 text-[13px] text-[#554448]">
                Queixa: <span className="text-[#2B1F23]">{currentCase.complaint}</span>
              </p>

              <p className="mt-5 text-[15px] leading-[1.66] text-[#554448]">
                {currentCase.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#CBBAB4]">
                <p className="text-[12px] text-[#554448] mb-3">Na prática</p>
                <ul className="space-y-2.5 text-[14px] text-[#2B1F23]">
                  {currentCase.observations.map((obs) => (
                    <li key={obs} className="flex items-baseline gap-2.5">
                      <span className="text-[#8A6471]" aria-hidden="true">
                        •
                      </span>
                      <span>{obs}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {relatedProcedure && (
              <div className="mt-8 pt-5 border-t border-[#CBBAB4] flex flex-col gap-3">
                <div className="text-[13px] text-[#554448] flex items-center justify-between gap-2">
                  <span>Protocolo relacionado</span>
                  <span className="font-mono tabular-nums text-[#2B1F23]">
                    R$ {relatedProcedure.price.toLocaleString('pt-BR')}
                  </span>
                </div>
                <p className="text-[15px] font-medium text-[#2B1F23]">
                  {relatedProcedure.name}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onAddProcedure(relatedProcedure.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium text-[#F3ECE7] bg-[#5E3A47] hover:bg-[#4A2D37] rounded-sm transition-colors duration-150 whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.7} />
                    <span>Adicionar à sacola</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectProcedure(relatedProcedure.id)}
                    className="px-4 py-2.5 text-[13px] font-medium text-[#2B1F23] border border-[#9E8A87] hover:border-[#2B1F23] rounded-sm transition-colors duration-150 whitespace-nowrap"
                  >
                    Ver detalhes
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
