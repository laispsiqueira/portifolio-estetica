import { ArrowRight } from 'lucide-react';
import { CLINIC_ASSETS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onStartQuiz: () => void;
  onExploreCatalog: () => void;
}

export function HeroSection({ onStartQuiz, onExploreCatalog }: HeroSectionProps) {
  return (
    <section id="inicio" className="bg-[#E6DDD5]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left editorial copy column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.45rem)] leading-[1.08] tracking-[-0.015em] text-[#2B1F23] font-medium">
                Tratamentos estéticos que cuidam de dentro para fora, feitos para você.
              </h1>

              <p className="mt-6 text-[16px] leading-[1.68] text-[#554448] max-w-[44ch]">
                Queremos que você se olhe no espelho e goste do que vê, sem virar outra
                pessoa. Conversamos com calma sobre o que te incomoda, explicamos os
                valores desde o primeiro contato e cuidamos de você em etapas, no seu tempo.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-[14px] font-medium text-[#F3ECE7] bg-[#5E3A47] hover:bg-[#4A2D37] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Quero minha avaliação</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={onExploreCatalog}
                className="text-[14px] font-medium text-[#2B1F23] pb-1 border-b border-[#8A6471] hover:border-[#2B1F23] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Ver procedimentos e valores
              </button>
            </div>
          </div>

          {/* Right architectural sanctuary photograph */}
          <div className="lg:col-span-7">
            <div className="relative h-[320px] sm:h-[400px] lg:h-full lg:min-h-[470px] overflow-hidden bg-[#D8CCC2] border border-[#CBBAB4] rounded-sm">
              <SafeImage
                src={CLINIC_ASSETS.hero}
                alt="Recepção arquitetônica da Clínica Alínea em pedra travertino, paredes em tom areia e luz natural"
                className="w-full h-full object-cover"
                fallbackTitle="Clínica Alínea"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
