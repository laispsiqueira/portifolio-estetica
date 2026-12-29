import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_UNITS,
  formatCurrencyBRL,
  PROCEDURES,
} from '../data/clinicData';
import { BagItem } from '../types/clinic';

interface BagDrawerProps {
  isOpen: boolean;
  bag: BagItem[];
  onUpdateQuantity: (procedureId: string, delta: number) => void;
  onRemoveItem: (procedureId: string) => void;
  onClearBag: () => void;
  onClose: () => void;
  onWhatsAppOpen: (context: string) => void;
  onMessageCopied: () => void;
}

export function BagDrawer({
  isOpen,
  bag,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onClose,
  onWhatsAppOpen,
  onMessageCopied,
}: BagDrawerProps) {
  const [patientName, setPatientName] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const enrichedItems = useMemo(() => {
    return bag
      .map((item) => {
        const procedure = PROCEDURES.find((p) => p.id === item.procedureId);
        if (!procedure) return null;
        return {
          ...item,
          procedure,
          lineTotal: procedure.price * item.quantity,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [bag]);

  const totalEstimate = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [enrichedItems]
  );

  const selectedUnit = CLINIC_UNITS[0];

  const whatsappMessage = useMemo(() => {
    const header = patientName.trim()
      ? `Olá, equipe Clínica Alínea! Meu nome é ${patientName.trim()}.`
      : 'Olá, equipe Clínica Alínea!';
    const lines = enrichedItems.map(
      (item) =>
        `• ${item.quantity}x ${item.procedure.name}: ${formatCurrencyBRL(item.lineTotal)}`
    );
    const parts = [
      header,
      '',
      'Montei minha sacola de interesse no site:',
      ...lines,
      '',
      `Estimativa de referência: ${formatCurrencyBRL(totalEstimate)}`,
      `Unidade: ${selectedUnit.name}`,
    ];
    if (notes.trim()) {
      parts.push(`Observações / disponibilidade: ${notes.trim()}`);
    }
    parts.push('', 'Gostaria de agendar minha avaliação presencial.');
    return parts.join('\n');
  }, [enrichedItems, notes, patientName, selectedUnit.name, totalEstimate]);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      onMessageCopied();
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      <div
        className="absolute inset-0 bg-[#2B1F23]/48 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[460px] h-full bg-[#E6DDD5] border-l border-[#BFAEA8] flex flex-col animate-drawer-in">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#BFAEA8] flex items-center justify-between">
          <div>
            <h3
              id="bag-drawer-title"
              className="font-display text-[26px] leading-none text-[#2B1F23] font-medium"
            >
              Sacola de cuidados
            </h3>
            <p className="mt-1 text-[12px] text-[#554448]">
              Monte sua lista com calma e fala com a gente no WhatsApp, sem compromisso nenhum.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#554448] hover:text-[#2B1F23] hover:bg-[#D8CCC2] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {enrichedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-7 h-7 text-[#6B585E] mb-3" strokeWidth={1.3} />
              <p className="font-display text-[24px] text-[#2B1F23]">
                Sua sacola está vazia.
              </p>
              <p className="mt-2 text-[14px] text-[#554448] max-w-[30ch]">
                Adicione procedimentos do catálogo ou faça o quiz para receber sugestões
                personalizadas.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 text-[13px] font-medium text-[#F3ECE7] bg-[#5E3A47] hover:bg-[#4A2D37] rounded-sm transition-colors"
              >
                Explorar procedimentos
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {/* Items */}
              <div className="divide-y divide-[#BFAEA8] border-b border-[#BFAEA8]">
                {enrichedItems.map(({ procedure, quantity, lineTotal }) => (
                  <div key={procedure.id} className="py-4 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[12px] text-[#6B585E]">
                          {procedure.categoryLabel}
                        </p>
                        <h4 className="text-[15px] font-medium text-[#2B1F23] leading-snug">
                          {procedure.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(procedure.id)}
                        aria-label={`Remover ${procedure.name}`}
                        className="p-1.5 text-[#6B585E] hover:text-[#2B1F23] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#BFAEA8] rounded-sm bg-[#D8CCC2]/70">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(procedure.id, -1)}
                          aria-label={`Diminuir quantidade de ${procedure.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#2B1F23] hover:bg-[#CBBAB4]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-mono tabular-nums text-[13px]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(procedure.id, 1)}
                          aria-label={`Aumentar quantidade de ${procedure.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#2B1F23] hover:bg-[#CBBAB4]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono tabular-nums text-[14px] font-medium text-[#2B1F23]">
                        {formatCurrencyBRL(lineTotal)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Single unit reference */}
              <div className="text-[13px] text-[#554448]">
                Atendimento em <span className="font-medium text-[#2B1F23]">{selectedUnit.name}</span>, São José dos Campos.
              </div>

              {/* Optional personalization */}
              <div className="flex flex-col gap-3">
                <div>
                  <label
                    htmlFor="bag-patient-name"
                    className="block text-[12px] text-[#554448] mb-1"
                  >
                    Seu nome (opcional)
                  </label>
                  <input
                    id="bag-patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Ex.: Fernanda Lima"
                    className="w-full px-3 py-2 text-[14px] bg-[#D8CCC2]/65 border border-[#BFAEA8] rounded-sm text-[#2B1F23] placeholder:text-[#6B585E] focus:border-[#5E3A47] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bag-patient-notes"
                    className="block text-[12px] text-[#554448] mb-1"
                  >
                    Preferência de período ou dúvida (opcional)
                  </label>
                  <textarea
                    id="bag-patient-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: prefiro manhãs às terças ou quintas"
                    className="w-full px-3 py-2 text-[14px] bg-[#D8CCC2]/65 border border-[#BFAEA8] rounded-sm text-[#2B1F23] placeholder:text-[#6B585E] focus:border-[#5E3A47] focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Formatted preview */}
              <div className="p-4 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] text-[#554448]">
                    Prévia da mensagem
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-[12px] text-[#2B1F23] hover:text-[#5E3A47]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2C624A]" />
                        <span>Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-[12px] leading-relaxed text-[#2B1F23]">
                  {whatsappMessage}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer totals & WhatsApp CTA */}
        {enrichedItems.length > 0 && (
          <div className="px-6 py-5 bg-[#D8CCC2] border-t border-[#BFAEA8] flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[13px] text-[#554448]">Estimativa de referência</span>
              <span className="font-mono tabular-nums text-[20px] font-medium text-[#2B1F23]">
                {formatCurrencyBRL(totalEstimate)}
              </span>
            </div>
            <p className="text-[12px] text-[#6B585E] leading-snug">
              Nenhum pagamento é realizado aqui. O envio abre sua conversa no WhatsApp com a
              lista organizada para agendamento.
            </p>

            <a
              href={buildWhatsAppUrl(whatsappMessage, selectedUnit.whatsappDigits)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onWhatsAppOpen(`Sacola (${enrichedItems.length} itens)`)}
              className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-[#F3ECE7] bg-[#2C624A] hover:bg-[#234F3C] rounded-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
              <span>Enviar sacola pelo WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClearBag}
              className="text-[12px] text-[#554448] hover:text-[#2B1F23] underline-offset-4 hover:underline self-center pt-1"
            >
              Limpar sacola
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
