import { useMemo, useState } from 'react';
import { Download, Eye, EyeOff, Pause, Play, Trash2, X } from 'lucide-react';
import { TRACKED_SECTIONS } from '../data/clinicData';
import { JourneyStore } from '../types/clinic';
import { HeatmapLayerMode } from './HeatmapOverlay';

interface HeatmapPanelProps {
  isOpen: boolean;
  store: JourneyStore;
  overlayVisible: boolean;
  mode: HeatmapLayerMode;
  showClickOrder: boolean;
  onClose: () => void;
  onToggleOverlay: () => void;
  onModeChange: (mode: HeatmapLayerMode) => void;
  onToggleClickOrder: () => void;
  onToggleRecording: () => void;
  onExportJson: () => void;
  onClearData: () => void;
}

function formatDuration(ms: number): string {
  const totalSec = Math.round(ms / 1000);
  if (totalSec < 60) return `${totalSec}s`;
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}m ${sec.toString().padStart(2, '0')}s`;
}

function formatClock(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function HeatmapPanel({
  isOpen,
  store,
  overlayVisible,
  mode,
  showClickOrder,
  onClose,
  onToggleOverlay,
  onModeChange,
  onToggleClickOrder,
  onToggleRecording,
  onExportJson,
  onClearData,
}: HeatmapPanelProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  const clickCount = useMemo(
    () => store.points.filter((p) => p.type === 'click').length,
    [store.points]
  );
  const moveCount = useMemo(
    () => store.points.filter((p) => p.type === 'move').length,
    [store.points]
  );
  const totalDwellMs = useMemo(
    () => Object.values(store.sectionDwellMs).reduce((sum, v) => sum + v, 0),
    [store.sectionDwellMs]
  );
  const maxSectionDwell = useMemo(
    () => Math.max(1000, ...Object.values(store.sectionDwellMs)),
    [store.sectionDwellMs]
  );
  const maxScrollBucket = useMemo(
    () => Math.max(1, ...store.scrollBuckets),
    [store.scrollBuckets]
  );

  const orderedEvents = useMemo(
    () => [...store.events].reverse().slice(0, 40),
    [store.events]
  );

  if (!isOpen) return null;

  return (
    <aside
      data-heatmap-ignore="true"
      role="dialog"
      aria-label="Painel interno de mapa de calor e jornada"
      className="fixed top-0 right-0 z-50 h-full w-full max-w-[400px] bg-[#E6DDD5] border-l border-[#BFAEA8] shadow-xl flex flex-col animate-drawer-in"
    >
      {/* Header */}
      <div className="px-5 py-4 bg-[#D8CCC2] border-b border-[#BFAEA8] flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-[24px] leading-none text-[#2B1F23] font-medium">
            Jornada & Heat Map
          </h3>
          <p className="mt-1 text-[12px] text-[#554448]">
            Salvo apenas neste navegador · Ctrl+Shift+H
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar painel de jornada"
          className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#554448] hover:text-[#2B1F23] hover:bg-[#CBBAB4]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-6">
        {/* Overlay controls */}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={onToggleOverlay}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-medium rounded-sm transition-colors ${
              overlayVisible
                ? 'bg-[#2B1F23] text-[#F3ECE7]'
                : 'bg-[#5E3A47] text-[#F3ECE7] hover:bg-[#4A2D37]'
            }`}
          >
            {overlayVisible ? (
              <>
                <EyeOff className="w-4 h-4" />
                <span>Ocultar mapa de calor na página</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                <span>Exibir mapa de calor na página</span>
              </>
            )}
          </button>

          <div className="grid grid-cols-3 gap-1 p-1 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm">
            {(
              [
                { id: 'both', label: 'Ambos' },
                { id: 'clicks', label: 'Cliques' },
                { id: 'moves', label: 'Atenção' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onModeChange(item.id)}
                className={`py-1.5 text-[12px] rounded-sm transition-colors ${
                  mode === item.id
                    ? 'bg-[#E6DDD5] text-[#2B1F23] font-medium border border-[#BFAEA8]'
                    : 'text-[#554448] hover:text-[#2B1F23]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-[12px] text-[#2B1F23] px-1">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showClickOrder}
                onChange={onToggleClickOrder}
                className="accent-[#5E3A47]"
              />
              <span>Numerar sequência de cliques</span>
            </label>
            <button
              type="button"
              onClick={onToggleRecording}
              className="inline-flex items-center gap-1.5 text-[#554448] hover:text-[#2B1F23]"
            >
              {store.recordingEnabled ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pausar coleta</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Retomar</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Summary KPI grid */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#BFAEA8]">
          <div className="p-3 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm">
            <p className="text-[11px] text-[#554448]">Cliques registrados</p>
            <p className="mt-1 font-mono tabular-nums text-[20px] text-[#2B1F23] font-medium">
              {clickCount}
            </p>
          </div>
          <div className="p-3 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm">
            <p className="text-[11px] text-[#554448]">Pontos de atenção</p>
            <p className="mt-1 font-mono tabular-nums text-[20px] text-[#2B1F23] font-medium">
              {moveCount}
            </p>
          </div>
          <div className="p-3 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm">
            <p className="text-[11px] text-[#554448]">Rolagem máxima</p>
            <p className="mt-1 font-mono tabular-nums text-[20px] text-[#2B1F23] font-medium">
              {store.maxScrollDepth}%
            </p>
          </div>
          <div className="p-3 bg-[#D8CCC2] border border-[#BFAEA8] rounded-sm">
            <p className="text-[11px] text-[#554448]">Tempo ativo</p>
            <p className="mt-1 font-mono tabular-nums text-[20px] text-[#2B1F23] font-medium">
              {formatDuration(totalDwellMs)}
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-[11px] text-[#554448]">
          <span>Intensidade térmica</span>
          <div className="flex items-center gap-2">
            <span>Baixa</span>
            <span
              aria-hidden="true"
              className="w-24 h-2 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, rgba(92,134,102,0.55) 0%, rgba(219,152,58,0.75) 55%, rgba(196,62,42,0.92) 100%)',
              }}
            />
            <span>Alta</span>
          </div>
        </div>

        {/* Section dwell breakdown */}
        <div className="pt-4 border-t border-[#BFAEA8]">
          <p className="text-[13px] font-medium text-[#2B1F23] mb-3">
            Tempo por seção
          </p>
          <div className="space-y-2.5">
            {TRACKED_SECTIONS.map((sec) => {
              const ms = store.sectionDwellMs[sec.id] ?? 0;
              const pct = Math.min(100, Math.round((ms / maxSectionDwell) * 100));
              return (
                <div key={sec.id}>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="text-[#2B1F23]">{sec.label}</span>
                    <span className="font-mono tabular-nums text-[#554448]">
                      {formatDuration(ms)}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#CBBAB4] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#5E3A47] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scroll depth distribution */}
        <div className="pt-4 border-t border-[#BFAEA8]">
          <p className="text-[13px] font-medium text-[#2B1F23] mb-3">
            Densidade por faixa de rolagem
          </p>
          <div className="h-16 flex items-end gap-1">
            {store.scrollBuckets.map((val, idx) => {
              const h = Math.max(6, Math.round((val / maxScrollBucket) * 100));
              return (
                <div
                  key={idx}
                  title={`${idx * 10}%–${(idx + 1) * 10}%: ${val} registros`}
                  className="flex-1 bg-[#CBBAB4] rounded-t-[2px] flex items-end overflow-hidden"
                  style={{ height: '100%' }}
                >
                  <div
                    className="w-full bg-[#5E3A47]/85 transition-all duration-200"
                    style={{ height: val > 0 ? `${h}%` : '4%' }}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-1 flex justify-between text-[10px] font-mono text-[#6B585E] tabular-nums">
            <span>Topo</span>
            <span>50%</span>
            <span>Rodapé</span>
          </div>
        </div>

        {/* Chronological user journey timeline */}
        <div className="pt-4 border-t border-[#BFAEA8]">
          <p className="text-[13px] font-medium text-[#2B1F23] mb-3">
            Caminho recente ({store.events.length} ações)
          </p>
          {orderedEvents.length === 0 ? (
            <p className="text-[13px] text-[#554448]">
              Nenhuma ação registrada ainda. Navegue pela página para preencher a trilha.
            </p>
          ) : (
            <ol className="divide-y divide-[#CBBAB4] border-t border-[#CBBAB4]">
              {orderedEvents.map((evt) => (
                <li key={evt.id} className="py-2.5 flex flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-medium text-[#2B1F23] truncate">
                      {evt.label}
                    </span>
                    <span className="font-mono tabular-nums text-[11px] text-[#6B585E] shrink-0">
                      {formatClock(evt.timestamp)}
                    </span>
                  </div>
                  {evt.detail && (
                    <p className="text-[11px] text-[#554448] leading-snug">
                      {evt.detail}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      {/* Footer actions */}
      <div className="px-5 py-4 bg-[#D8CCC2] border-t border-[#BFAEA8] flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExportJson}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[12px] font-medium text-[#2B1F23] bg-[#E6DDD5] border border-[#BFAEA8] hover:border-[#2B1F23] rounded-sm transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar JSON</span>
          </button>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[12px] text-[#554448] bg-[#E6DDD5] border border-[#BFAEA8] hover:text-[#2B1F23] hover:border-[#2B1F23] rounded-sm transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Limpar</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClearData();
                setConfirmClear(false);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[12px] font-medium text-[#F3ECE7] bg-[#8C3B2B] hover:bg-[#732F22] rounded-sm transition-colors"
            >
              <span>Confirmar limpeza</span>
            </button>
          )}
        </div>
        <p className="text-[11px] text-[#6B585E] text-center">
          Estado da coleta: {store.recordingEnabled ? 'ativa' : 'pausada'} · Sem envio para servidores externos.
        </p>
      </div>
    </aside>
  );
}
