import { useCallback, useEffect, useRef, useState } from 'react';
import { TRACKED_SECTIONS } from '../data/clinicData';
import { JourneyEvent, JourneyEventType, JourneyStore } from '../types/clinic';

const STORAGE_KEY = 'alinea_journey_heatmap_v1';
const MAX_POINTS = 900;
const MAX_EVENTS = 140;
const SCROLL_BUCKETS_COUNT = 10;

function createEmptyStore(): JourneyStore {
  return {
    sessionStartedAt: Date.now(),
    points: [],
    events: [
      {
        id: `evt-${Date.now()}-init`,
        type: 'sessao_iniciada',
        label: 'Sessão iniciada',
        detail: 'Registro local ativo neste navegador',
        sectionId: 'inicio',
        timestamp: Date.now(),
      },
    ],
    sectionDwellMs: {
      inicio: 0,
      filosofia: 0,
      resultados: 0,
      quiz: 0,
      catalogo: 0,
      unidades: 0,
    },
    maxScrollDepth: 0,
    scrollBuckets: Array(SCROLL_BUCKETS_COUNT).fill(0),
    recordingEnabled: true,
  };
}

function loadStore(): JourneyStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyStore();
    const parsed = JSON.parse(raw) as Partial<JourneyStore>;
    if (!parsed || !Array.isArray(parsed.points) || !Array.isArray(parsed.events)) {
      return createEmptyStore();
    }
    return {
      sessionStartedAt: parsed.sessionStartedAt ?? Date.now(),
      points: parsed.points.slice(-MAX_POINTS),
      events: parsed.events.slice(-MAX_EVENTS),
      sectionDwellMs: {
        inicio: 0,
        filosofia: 0,
        resultados: 0,
        quiz: 0,
        catalogo: 0,
        unidades: 0,
        ...(parsed.sectionDwellMs ?? {}),
      },
      maxScrollDepth: parsed.maxScrollDepth ?? 0,
      scrollBuckets:
        Array.isArray(parsed.scrollBuckets) && parsed.scrollBuckets.length === SCROLL_BUCKETS_COUNT
          ? parsed.scrollBuckets
          : Array(SCROLL_BUCKETS_COUNT).fill(0),
      recordingEnabled: parsed.recordingEnabled ?? true,
    };
  } catch {
    return createEmptyStore();
  }
}

function getSectionAtY(pageY: number): string {
  for (let i = TRACKED_SECTIONS.length - 1; i >= 0; i -= 1) {
    const section = TRACKED_SECTIONS[i];
    const el = document.getElementById(section.id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (pageY >= top - 120) {
        return section.id;
      }
    }
  }
  return 'inicio';
}

function getScrollDepthPercent(): number {
  const docHeight = Math.max(document.documentElement.scrollHeight, 1);
  const viewBottom = window.scrollY + window.innerHeight;
  return Math.min(100, Math.max(0, Math.round((viewBottom / docHeight) * 100)));
}

export function useJourneyTracker(isPanelOpen: boolean) {
  const [store, setStore] = useState<JourneyStore>(() => loadStore());
  const activeSectionRef = useRef<string>('inicio');
  const seenSectionsRef = useRef<Set<string>>(new Set(['inicio']));
  const lastMoveRef = useRef<number>(0);
  const storeRef = useRef<JourneyStore>(store);
  storeRef.current = store;

  // Persist changes to localStorage smoothly
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignora erro de cota se o armazenamento local estiver indisponível
    }
  }, [store]);

  const trackEvent = useCallback(
    (type: JourneyEventType, label: string, detail?: string, sectionOverride?: string) => {
      setStore((prev) => {
        if (!prev.recordingEnabled) return prev;
        const event: JourneyEvent = {
          id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          type,
          label,
          detail,
          sectionId: sectionOverride ?? activeSectionRef.current,
          timestamp: Date.now(),
        };
        return {
          ...prev,
          events: [...prev.events.slice(-(MAX_EVENTS - 1)), event],
        };
      });
    },
    []
  );

  // Track clicks and throttled attention/move coordinates (ignoring clicks inside the hidden panel)
  useEffect(() => {
    const handlePointerClick = (e: MouseEvent) => {
      if (!storeRef.current.recordingEnabled) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-heatmap-ignore="true"]')) return;

      const docW = Math.max(document.documentElement.scrollWidth, 1);
      const docH = Math.max(document.documentElement.scrollHeight, 1);
      const xRatio = Math.min(1, Math.max(0, e.pageX / docW));
      const yRatio = Math.min(1, Math.max(0, e.pageY / docH));
      const sectionId = getSectionAtY(e.pageY);
      const interactive = target?.closest('button, a, input, select');
      const label = interactive
        ? (interactive.getAttribute('aria-label') || interactive.textContent || '').trim().slice(0, 42)
        : undefined;

      setStore((prev) => ({
        ...prev,
        points: [
          ...prev.points.slice(-(MAX_POINTS - 1)),
          {
            xRatio,
            yRatio,
            type: 'click',
            timestamp: Date.now(),
            sectionId,
            label: label || undefined,
          },
        ],
      }));
    };

    const handlePointerMove = (e: MouseEvent) => {
      if (!storeRef.current.recordingEnabled || isPanelOpen) return;
      const now = Date.now();
      if (now - lastMoveRef.current < 380) return;
      lastMoveRef.current = now;

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-heatmap-ignore="true"]')) return;

      const docW = Math.max(document.documentElement.scrollWidth, 1);
      const docH = Math.max(document.documentElement.scrollHeight, 1);
      const xRatio = Math.min(1, Math.max(0, e.pageX / docW));
      const yRatio = Math.min(1, Math.max(0, e.pageY / docH));
      const sectionId = getSectionAtY(e.pageY);

      setStore((prev) => ({
        ...prev,
        points: [
          ...prev.points.slice(-(MAX_POINTS - 1)),
          {
            xRatio,
            yRatio,
            type: 'move',
            timestamp: now,
            sectionId,
          },
        ],
      }));
    };

    const handleScroll = () => {
      if (!storeRef.current.recordingEnabled) return;
      const depth = getScrollDepthPercent();
      const bucketIdx = Math.min(
        SCROLL_BUCKETS_COUNT - 1,
        Math.floor((depth / 100) * SCROLL_BUCKETS_COUNT)
      );
      setStore((prev) => {
        const nextMax = Math.max(prev.maxScrollDepth, depth);
        const nextBuckets = [...prev.scrollBuckets];
        nextBuckets[bucketIdx] = (nextBuckets[bucketIdx] ?? 0) + 1;
        return {
          ...prev,
          maxScrollDepth: nextMax,
          scrollBuckets: nextBuckets,
        };
      });
    };

    document.addEventListener('click', handlePointerClick, true);
    document.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial scroll depth measurement
    handleScroll();

    return () => {
      document.removeEventListener('click', handlePointerClick, true);
      document.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isPanelOpen]);

  // Track visible section transitions & dwell time
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry?.target.id) {
          const nextId = bestEntry.target.id;
          activeSectionRef.current = nextId;
          if (!seenSectionsRef.current.has(nextId)) {
            seenSectionsRef.current.add(nextId);
            const meta = TRACKED_SECTIONS.find((s) => s.id === nextId);
            trackEvent(
              'secao_visualizada',
              `Visitou ${meta?.label ?? nextId}`,
              'Seção alcançada durante a navegação',
              nextId
            );
          }
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );

    TRACKED_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const interval = window.setInterval(() => {
      if (document.hidden || !storeRef.current.recordingEnabled) return;
      const sec = activeSectionRef.current;
      setStore((prev) => ({
        ...prev,
        sectionDwellMs: {
          ...prev.sectionDwellMs,
          [sec]: (prev.sectionDwellMs[sec] ?? 0) + 1000,
        },
      }));
    }, 1000);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, [trackEvent]);

  const toggleRecording = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      recordingEnabled: !prev.recordingEnabled,
    }));
  }, []);

  const clearData = useCallback(() => {
    seenSectionsRef.current = new Set([activeSectionRef.current]);
    setStore(createEmptyStore());
  }, []);

  const exportJson = useCallback(() => {
    const payload = JSON.stringify(storeRef.current, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clinica-alinea-jornada-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, []);

  return {
    store,
    trackEvent,
    toggleRecording,
    clearData,
    exportJson,
  };
}
