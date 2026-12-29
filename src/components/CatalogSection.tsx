import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { CATEGORY_FILTERS, formatCurrencyBRL, PROCEDURES } from '../data/clinicData';
import { BagItem, Procedure, ProcedureCategory } from '../types/clinic';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  bag: BagItem[];
  onInspectProcedure: (procedure: Procedure) => void;
  onAddProcedure: (procedure: Procedure) => void;
  onFilterLogged: (categoryLabel: string) => void;
  onSearchLogged: (query: string) => void;
}

type SortKey = 'destaques' | 'menor-preco' | 'maior-preco' | 'duracao';

export function CatalogSection({
  bag,
  onInspectProcedure,
  onAddProcedure,
  onFilterLogged,
  onSearchLogged,
}: CatalogSectionProps) {
  const [category, setCategory] = useState<ProcedureCategory>('todos');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('destaques');

  const bagQuantityById = useMemo(() => {
    const map: Record<string, number> = {};
    bag.forEach((item) => {
      map[item.procedureId] = item.quantity;
    });
    return map;
  }, [bag]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PROCEDURES.filter((proc) => {
      if (category !== 'todos' && proc.category !== category) return false;
      if (!q) return true;
      return (
        proc.name.toLowerCase().includes(q) ||
        proc.shortDescription.toLowerCase().includes(q) ||
        proc.categoryLabel.toLowerCase().includes(q) ||
        proc.indications.some((ind) => ind.toLowerCase().includes(q))
      );
    });

    switch (sortBy) {
      case 'menor-preco':
        return [...list].sort((a, b) => a.price - b.price);
      case 'maior-preco':
        return [...list].sort((a, b) => b.price - a.price);
      case 'duracao':
        return [...list].sort((a, b) => a.durationMin - b.durationMin);
      default:
        return list;
    }
  }, [category, search, sortBy]);

  const handleCategoryChange = (next: ProcedureCategory, label: string) => {
    setCategory(next);
    onFilterLogged(label);
  };

  const handleSearchBlur = () => {
    const trimmed = search.trim();
    if (trimmed.length >= 2) {
      onSearchLogged(trimmed);
    }
  };

  return (
    <section id="catalogo" className="bg-[#E6DDD5]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 md:py-24">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#BFAEA8]">
          <div className="max-w-[54ch]">
            <p className="text-[13px] text-[#554448] mb-3">Catálogo de procedimentos</p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-[#2B1F23] font-medium">
              Cada cuidado, explicado sem letra miúda.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#554448]">
              Veja o que cada cuidado faz, quanto custa e quanto tempo leva até você sentir
              a diferença. Separe o que fizer sentido pra você e fala com a gente no
              WhatsApp.
            </p>
          </div>

          <p className="text-[13px] text-[#554448] font-mono tabular-nums whitespace-nowrap">
            {filtered.length} {filtered.length === 1 ? 'procedimento' : 'procedimentos'}
          </p>
        </div>

        {/* Filter bar: interactive tabs + search + sort */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrar procedimentos por categoria"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm"
          >
            {CATEGORY_FILTERS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(tab.id, tab.label)}
                  className={`px-3 py-1.5 text-[13px] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#5E3A47] text-[#F3ECE7] font-medium border border-[#5E3A47]'
                      : 'text-[#2B1F23] hover:bg-[#E6DDD5]/60 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6B585E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onBlur={handleSearchBlur}
                placeholder="Buscar queixa ou procedimento"
                aria-label="Buscar procedimentos no catálogo"
                className="w-full sm:w-[230px] pl-9 pr-8 py-2 text-[13px] bg-[#D8CCC2]/80 border border-[#BFAEA8] rounded-sm text-[#2B1F23] placeholder:text-[#6B585E] focus:border-[#5E3A47] focus:outline-none transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B585E] hover:text-[#2B1F23]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              aria-label="Ordenar procedimentos"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="py-2 px-3 text-[13px] bg-[#D8CCC2]/80 border border-[#BFAEA8] rounded-sm text-[#2B1F23] focus:border-[#5E3A47] focus:outline-none transition-colors"
            >
              <option value="destaques">Ordenar: Destaques</option>
              <option value="menor-preco">Menor valor</option>
              <option value="maior-preco">Maior valor</option>
              <option value="duracao">Menor duração</option>
            </select>
          </div>
        </div>

        {/* Uniform 3-column e-commerce grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm">
            <p className="font-display text-[26px] text-[#2B1F23]">
              Nenhum procedimento encontrado para “{search}”.
            </p>
            <p className="mt-2 text-[14px] text-[#554448]">
              Tente outro termo ou limpe os filtros para visualizar todos os cuidados.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('todos');
              }}
              className="mt-5 px-5 py-2.5 text-[13px] font-medium text-[#F3ECE7] bg-[#5E3A47] hover:bg-[#4A2D37] rounded-sm transition-colors"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {filtered.map((proc) => {
              const qtyInBag = bagQuantityById[proc.id] ?? 0;
              return (
                <article
                  key={proc.id}
                  className="group flex flex-col bg-[#D7C7C4] border border-[#B9A5A2] hover:border-[#9E8481] rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5"
                >
                  {/* Uniform 4:3 visual */}
                  <button
                    type="button"
                    onClick={() => onInspectProcedure(proc)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#CBBAB4] text-left focus-visible:outline-offset-[-2px]"
                    aria-label={`Abrir detalhes de ${proc.name}`}
                  >
                    <SafeImage
                      src={proc.image}
                      alt={proc.name}
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                        proc.imagePosition ?? 'object-center'
                      }`}
                      fallbackTitle={proc.name}
                    />
                  </button>

                  {/* Consistent field order & aligned price baseline */}
                  <div className="flex-1 p-5 flex flex-col">
                    <div className="text-[12px] text-[#554448] flex items-center gap-2">
                      <span>{proc.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {proc.durationMin} min
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectProcedure(proc)}
                      className="mt-2 text-left"
                    >
                      <h3 className="text-[17px] font-medium leading-snug text-[#2B1F23] group-hover:text-[#5E3A47] transition-colors">
                        {proc.name}
                      </h3>
                    </button>

                    <p className="mt-2 text-[14px] leading-[1.6] text-[#554448] flex-1">
                      {proc.shortDescription}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#BFAEA8] flex items-end justify-between gap-3">
                      <div className="flex flex-col">
                        <span className="font-mono tabular-nums text-[16px] font-medium text-[#2B1F23]">
                          {formatCurrencyBRL(proc.price)}
                        </span>
                        <span className="text-[12px] text-[#6B585E] leading-tight">
                          {proc.priceUnit}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onInspectProcedure(proc)}
                          className="px-3 py-2 text-[12px] text-[#2B1F23] border border-[#A9928F] hover:border-[#2B1F23] rounded-sm transition-colors whitespace-nowrap"
                        >
                          Detalhes
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddProcedure(proc)}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-medium rounded-sm transition-colors whitespace-nowrap ${
                            qtyInBag > 0
                              ? 'bg-[#E6DDD5] text-[#2B1F23] border border-[#5E3A47] hover:bg-[#EFE6E0]'
                              : 'bg-[#5E3A47] text-[#F3ECE7] hover:bg-[#4A2D37]'
                          }`}
                        >
                          {qtyInBag > 0 ? (
                            <>
                              <Check className="w-3.5 h-3.5" strokeWidth={2} />
                              <span className="tabular-nums">Na sacola ({qtyInBag})</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" strokeWidth={1.7} />
                              <span>Adicionar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-8 text-[12px] text-[#6B585E]">
          Os valores acima são referências para planejamento inicial e podem variar conforme
          avaliação médica presencial, quantidade de produto e plano combinado.
        </p>
      </div>
    </section>
  );
}
