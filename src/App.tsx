import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { BagDrawer } from './components/BagDrawer';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeatmapLayerMode, HeatmapOverlay } from './components/HeatmapOverlay';
import { HeatmapPanel } from './components/HeatmapPanel';
import { HeroSection } from './components/HeroSection';
import { LocationsSection } from './components/LocationsSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ProcedureDrawer } from './components/ProcedureDrawer';
import { QuizSection } from './components/QuizSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { CLINIC_UNITS, PROCEDURES } from './data/clinicData';
import { useJourneyTracker } from './hooks/useJourneyTracker';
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

  // Hidden owner Heat Map & Journey panel state
  const [isHeatmapPanelOpen, setIsHeatmapPanelOpen] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [heatmapMode, setHeatmapMode] = useState<HeatmapLayerMode>('both');
  const [showClickOrder, setShowClickOrder] = useState(true);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { store, trackEvent, toggleRecording, clearData, exportJson } =
    useJourneyTracker(isHeatmapPanelOpen);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignora indisponibilidade de localStorage
    }
  }, [bag]);

  // Discrete keyboard shortcut Ctrl+Shift+H / Cmd+Shift+H to toggle the hidden owner panel
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setIsHeatmapPanelOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
      trackEvent(
        'adicionado_sacola',
        `Adicionou ${procedure.name}`,
        `Quantidade: ${quantity} · Estimativa unitária R$ ${procedure.price.toLocaleString('pt-BR')}`
      );
      showToast(`${procedure.name} adicionado à sacola`);
    },
    [showToast, trackEvent]
  );

  const addProcedureById = useCallback(
    (procedureId: string) => {
      const found = PROCEDURES.find((p) => p.id === procedureId);
      if (found) addProcedureToBag(found, 1);
    },
    [addProcedureToBag]
  );

  const inspectProcedureById = useCallback(
    (procedureId: string) => {
      const found = PROCEDURES.find((p) => p.id === procedureId);
      if (found) {
        setActiveProcedure(found);
        trackEvent('detalhe_procedimento', `Abriu ${found.name}`, found.categoryLabel);
      }
    },
    [trackEvent]
  );

  const handleInspectProcedure = useCallback(
    (procedure: Procedure) => {
      setActiveProcedure(procedure);
      trackEvent('detalhe_procedimento', `Abriu ${procedure.name}`, procedure.categoryLabel);
    },
    [trackEvent]
  );

  const handleUpdateQuantity = useCallback(
    (procedureId: string, delta: number) => {
      setBag((prev) =>
        prev
          .map((item) =>
            item.procedureId === procedureId
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
      const proc = PROCEDURES.find((p) => p.id === procedureId);
      if (proc) {
        trackEvent(
          'quantidade_alterada',
          `Ajustou quantidade de ${proc.name}`,
          delta > 0 ? '+1 sessão' : '-1 sessão'
        );
      }
    },
    [trackEvent]
  );

  const handleRemoveItem = useCallback(
    (procedureId: string) => {
      setBag((prev) => prev.filter((item) => item.procedureId !== procedureId));
      const proc = PROCEDURES.find((p) => p.id === procedureId);
      if (proc) {
        trackEvent('removido_sacola', `Removeu ${proc.name}`);
      }
    },
    [trackEvent]
  );

  const handleClearBag = useCallback(() => {
    setBag([]);
    trackEvent('removido_sacola', 'Esvaziou a sacola');
  }, [trackEvent]);

  const handleWhatsAppOpen = useCallback(
    (context: string) => {
      trackEvent('whatsapp_aberto', 'Iniciou conversa no WhatsApp', context);
    },
    [trackEvent]
  );

  return (
    <div className="relative min-h-screen bg-[#E6DDD5] text-[#2B1F23]">
      <Header bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        <HeroSection
          onStartQuiz={() => scrollToSection('quiz')}
          onExploreCatalog={() => scrollToSection('catalogo')}
        />

        <BeforeAfterSection
          onCompareLogged={(caseTitle, position) =>
            trackEvent(
              'comparador_usado',
              `Comparou ${caseTitle}`,
              `Posição do slider: ${position}% antes / ${100 - position}% depois`
            )
          }
          onCaseChanged={(caseTitle) =>
            trackEvent('caso_trocado', `Abriu estudo ${caseTitle}`)
          }
          onInspectProcedure={inspectProcedureById}
          onAddProcedure={addProcedureById}
        />

        <PhilosophySection />

        <CatalogSection
          bag={bag}
          onInspectProcedure={handleInspectProcedure}
          onAddProcedure={(proc) => addProcedureToBag(proc, 1)}
          onFilterLogged={(categoryLabel) =>
            trackEvent('filtro_catalogo', `Filtrou catálogo: ${categoryLabel}`)
          }
          onSearchLogged={(query) =>
            trackEvent('busca_catalogo', `Buscou "${query}" no catálogo`)
          }
        />

        <QuizSection
          selectedUnitName={selectedUnit.name}
          onStepCompleted={(stepIndex, optionLabel) =>
            trackEvent('quiz_etapa', `Quiz · etapa ${stepIndex}`, optionLabel)
          }
          onQuizCompleted={(summary, recommendedIds) =>
            trackEvent(
              'quiz_concluido',
              'Concluiu o quiz de cuidados',
              `${summary} → ${recommendedIds.length} sugestões`
            )
          }
          onQuizReset={() => trackEvent('quiz_reiniciado', 'Reiniciou o quiz')}
          onAddProcedure={addProcedureById}
          onInspectProcedure={inspectProcedureById}
          onWhatsAppOpen={handleWhatsAppOpen}
        />

        <LocationsSection onWhatsAppOpen={handleWhatsAppOpen} />
      </main>

      <Footer onOpenHeatmapPanel={() => setIsHeatmapPanelOpen(true)} />

      {/* Overlays & Drawers */}
      <ProcedureDrawer
        procedure={activeProcedure}
        selectedUnitName={selectedUnit.name}
        onClose={() => setActiveProcedure(null)}
        onAddWithQuantity={addProcedureToBag}
        onWhatsAppOpen={handleWhatsAppOpen}
      />

      <BagDrawer
        isOpen={isBagOpen}
        bag={bag}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onClose={() => setIsBagOpen(false)}
        onWhatsAppOpen={handleWhatsAppOpen}
        onMessageCopied={() =>
          trackEvent('mensagem_copiada', 'Copiou resumo da sacola para WhatsApp')
        }
      />

      {/* Discrete floating WhatsApp quick support */}
      {!isHeatmapPanelOpen && (
        <WhatsAppFloat
          selectedUnitName={selectedUnit.name}
          onWhatsAppOpen={handleWhatsAppOpen}
        />
      )}

      {/* Hidden owner Heat Map Canvas Overlay & Panel */}
      <HeatmapOverlay
        visible={overlayVisible}
        points={store.points}
        mode={heatmapMode}
        showClickOrder={showClickOrder}
        maxScrollDepth={store.maxScrollDepth}
      />

      <HeatmapPanel
        isOpen={isHeatmapPanelOpen}
        store={store}
        overlayVisible={overlayVisible}
        mode={heatmapMode}
        showClickOrder={showClickOrder}
        onClose={() => setIsHeatmapPanelOpen(false)}
        onToggleOverlay={() => setOverlayVisible((v) => !v)}
        onModeChange={setHeatmapMode}
        onToggleClickOrder={() => setShowClickOrder((v) => !v)}
        onToggleRecording={toggleRecording}
        onExportJson={exportJson}
        onClearData={clearData}
      />

      {/* Quiet feedback toast when adding to bag */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          data-heatmap-ignore="true"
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
