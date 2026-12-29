import { CLINIC_PHONE_DISPLAY, CLINIC_UNITS } from '../data/clinicData';

interface FooterProps {
  onOpenHeatmapPanel: () => void;
}

export function Footer({ onOpenHeatmapPanel }: FooterProps) {
  return (
    <footer className="bg-[#2A1E22] text-[#EFE6E0] border-t border-[#433138]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <a
              href="#inicio"
              className="font-display text-[32px] leading-none text-[#EFE6E0]"
            >
              Alínea
            </a>
            <p className="mt-3 text-[14px] leading-relaxed text-[#C9B6BA] max-w-[34ch]">
              Estética facial e corporal, planejamento responsável e preservação da
              identidade.
            </p>
            <p className="mt-4 text-[13px] text-[#C9B6BA] font-mono tabular-nums">
              {CLINIC_PHONE_DISPLAY}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-medium text-[#EFE6E0] mb-3">Navegação</p>
            <ul className="space-y-2 text-[14px] text-[#C9B6BA]">
              <li>
                <a href="#resultados" className="hover:text-[#EFE6E0] transition-colors">
                  Resultados
                </a>
              </li>
              <li>
                <a href="#filosofia" className="hover:text-[#EFE6E0] transition-colors">
                  Filosofia
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-[#EFE6E0] transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#quiz" className="hover:text-[#EFE6E0] transition-colors">
                  Quiz
                </a>
              </li>
              <li>
                <a href="#unidades" className="hover:text-[#EFE6E0] transition-colors">
                  Unidades
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5">
            {CLINIC_UNITS.map((unit) => (
              <div key={unit.id}>
                <p className="text-[13px] font-medium text-[#EFE6E0] mb-2">
                  {unit.neighborhood}
                </p>
                <p className="text-[13px] leading-relaxed text-[#C9B6BA]">
                  {unit.address}
                  <br />
                  {unit.cityState}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#433138] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#A8959A]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>
              2026 Clínica Alínea · Marca, endereços e telefone fictícios para demonstração.
            </p>
            <span aria-hidden="true">·</span>
            <p>
              Site criado por{' '}
              <a
                href="https://simplifier.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC8CE] hover:text-[#EFE6E0] underline underline-offset-2 transition-colors"
              >
                Simplifier
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenHeatmapPanel}
            data-heatmap-ignore="true"
            className="text-left sm:text-right text-[#A8959A] hover:text-[#EFE6E0] transition-colors underline-offset-4 hover:underline"
            title="Atalho: Ctrl+Shift+H (ou Cmd+Shift+H)"
          >
            Painel interno
          </button>
        </div>
      </div>
    </footer>
  );
}
