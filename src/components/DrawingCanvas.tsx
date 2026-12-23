import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Trash2, Undo2 } from 'lucide-react';

interface DrawingCanvasProps {
  guideText: string;
  height?: number;
  enableCheck?: boolean;
  onCheckResult?: (passed: boolean, score: number) => void;
}

interface Point {
  x: number;
  y: number;
}

interface CheckFeedback {
  passed: boolean;
  score: number;
  message: string;
}

export const DrawingCanvas: React.FC<DrawingCanvasProps> = ({
  guideText,
  height = 190,
  enableCheck = true,
  onCheckResult
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const activeStrokeRef = useRef<Point[]>([]);
  const isDrawingRef = useRef(false);
  const [showGuide, setShowGuide] = useState(true);
  const [feedback, setFeedback] = useState<CheckFeedback | null>(null);

  useEffect(() => {
    setStrokes([]);
    activeStrokeRef.current = [];
    setFeedback(null);
  }, [guideText]);

  const fontSize =
    guideText.length <= 1 ? 110 : guideText.length <= 3 ? 68 : guideText.length <= 5 ? 48 : 34;

  const drawStrokesOnContext = (
    ctx: CanvasRenderingContext2D,
    allStrokes: Point[][],
    color: string,
    lineWidth: number
  ) => {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const pts of allStrokes) {
      if (pts.length === 0) continue;
      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x, pts[0].y, lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.stroke();
    }
  };

  const redraw = (allStrokes: Point[][], current: Point[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    // Center dashed crosshair
    ctx.save();
    ctx.strokeStyle = 'rgba(130, 130, 140, 0.35)';
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(rect.width / 2, 0);
    ctx.lineTo(rect.width / 2, rect.height);
    ctx.moveTo(0, rect.height / 2);
    ctx.lineTo(rect.width, rect.height / 2);
    ctx.stroke();
    ctx.restore();

    const style = getComputedStyle(document.documentElement);
    const inkColor = style.getPropertyValue('--text').trim() || '#1b1c1e';
    const combined = current.length > 0 ? [...allStrokes, current] : allStrokes;
    drawStrokesOnContext(ctx, combined, inkColor, 8);
    ctx.restore();
  };

  useEffect(() => {
    redraw(strokes, activeStrokeRef.current);
  }, [strokes, showGuide, guideText]);

  /**
   * Grades the user's handwritten Kana against an offscreen rendered template of `guideText`
   * using tolerant coverage + precision overlap (works 100% offline in the browser!).
   */
  const handleCheckWriting = () => {
    const canvas = canvasRef.current;
    if (!canvas || strokes.length === 0) return;

    const rect = canvas.getBoundingClientRect();
    const w = Math.max(120, Math.round(rect.width));
    const h = Math.max(120, Math.round(rect.height));

    // 1. Render target template (thick halo for forgiving handwriting tolerance)
    const refCanvas = document.createElement('canvas');
    refCanvas.width = w;
    refCanvas.height = h;
    const refCtx = refCanvas.getContext('2d');
    if (!refCtx) return;

    refCtx.font = `400 ${fontSize}px "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif`;
    refCtx.textAlign = 'center';
    refCtx.textBaseline = 'middle';
    refCtx.lineJoin = 'round';
    refCtx.lineWidth = 18;
    refCtx.strokeStyle = '#000';
    refCtx.fillStyle = '#000';
    refCtx.strokeText(guideText, w / 2, h / 2 + 2);
    refCtx.fillText(guideText, w / 2, h / 2 + 2);

    // 2. Render user's strokes with matching thickness
    const userCanvas = document.createElement('canvas');
    userCanvas.width = w;
    userCanvas.height = h;
    const userCtx = userCanvas.getContext('2d');
    if (!userCtx) return;
    drawStrokesOnContext(userCtx, strokes, '#000', 18);

    const refData = refCtx.getImageData(0, 0, w, h).data;
    const userData = userCtx.getImageData(0, 0, w, h).data;

    let refPixels = 0;
    let userPixels = 0;
    let overlapPixels = 0;

    for (let i = 3; i < refData.length; i += 4) {
      const rOn = refData[i] > 40;
      const uOn = userData[i] > 40;
      if (rOn) refPixels++;
      if (uOn) userPixels++;
      if (rOn && uOn) overlapPixels++;
    }

    if (refPixels === 0 || userPixels === 0) {
      setFeedback({ passed: false, score: 0, message: 'Draw the character on the pad first!' });
      return;
    }

    const coverage = overlapPixels / refPixels;
    const precision = overlapPixels / userPixels;
    // F1-like harmonic blend scaled for natural handwriting tolerance
    const rawF1 = coverage + precision > 0 ? (2 * coverage * precision) / (coverage + precision) : 0;
    const score = Math.min(100, Math.round(rawF1 * 125));
    const passed = score >= 58 && coverage >= 0.42 && precision >= 0.35;

    let message = '';
    if (passed && score >= 82) {
      message = `Excellent! Clean shape for ${guideText} (${score}% match).`;
    } else if (passed) {
      message = `Nice job! Recognizable ${guideText} (${score}% match).`;
    } else if (coverage < 0.42) {
      message = `Missing part of ${guideText} (${score}% match) — trace the full character!`;
    } else {
      message = `A bit off the shape (${score}% match) — try turning the guide on and tracing closely.`;
    }

    setFeedback({ passed, score, message });
    onCheckResult?.(passed, score);
  };

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setFeedback(null);
    activeStrokeRef.current = [getPoint(e)];
    redraw(strokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    activeStrokeRef.current = [...activeStrokeRef.current, getPoint(e)];
    redraw(strokes, activeStrokeRef.current);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (activeStrokeRef.current.length > 0) {
      const finished = activeStrokeRef.current;
      activeStrokeRef.current = [];
      setStrokes((prev) => [...prev, finished]);
    }
  };

  return (
    <div className="stack-sm">
      <div className="row-between">
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>
          Writing Pad ({strokes.length} {strokes.length === 1 ? 'stroke' : 'strokes'})
        </span>
        <div className="row" style={{ gap: 4 }}>
          <button className="btn btn-ghost" onClick={() => setShowGuide((v) => !v)} title="Toggle guide">
            {showGuide ? <Eye size={16} /> : <EyeOff size={16} />}
            {showGuide ? 'Hide Guide' : 'Show Guide'}
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setStrokes((s) => s.slice(0, -1));
              setFeedback(null);
            }}
            disabled={strokes.length === 0}
            title="Undo stroke"
          >
            <Undo2 size={16} />
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => {
              activeStrokeRef.current = [];
              setStrokes([]);
              setFeedback(null);
            }}
            disabled={strokes.length === 0}
            title="Clear canvas"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          height,
          borderRadius: 16,
          border: `1.5px solid ${
            feedback ? (feedback.passed ? 'var(--tertiary)' : 'var(--secondary)') : 'var(--border)'
          }`,
          background: 'var(--surface)',
          overflow: 'hidden',
          touchAction: 'none',
          userSelect: 'none'
        }}
      >
        {showGuide && (
          <div
            className="jp"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              fontSize,
              fontWeight: 400,
              color: 'var(--primary)',
              opacity: 0.16,
              pointerEvents: 'none',
              padding: '0 12px',
              textAlign: 'center'
            }}
          >
            {guideText}
          </div>
        )}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
        />
      </div>

      {enableCheck && (
        <div className="row-between">
          <button
            className="btn btn-primary"
            disabled={strokes.length === 0}
            onClick={handleCheckWriting}
          >
            <CheckCircle2 size={15} /> Check My Writing
          </button>
          {feedback && (
            <span
              className={`badge ${feedback.passed ? 'badge-tertiary' : 'badge-secondary'}`}
              style={{ fontSize: 12 }}
            >
              {feedback.passed ? '✅' : '✏️'} {feedback.message}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
