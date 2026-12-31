import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { BagDrawer } from './components/BagDrawer';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationsSection } from './components/LocationsSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ProcedureDrawer } from './components/ProcedureDrawer';
import { QuizSection } from './components/QuizSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { CLINIC_UNITS, PROCEDURES } from './data/clinicData';
import { BagItem, Procedure } from './types/clinic';

const BAG_STORAGE_KEY = 'alinea_bag_v1';

function loadInitialBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as BagItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [bag, setBag] = useState<BagItem[]>(loadInitialBag);
  const [activeProcedure, setActiveProcedure] = useState<Procedure | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignora indisponibilidade de localStorage
    }
  }, [bag]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 2600);
  }, []);

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag]
  );

  const selectedUnit = CLINIC_UNITS[0];

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const addProcedureToBag = useCallback(
    (procedure: Procedure, quantity = 1) => {
      setBag((prev) => {
        const existing = prev.find((item) => item.procedureId === procedure.id);
        if (existing) {
          return prev.map((item) =>
            item.procedureId === procedure.id
              ? { ...item, quantity: Math.min(8, item.quantity + quantity) }
              : item
          );
        }
        return [...prev, { procedureId: procedure.id, quantity }];
      });
      showToast(`${procedure.name} adicionado à sacola`);
    },
    [showToast]
  );

  const addProcedureById = useCallback(
    (procedureId: string) => {
      const found = PROCEDURES.find((p) => p.id === procedureId);
      if (found) addProcedureToBag(found, 1);
    },
    [addProcedureToBag]
  );

  const inspectProcedureById = useCallback((procedureId: string) => {
    const found = PROCEDURES.find((p) => p.id === procedureId);
    if (found) {
      setActiveProcedure(found);
    }
  }, []);

  const handleInspectProcedure = useCallback((procedure: Procedure) => {
    setActiveProcedure(procedure);
  }, []);

  const handleUpdateQuantity = useCallback((procedureId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.procedureId === procedureId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((procedureId: string) => {
    setBag((prev) => prev.filter((item) => item.procedureId !== procedureId));
  }, []);

  const handleClearBag = useCallback(() => {
    setBag([]);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#E6DDD5] text-[#2B1F23]">
      <Header bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        <HeroSection
          onStartQuiz={() => scrollToSection('quiz')}
          onExploreCatalog={() => scrollToSection('catalogo')}
        />

        <BeforeAfterSection
          onInspectProcedure={inspectProcedureById}
          onAddProcedure={addProcedureById}
        />

        <PhilosophySection />

        <CatalogSection
          bag={bag}
          onInspectProcedure={handleInspectProcedure}
          onAddProcedure={(proc) => addProcedureToBag(proc, 1)}
        />

        <QuizSection
          selectedUnitName={selectedUnit.name}
          onAddProcedure={addProcedureById}
          onInspectProcedure={inspectProcedureById}
        />

        <LocationsSection />
      </main>

      <Footer />

      {/* Overlays & Drawers */}
      <ProcedureDrawer
        procedure={activeProcedure}
        selectedUnitName={selectedUnit.name}
        onClose={() => setActiveProcedure(null)}
        onAddWithQuantity={addProcedureToBag}
      />

      <BagDrawer
        isOpen={isBagOpen}
        bag={bag}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onClose={() => setIsBagOpen(false)}
      />

      {/* Discrete floating WhatsApp quick support */}
      <WhatsAppFloat selectedUnitName={selectedUnit.name} />

      {/* Quiet feedback toast when adding to bag */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-[#312328] text-[#EFE6E0] border border-[#5E3A47] text-[13px] rounded-sm shadow-lg inline-flex items-center gap-2 whitespace-nowrap max-w-[90vw] truncate animate-soft-reveal"
        >
          <Check className="w-4 h-4 text-[#CFAAB4] shrink-0" strokeWidth={2} />
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="ml-2 underline underline-offset-2 text-[#EFE6E0] hover:text-white shrink-0"
          >
            Ver sacola
          </button>
        </div>
      )}
    </div>
  );
}
