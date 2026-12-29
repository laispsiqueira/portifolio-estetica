import { ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_UNITS } from '../data/clinicData';

interface LocationsSectionProps {
  onWhatsAppOpen: (context: string) => void;
}

export function LocationsSection({ onWhatsAppOpen }: LocationsSectionProps) {
  const activeUnit = CLINIC_UNITS[0];

  const unitMessage = `Olá, equipe Clínica Alínea! Gostaria de verificar horários disponíveis para avaliação na ${activeUnit.name} (${activeUnit.address}).`;

  return (
    <section id="unidades" className="bg-[#E6DDD5] border-t border-[#BFAEA8]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="pb-8 border-b border-[#BFAEA8]">
          <div className="max-w-[54ch]">
            <p className="text-[13px] text-[#554448] mb-3">Localização</p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-[#2B1F23] font-medium">
              Um espaço pra te receber.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#554448]">
              Um lugar silencioso, com privacidade e estacionamento fácil, pensado para o
              seu conforto.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Architectural SVG map centered on Jardim Aquarius, São José dos Campos */}
          <div className="lg:col-span-7 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm overflow-hidden flex flex-col justify-between">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9.5]">
              <svg
                viewBox="0 0 760 440"
                role="img"
                aria-label="Mapa esquemático arquitetônico da unidade Jardim Aquarius em São José dos Campos"
                className="w-full h-full block"
              >
                {/* Background stone field */}
                <rect width="760" height="440" fill="#DDD1C9" />

                {/* Subtle urban blocks */}
                <g fill="#CFC0B7">
                  <rect x="65" y="75" width="120" height="72" rx="4" />
                  <rect x="215" y="80" width="130" height="65" rx="4" />
                  <rect x="425" y="75" width="135" height="68" rx="4" />
                  <rect x="590" y="90" width="110" height="65" rx="4" />
                  <rect x="80" y="255" width="115" height="75" rx="4" />
                  <rect x="235" y="265" width="120" height="64" rx="4" />
                  <rect x="420" y="260" width="132" height="72" rx="4" />
                  <rect x="585" y="255" width="115" height="68" rx="4" />
                </g>

                {/* Parks / Praça Ulisses Guimarães reference */}
                <g fill="#BCB4AA">
                  <path d="M210 172 Q245 148 292 170 L292 215 Q245 230 210 208 Z" />
                  <ellipse cx="555" cy="186" rx="44" ry="24" />
                </g>

                {/* Secondary avenue grid */}
                <g stroke="#ECE3DC" strokeWidth="7" strokeLinecap="round" fill="none">
                  <path d="M195 30 L215 410" />
                  <path d="M405 25 L385 415" />
                  <path d="M570 35 L580 410" />
                  <path d="M40 148 L720 156" />
                </g>

                {/* Main arterial roads */}
                <g stroke="#F5EEE8" strokeWidth="13" strokeLinecap="round" fill="none">
                  {/* Av. Cassiano Ricardo */}
                  <path d="M40 245 C220 220, 440 212, 720 205" />
                  {/* Via Dutra / Benedito Matarazzo edge */}
                  <path d="M40 388 Q380 360 720 340" />
                </g>

                {/* Dashed road center line on highway */}
                <path
                  d="M40 388 Q380 360 720 340"
                  stroke="#B5A49B"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  fill="none"
                />

                {/* Avenue typography */}
                <g fill="#5F4D52" fontSize="11" fontFamily="DM Sans, sans-serif">
                  <text x="95" y="256" transform="rotate(-5 95 256)">
                    Av. Cassiano Ricardo
                  </text>
                  <text x="458" y="142">
                    Av. Salmão
                  </text>
                  <text x="220" y="118">
                    Praça Ulisses Guimarães
                  </text>
                  <text x="515" y="366" transform="rotate(-3 515 366)">
                    Via Dutra · Av. B. Matarazzo
                  </text>
                </g>

                {/* Neighborhood label */}
                <g
                  fill="#7A6369"
                  fontSize="12"
                  fontWeight="500"
                  letterSpacing="2"
                  fontFamily="DM Sans, sans-serif"
                >
                  <text x="290" y="318">
                    JARDIM AQUARIUS
                  </text>
                </g>

                {/* Single focused unit pin */}
                <g transform={`translate(${activeUnit.mapPin.x}, ${activeUnit.mapPin.y})`}>
                  <circle r="34" fill="#5E3A47" opacity="0.18" />
                  <circle
                    r="14"
                    fill="#5E3A47"
                    stroke="#F3ECE7"
                    strokeWidth="2.5"
                  />
                  <circle r="4" fill="#F3ECE7" />
                  <g transform="translate(0, -28)">
                    <rect
                      x="-74"
                      y="-14"
                      width="148"
                      height="24"
                      rx="2"
                      fill="#2B1F23"
                    />
                    <text
                      textAnchor="middle"
                      y="2"
                      fill="#F3ECE7"
                      fontSize="11"
                      fontWeight="500"
                      fontFamily="DM Sans, sans-serif"
                    >
                      Alínea · Jardim Aquarius
                    </text>
                  </g>
                </g>
              </svg>
            </div>

            <div className="px-5 py-3 bg-[#D8CCC2] border-t border-[#BFAEA8] text-[12px] text-[#554448]">
              São José dos Campos, Zona Oeste
            </div>
          </div>

          {/* Single unit details card */}
          <div className="lg:col-span-5 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm p-6 md:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[12px] text-[#554448]">{activeUnit.cityState}</p>
              <h3 className="mt-2 font-display text-[32px] leading-[1.12] text-[#2B1F23] font-medium">
                {activeUnit.name}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#554448]">
                {activeUnit.atmosphere}
              </p>

              <div className="mt-6 pt-5 border-t border-[#BFAEA8] text-[14px]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8A6471] mt-1 shrink-0" strokeWidth={1.6} />
                  <div>
                    <p className="font-medium text-[#2B1F23]">{activeUnit.address}</p>
                    <p className="text-[#554448] text-[13px]">{activeUnit.complement}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#BFAEA8] flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(unitMessage, activeUnit.whatsappDigits)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onWhatsAppOpen(`Agendamento: ${activeUnit.name}`)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium text-[#F3ECE7] bg-[#2C624A] hover:bg-[#234F3C] rounded-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
                <span>Agendar</span>
              </a>

              <a
                href={activeUnit.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium text-[#2B1F23] border border-[#9E8A87] hover:border-[#2B1F23] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Ver rota</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
