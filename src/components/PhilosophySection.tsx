import { CLINIC_ASSETS, PHILOSOPHY_PILLARS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

export function PhilosophySection() {
  return (
    <section id="filosofia" className="bg-[#312328] text-[#EFE6E0] border-y border-[#4D3840]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Architectural suite photo */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="h-[320px] sm:h-[380px] lg:h-full lg:min-h-[460px] overflow-hidden bg-[#402D34] border border-[#4D3840] rounded-sm">
              <SafeImage
                src={CLINIC_ASSETS.suite}
                alt="Suíte de atendimento minimalista em tons areia, linho cru e pedra calcária sob luz natural"
                className="w-full h-full object-cover"
                fallbackTitle="Ambiente Alínea"
              />
            </div>
          </div>

          {/* Numbered editorial pillars */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between">
            <div>
              <p className="text-[13px] text-[#C9B6BA] mb-3 tracking-[0.01em]">
                Nossa filosofia
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-[#EFE6E0] font-medium">
                O cuidado é a maior beleza.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.68] text-[#C9B6BA] max-w-[58ch]">
                Cada protocolo nasce de uma conversa sobre o que realmente incomoda e
                sobre o que não vale a pena mexer. O retorno que mais ouvimos das
                pacientes não é “mudei”, é “descansei”.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#4D3840] border-y border-[#4D3840]">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-[12px] text-[#B8939E] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h3 className="text-[16px] font-medium text-[#EFE6E0]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-[14px] leading-[1.65] text-[#C9B6BA]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
