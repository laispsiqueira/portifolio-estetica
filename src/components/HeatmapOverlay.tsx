import { useEffect, useRef, useState } from 'react';
import { HeatmapPoint } from '../types/clinic';

export type HeatmapLayerMode = 'clicks' | 'moves' | 'both';

interface HeatmapOverlayProps {
  visible: boolean;
  points: HeatmapPoint[];
  mode: HeatmapLayerMode;
  showClickOrder: boolean;
  maxScrollDepth: number;
}

export function HeatmapOverlay({
  visible,
  points,
  mode,
  showClickOrder,
  maxScrollDepth,
}: HeatmapOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [docSize, setDocSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!visible) return;
    const measure = () => {
      setDocSize({
        width: Math.max(document.documentElement.scrollWidth, window.innerWidth),
        height: Math.max(document.documentElement.scrollHeight, window.innerHeight),
      });
    };
    measure();
    window.addEventListener('resize', measure);
    const interval = window.setInterval(measure, 900);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearInterval(interval);
    };
  }, [visible, points.length]);

  useEffect(() => {
    if (!visible || !canvasRef.current || docSize.width === 0 || docSize.height === 0) {
      return;
    }

    const canvas = canvasRef.current;
    const scale = 1; // Keep canvas crisp and light for tall pages
    canvas.width = Math.min(docSize.width * scale, 2400);
    canvas.height = Math.min(docSize.height * scale, 8000);
    const ratioX = canvas.width / docSize.width;
    const ratioY = canvas.height / docSize.height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Light veil so the thermal spots read cleanly against the warm linen-stone canvas
    ctx.fillStyle = 'rgba(43, 31, 35, 0.24)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const activePoints = points.filter((p) => {
      if (mode === 'clicks') return p.type === 'click';
      if (mode === 'moves') return p.type === 'move';
      return true;
    });

    // Draw radial thermal blotches using additive-like layering
    activePoints.forEach((pt) => {
      const x = pt.xRatio * docSize.width * ratioX;
      const y = pt.yRatio * docSize.height * ratioY;
      const radius = pt.type === 'click' ? 62 : 46;
      const grad = ctx.createRadialGradient(x, y, 2, x, y, radius);

      if (pt.type === 'click') {
        grad.addColorStop(0, 'rgba(196, 62, 42, 0.62)');
        grad.addColorStop(0.32, 'rgba(219, 132, 48, 0.44)');
        grad.addColorStop(0.65, 'rgba(92, 134, 102, 0.22)');
        grad.addColorStop(1, 'rgba(92, 134, 102, 0)');
      } else {
        grad.addColorStop(0, 'rgba(219, 152, 58, 0.24)');
        grad.addColorStop(0.55, 'rgba(89, 138, 109, 0.14)');
        grad.addColorStop(1, 'rgba(89, 138, 109, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw max scroll depth marker line
    if (maxScrollDepth > 0) {
      const lineY = (maxScrollDepth / 100) * canvas.height;
      ctx.save();
      ctx.strokeStyle = 'rgba(243, 236, 231, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(0, lineY);
      ctx.lineTo(canvas.width, lineY);
      ctx.stroke();

      ctx.fillStyle = 'rgba(43, 31, 35, 0.9)';
      ctx.fillRect(16, Math.max(8, lineY - 26), 196, 22);
      ctx.fillStyle = '#F3ECE7';
      ctx.font = '11px "IBM Plex Mono", monospace';
      ctx.fillText(`Rolagem máxima: ${maxScrollDepth}%`, 24, Math.max(23, lineY - 11));
      ctx.restore();
    }
  }, [visible, points, mode, docSize, maxScrollDepth]);

  if (!visible) return null;

  const clickPoints = points.filter((p) => p.type === 'click').slice(-25);

  return (
    <div
      data-heatmap-ignore="true"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-30 overflow-hidden"
      style={{ height: docSize.height || '100%' }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      {showClickOrder &&
        clickPoints.map((pt, idx) => (
          <div
            key={`${pt.timestamp}-${idx}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#2B1F23] text-[#F3ECE7] border border-[#F3ECE7]/80 font-mono text-[10px] tabular-nums flex items-center justify-center shadow-sm"
            style={{
              left: `${pt.xRatio * 100}%`,
              top: `${pt.yRatio * 100}%`,
            }}
          >
            {idx + 1}
          </div>
        ))}
    </div>
  );
}
