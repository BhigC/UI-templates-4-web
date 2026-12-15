import { useEffect, useRef } from 'react';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const PALETTE: [number, number, number][] = [
  [8, 9, 20],       // deep obsidian dot
  [54, 18, 178],    // deep electric indigo
  [92, 34, 240],    // vivid violet
  [112, 198, 255],  // bright cyan
  [214, 62, 184],   // hot magenta
  [255, 224, 92],   // warm yellow spark
];

export function DitherBanner() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spinRef = useRef({
    angle: 0.45,
    velocity: 0.011,
    dragging: false,
    lastX: 0,
    tiltY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let time = 0;

    // Offscreen low-res buffer for crisp ordered pixel-dither rendering
    const ditherCanvas = document.createElement('canvas');
    const ditherCtx = ditherCanvas.getContext('2d');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      // 4px logical pixel cells for iconic retro dither texture
      ditherCanvas.width = Math.max(64, Math.floor(rect.width / 4));
      ditherCanvas.height = Math.max(32, Math.floor(rect.height / 4));
    };

    resize();
    window.addEventListener('resize', resize);

    const drawChromeMedallion = (
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      angle: number,
      tiltY: number,
    ) => {
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const scaleX = Math.max(0.06, Math.abs(cosA));
      const facingFront = cosA >= 0;
      const rimThickness = radius * 0.24 * Math.abs(sinA);
      const rimDir = sinA >= 0 ? -1 : 1;

      context.save();
      context.translate(cx, cy + tiltY * 8);

      // Soft ambient drop shadow behind coin
      context.save();
      context.fillStyle = 'rgba(8, 6, 20, 0.42)';
      context.filter = 'blur(18px)';
      context.beginPath();
      context.ellipse(0, radius * 0.08, radius * Math.max(0.35, scaleX) + rimThickness * 0.4, radius * 0.96, 0, 0, Math.PI * 2);
      context.fill();
      context.restore();

      // Extruded metallic coin rim (3D cylinder edge)
      if (rimThickness > 1) {
        const steps = Math.max(6, Math.ceil(rimThickness / 1.5));
        for (let i = steps; i >= 1; i--) {
          const offset = (rimDir * rimThickness * i) / steps;
          const rimGrad = context.createLinearGradient(0, -radius, 0, radius);
          rimGrad.addColorStop(0, '#ffffff');
          rimGrad.addColorStop(0.22, '#2a2b36');
          rimGrad.addColorStop(0.45, '#f2eee4');
          rimGrad.addColorStop(0.68, '#16161d');
          rimGrad.addColorStop(0.86, '#cfd4ff');
          rimGrad.addColorStop(1, '#101016');

          context.beginPath();
          context.ellipse(offset, 0, radius * scaleX, radius, 0, 0, Math.PI * 2);
          context.fillStyle = rimGrad;
          context.fill();
        }
      }

      // Main metallic face
      context.save();
      context.beginPath();
      context.ellipse(0, 0, radius * scaleX, radius, 0, 0, Math.PI * 2);
      context.clip();

      const highlightShift = sinA * radius * 0.85;
      const faceGrad = context.createLinearGradient(
        -radius + highlightShift,
        -radius * 0.8,
        radius + highlightShift,
        radius * 0.9,
      );
      faceGrad.addColorStop(0, '#09090d');
      faceGrad.addColorStop(0.36, '#14151c');
      faceGrad.addColorStop(0.56, '#484b58');
      faceGrad.addColorStop(0.7, '#faf9f5');
      faceGrad.addColorStop(0.84, '#d9dce6');
      faceGrad.addColorStop(0.95, '#595b68');
      faceGrad.addColorStop(1, '#121218');

      context.fillStyle = faceGrad;
      context.fillRect(-radius * 1.2, -radius * 1.2, radius * 2.4, radius * 2.4);

      // Subtle violet/cyan environment reflection
      const envGrad = context.createRadialGradient(
        radius * 0.35 * scaleX,
        -radius * 0.35,
        radius * 0.05,
        0,
        0,
        radius * 1.15,
      );
      envGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
      envGrad.addColorStop(0.55, 'rgba(130, 170, 255, 0.08)');
      envGrad.addColorStop(1, 'rgba(214, 62, 184, 0.16)');
      context.fillStyle = envGrad;
      context.fillRect(-radius * 1.2, -radius * 1.2, radius * 2.4, radius * 2.4);

      // Embossed twin-arc emblem cutouts
      if (scaleX > 0.14) {
        const dir = facingFront ? 1 : -1;
        context.save();
        context.scale(scaleX * dir, 1);

        const drawEye = (ex: number, ey: number, w: number, h: number) => {
          // Outer chrome bevel
          context.beginPath();
          context.moveTo(ex - w, ey + h * 0.45);
          context.quadraticCurveTo(ex - w * 0.85, ey - h, ex, ey - h);
          context.quadraticCurveTo(ex + w * 0.85, ey - h, ex + w, ey + h * 0.45);
          context.quadraticCurveTo(ex, ey + h * 0.02, ex - w, ey + h * 0.45);
          context.closePath();

          const eyeGrad = context.createLinearGradient(ex - w, ey - h, ex + w, ey + h * 0.5);
          eyeGrad.addColorStop(0, '#07070c');
          eyeGrad.addColorStop(0.5, '#19142e');
          eyeGrad.addColorStop(1, '#7c3aed');
          context.fillStyle = eyeGrad;
          context.fill();

          context.lineWidth = Math.max(1.5, radius * 0.025);
          context.strokeStyle = 'rgba(255, 255, 255, 0.72)';
          context.stroke();
        };

        drawEye(radius * 0.06, -radius * 0.08, radius * 0.17, radius * 0.27);
        drawEye(radius * 0.43, -radius * 0.12, radius * 0.17, radius * 0.27);
        context.restore();
      }

      context.restore();

      // Specular outer rim stroke
      context.beginPath();
      context.ellipse(0, 0, radius * scaleX, radius, 0, 0, Math.PI * 2);
      context.lineWidth = Math.max(1.5, radius * 0.02);
      context.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      context.stroke();

      context.restore();
    };

    const render = () => {
      if (!ditherCtx) return;
      const dw = ditherCanvas.width;
      const dh = ditherCanvas.height;
      const img = ditherCtx.createImageData(dw, dh);
      const data = img.data;

      const t = time * 0.75;

      for (let y = 0; y < dh; y++) {
        const ny = y / dh;
        const bayerRow = BAYER_4X4[y & 3];
        for (let x = 0; x < dw; x++) {
          const nx = x / dw;

          // Layered wave plasma field
          const w1 = Math.sin(nx * 5.2 + t * 0.9 + Math.cos(ny * 3.4 - t * 0.6));
          const w2 = Math.cos((nx * 3.1 - ny * 4.4) * 1.4 - t * 0.7);
          const w3 = Math.sin(Math.hypot(nx - 0.5, ny - 0.5) * 7.2 - t * 1.1);
          const field = (w1 * 0.42 + w2 * 0.35 + w3 * 0.23 + 1) * 0.5; // 0..1

          // Map left-to-right color mood: cyan/indigo left -> magenta/yellow right
          const colorShift = field * 0.72 + nx * 0.28;
          const threshold = (bayerRow[x & 3] + 0.5) / 16;

          let colorIdx = 1;
          if (field < 0.16 && threshold > field * 5) {
            colorIdx = 0; // crisp dark pixel speckles
          } else if (colorShift < 0.36) {
            colorIdx = colorShift + (threshold - 0.5) * 0.24 > 0.24 ? 3 : 1;
          } else if (colorShift < 0.64) {
            colorIdx = colorShift + (threshold - 0.5) * 0.28 > 0.52 ? 4 : 2;
          } else if (colorShift < 0.84) {
            colorIdx = colorShift + (threshold - 0.5) * 0.24 > 0.76 ? 5 : 4;
          } else {
            colorIdx = threshold > 0.32 ? 5 : 4;
          }

          const [r, g, b] = PALETTE[colorIdx];
          const idx = (y * dw + x) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }

      ditherCtx.putImageData(img, 0, 0);

      // Upscale nearest-neighbor for crisp pixel-dither blocks
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(ditherCanvas, 0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;

      // Update coin physics
      const spin = spinRef.current;
      if (!spin.dragging) {
        spin.angle += spin.velocity;
        spin.velocity += (0.011 - spin.velocity) * 0.04;
        spin.tiltY *= 0.92;
      }

      const coinRadius = Math.min(canvas.width, canvas.height) * 0.33;
      drawChromeMedallion(
        ctx,
        canvas.width * 0.5,
        canvas.height * 0.5,
        coinRadius,
        spin.angle,
        spin.tiltY,
      );

      if (!prefersReducedMotion) {
        time += 0.016;
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    spinRef.current.dragging = true;
    spinRef.current.lastX = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    spinRef.current.tiltY = ny;

    if (spinRef.current.dragging) {
      const dx = e.clientX - spinRef.current.lastX;
      spinRef.current.lastX = e.clientX;
      spinRef.current.angle += dx * 0.018;
      spinRef.current.velocity = dx * 0.008;
    }
  };

  const handlePointerUp = () => {
    spinRef.current.dragging = false;
  };

  return (
    <div
      className="dither-banner"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Interactive pixel-dither canvas with spinning 3D chrome emblem"
    >
      <canvas ref={canvasRef} className="dither-banner__canvas" />
      <span className="dither-banner__hint">Drag to spin</span>
    </div>
  );
}
