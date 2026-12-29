import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_PHONE_DISPLAY } from '../data/clinicData';

interface WhatsAppFloatProps {
  selectedUnitName: string;
  onWhatsAppOpen: (context: string) => void;
}

const QUICK_TOPICS = [
  {
    label: 'Quero agendar uma avaliação',
    context: 'Avaliação',
    text: 'Olá, equipe Clínica Alínea! Gostaria de agendar uma avaliação para conhecer os cuidados mais indicados para mim.',
  },
  {
    label: 'Tenho dúvidas sobre valores e sessões',
    context: 'Dúvida valores',
    text: 'Olá! Vi o catálogo da Clínica Alínea no site e gostaria de tirar uma dúvida sobre valores e número de sessões.',
  },
  {
    label: 'Qual o próximo horário disponível?',
    context: 'Disponibilidade',
    text: 'Olá! Gostaria de consultar o próximo horário disponível na unidade Jardim Aquarius.',
  },
];

export function WhatsAppFloat({ selectedUnitName, onWhatsAppOpen }: WhatsAppFloatProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      data-heatmap-ignore="true"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2.5"
    >
      {open && (
        <div className="w-[300px] sm:w-[320px] bg-[#E6DDD5] border border-[#BFAEA8] rounded-sm shadow-lg overflow-hidden animate-soft-reveal">
          <div className="px-4 py-3 bg-[#D8CCC2] border-b border-[#BFAEA8] flex items-center justify-between">
            <div>
              <p className="text-[14px] font-medium text-[#2B1F23]">Atendimento rápido</p>
              <p className="text-[12px] text-[#554448]">
                {CLINIC_PHONE_DISPLAY} · {selectedUnitName.replace('Unidade ', '')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar atalho do WhatsApp"
              className="p-1 text-[#554448] hover:text-[#2B1F23]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 flex flex-col gap-2">
            {QUICK_TOPICS.map((topic) => (
              <a
                key={topic.context}
                href={buildWhatsAppUrl(
                  `${topic.text}\n(Unidade de interesse: ${selectedUnitName})`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  onWhatsAppOpen(`Atalho flutuante: ${topic.context}`);
                  setOpen(false);
                }}
                className="px-3.5 py-2.5 text-[13px] text-[#2B1F23] bg-[#D8CCC2]/60 hover:bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm transition-colors text-left"
              >
                {topic.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Abrir atendimento rápido pelo WhatsApp"
        aria-expanded={open}
        className="inline-flex items-center gap-2.5 h-11 md:h-12 px-4 md:px-5 rounded-full bg-[#2C624A] hover:bg-[#234F3C] text-[#F3ECE7] shadow-md transition-colors duration-150 whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.8} />
        <span className="text-[13px] md:text-[14px] font-medium">WhatsApp</span>
      </button>
    </div>
  );
}
