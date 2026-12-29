import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#resultados', label: 'Resultados' },
  { href: '#filosofia', label: 'Filosofia' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#unidades', label: 'Unidades' },
];

export function Header({ bagCount, onOpenBag }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#DFD4CC]/95 backdrop-blur-sm border-b border-[#BFAEA8]'
          : 'bg-[#DFD4CC] border-b border-[#CBBAB4]'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-display text-[26px] md:text-[30px] leading-none tracking-[-0.01em] text-[#2B1F23] whitespace-nowrap shrink-0"
        >
          Alínea
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-[14px] text-[#554448]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#2B1F23] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#5E3A47]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Sacola) + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-[#F3ECE7] bg-[#5E3A47] hover:bg-[#4A2D37] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
            aria-label={`Abrir sacola de procedimentos com ${bagCount} itens`}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
            <span>Sacola</span>
            {bagCount > 0 && (
              <span className="font-mono tabular-nums text-[12px] text-[#E6D5D8]">
                ({bagCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#2B1F23] border border-[#BFAEA8] rounded-sm"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navegação móvel"
          className="md:hidden bg-[#DFD4CC] border-t border-[#BFAEA8] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-[15px] text-[#2B1F23] border-b border-[#CBBAB4] last:border-b-0 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
