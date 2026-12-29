import { useEffect, useState } from 'react';
import { Clock, MessageCircle, Minus, Plus, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { buildWhatsAppUrl, formatCurrencyBRL } from '../data/clinicData';
import { Procedure } from '../types/clinic';
import { SafeImage } from './SafeImage';

interface ProcedureDrawerProps {
  procedure: Procedure | null;
  selectedUnitName: string;
  onClose: () => void;
  onAddWithQuantity: (procedure: Procedure, quantity: number) => void;
  onWhatsAppOpen: (context: string) => void;
}

export function ProcedureDrawer({
  procedure,
  selectedUnitName,
  onClose,
  onAddWithQuantity,
  onWhatsAppOpen,
}: ProcedureDrawerProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [procedure?.id]);

  useEffect(() => {
    if (!procedure) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [procedure, onClose]);

  if (!procedure) return null;

  const subtotal = procedure.price * quantity;
  const directWaMessage = [
    `Olá, equipe Clínica Alínea! Tenho interesse no procedimento:`,
    `• ${procedure.name} (${quantity}x · estimativa ${formatCurrencyBRL(subtotal)})`,
    `Unidade de preferência: ${selectedUnitName}.`,
    `Gostaria de saber mais detalhes e disponibilidade de avaliação.`,
  ].join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="procedure-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#2B1F23]/48 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-[560px] h-full bg-[#E6DDD5] border-l border-[#BFAEA8] flex flex-col animate-drawer-in">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#BFAEA8]">
          <div className="text-[12px] text-[#554448] flex items-center gap-2">
            <span>{procedure.categoryLabel}</span>
            {procedure.subtleTag && (
              <>
                <span aria-hidden="true">·</span>
                <span>{procedure.subtleTag}</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do procedimento"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#554448] hover:text-[#2B1F23] hover:bg-[#D8CCC2] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#D8CCC2]">
            <SafeImage
              src={procedure.image}
              alt={procedure.name}
              className={`w-full h-full object-cover ${procedure.imagePosition ?? 'object-center'}`}
              fallbackTitle={procedure.name}
            />
          </div>

          <h3
            id="procedure-drawer-title"
            className="mt-6 font-display text-[34px] leading-[1.12] text-[#2B1F23] font-medium"
          >
            {procedure.name}
          </h3>

          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono tabular-nums text-[22px] font-medium text-[#2B1F23]">
              {formatCurrencyBRL(procedure.price)}
            </span>
            <span className="text-[13px] text-[#554448]">{procedure.priceUnit}</span>
          </div>

          <p className="mt-5 text-[15px] leading-[1.68] text-[#554448]">
            {procedure.fullDescription}
          </p>

          {/* Compact specs strip */}
          <div className="mt-6 py-4 border-y border-[#BFAEA8] grid grid-cols-3 gap-4 text-[13px]">
            <div>
              <span className="flex items-center gap-1.5 text-[#6B585E] mb-1">
                <Clock className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Duração</span>
              </span>
              <span className="font-mono tabular-nums text-[#2B1F23]">
                {procedure.durationMin} min
              </span>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-[#6B585E] mb-1">
                <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Sessões</span>
              </span>
              <span className="text-[#2B1F23] leading-snug block">
                {procedure.sessionsRecommended}
              </span>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-[#6B585E] mb-1">
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Recuperação</span>
              </span>
              <span className="text-[#2B1F23] leading-snug block">
                {procedure.recovery}
              </span>
            </div>
          </div>

          {/* Indications */}
          <div className="mt-7">
            <h4 className="text-[13px] font-medium text-[#2B1F23] mb-3">
              Para quem costuma fazer sentido
            </h4>
            <ul className="space-y-2 text-[14px] text-[#554448]">
              {procedure.indications.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5">
                  <span className="text-[#8A6471]" aria-hidden="true">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Protocol steps */}
          <div className="mt-7">
            <h4 className="text-[13px] font-medium text-[#2B1F23] mb-3">
              Como funciona o atendimento
            </h4>
            <ol className="space-y-2.5 text-[14px] text-[#554448]">
              {procedure.steps.map((stepText, idx) => (
                <li key={stepText} className="flex items-baseline gap-3">
                  <span className="font-mono text-[12px] text-[#8A6471] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{stepText}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Post-care */}
          <div className="mt-7 pb-4">
            <h4 className="text-[13px] font-medium text-[#2B1F23] mb-3">
              Cuidados pós-procedimento
            </h4>
            <ul className="space-y-2 text-[14px] text-[#554448]">
              {procedure.postCare.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5">
                  <span className="text-[#8A6471]" aria-hidden="true">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky purchase/action footer */}
        <div className="px-6 py-5 bg-[#D8CCC2] border-t border-[#BFAEA8] flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center border border-[#B5A39D] rounded-sm bg-[#E6DDD5]">
              <button
                type="button"
                aria-label="Diminuir sessões"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 inline-flex items-center justify-center text-[#2B1F23] hover:bg-[#D8CCC2]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center font-mono tabular-nums text-[14px]">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Aumentar sessões"
                onClick={() => setQuantity((q) => Math.min(6, q + 1))}
                className="w-9 h-9 inline-flex items-center justify-center text-[#2B1F23] hover:bg-[#D8CCC2]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-right">
              <span className="block text-[11px] text-[#554448]">Estimativa</span>
              <span className="font-mono tabular-nums text-[17px] font-medium text-[#2B1F23]">
                {formatCurrencyBRL(subtotal)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onAddWithQuantity(procedure, quantity);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium text-[#F3ECE7] bg-[#5E3A47] hover:bg-[#4A2D37] rounded-sm transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" strokeWidth={1.7} />
              <span>Adicionar à sacola</span>
            </button>

            <a
              href={buildWhatsAppUrl(directWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onWhatsAppOpen(`Detalhe: ${procedure.name}`)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium text-[#2B1F23] border border-[#2C624A]/50 bg-[#E6DDD5] hover:bg-[#D4DDD6] rounded-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#2C624A]" strokeWidth={1.7} />
              <span>Dúvida no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
