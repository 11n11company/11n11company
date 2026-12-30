import React, { useEffect, useRef } from 'react';

// Accurate simplified world continent polygons in [lon, lat] degrees
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [
    [-168, 66], [-162, 55], [-146, 61], [-134, 57], [-125, 49], [-124, 38],
    [-117, 32], [-109, 24], [-97, 22], [-88, 21], [-83, 15], [-78, 9],
    [-84, 10], [-88, 16], [-97, 16], [-98, 26], [-89, 30], [-82, 25],
    [-80, 32], [-74, 41], [-66, 45], [-60, 47], [-66, 54], [-78, 53],
    [-78, 62], [-95, 62], [-110, 68], [-135, 70], [-156, 71],
  ],
  // Greenland
  [
    [-52, 60], [-42, 61], [-22, 70], [-18, 81], [-45, 83], [-68, 76],
    [-58, 68],
  ],
  // South America
  [
    [-78, 9], [-68, 12], [-52, 4], [-35, -6], [-39, -15], [-43, -23],
    [-53, -34], [-65, -42], [-68, -54], [-74, -52], [-72, -36], [-71, -18],
    [-81, -5],
  ],
  // Europe (mainland)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [3, 51], [8, 54], [10, 58],
    [5, 60], [10, 64], [18, 69], [30, 70], [42, 67], [58, 68], [60, 55],
    [45, 48], [40, 43], [28, 41], [23, 37], [18, 40], [15, 44], [10, 43],
    [5, 43], [-5, 36],
  ],
  // UK & Ireland
  [
    [-6, 50], [2, 51], [1, 55], [-4, 58], [-8, 55], [-9, 52],
  ],
  // Africa
  [
    [-17, 15], [-16, 21], [-10, 31], [-5, 35], [10, 37], [12, 33], [25, 32],
    [33, 31], [37, 22], [43, 12], [51, 11], [41, -2], [40, -14], [35, -24],
    [28, -33], [18, -34], [14, -22], [12, -6], [9, 4], [2, 6], [-8, 5],
    [-15, 11],
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -13], [46, -15], [44, -20],
  ],
  // Asia (mainland)
  [
    [27, 41], [36, 36], [48, 30], [58, 25], [52, 16], [44, 13], [36, 28],
    [38, 38], [44, 42], [58, 55], [60, 68], [85, 72], [115, 73], [145, 70],
    [175, 66], [160, 56], [142, 54], [135, 44], [126, 38], [121, 31],
    [118, 23], [108, 19], [109, 12], [102, 12], [103, 2], [99, 14],
    [94, 17], [88, 22], [80, 14], [77, 8], [72, 20], [66, 25], [58, 26],
  ],
  // Japan
  [
    [130, 31], [135, 34], [141, 36], [145, 44], [140, 42], [136, 36],
  ],
  // Indonesia / Maritime SE Asia
  [
    [96, 5], [104, -6], [115, -8], [119, -4], [116, 4], [106, -1],
  ],
  // Australia
  [
    [114, -22], [122, -16], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [139, -36], [129, -32], [115, -34], [113, -26],
  ],
  // New Zealand
  [
    [167, -46], [174, -41], [178, -37], [173, -35], [170, -42],
  ],
];

function pointInPolygon(lon: number, lat: number, poly: Array<[number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(latDeg: number, lonDeg: number): boolean {
  for (let i = 0; i < CONTINENT_POLYGONS.length; i++) {
    if (pointInPolygon(lonDeg, latDeg, CONTINENT_POLYGONS[i])) return true;
  }
  return false;
}

interface GlobeDot {
  x: number;
  y: number;
  z: number;
}

function buildGlobeDots(): GlobeDot[] {
  const dots: GlobeDot[] = [];
  const latStep = 2.6;
  for (let lat = -68; lat <= 80; lat += latStep) {
    const latRad = (lat * Math.PI) / 180;
    const cosLat = Math.cos(latRad);
    const sinLat = Math.sin(latRad);
    const count = Math.max(12, Math.round(138 * cosLat));
    for (let i = 0; i < count; i++) {
      const lon = -180 + (360 * i) / count;
      if (!isLand(lat, lon)) continue;
      const lonRad = (lon * Math.PI) / 180;
      dots.push({
        x: cosLat * Math.sin(lonRad),
        y: sinLat,
        z: cosLat * Math.cos(lonRad),
      });
    }
  }
  return dots;
}

const GLOBE_DOTS = buildGlobeDots();

export const RotatingGlobe: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 500;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2 - 4;
    const R = 152;
    const tiltX = -0.22;
    const cosTilt = Math.cos(tiltX);
    const sinTilt = Math.sin(tiltX);

    // Seamless glowing red orbital ring parameters
    const ringRx = 204;
    const ringRy = 60;
    const ringAngle = -0.32;

    const drawOrbitHalf = (isFront: boolean, pulseAngle: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ringAngle);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const start = isFront ? -0.02 : Math.PI - 0.02;
      const end = isFront ? Math.PI + 0.02 : Math.PI * 2 + 0.02;

      // Soft outer silver-black ambient glow
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, start, end);
      ctx.strokeStyle = isFront ? 'rgba(10, 10, 12, 0.22)' : 'rgba(10, 10, 12, 0.12)';
      ctx.lineWidth = isFront ? 10 : 7;
      ctx.stroke();

      // Secondary inner halo
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, start, end);
      ctx.strokeStyle = isFront ? 'rgba(24, 24, 27, 0.5)' : 'rgba(82, 82, 91, 0.35)';
      ctx.lineWidth = isFront ? 4 : 2.5;
      ctx.stroke();

      // Crisp bright core ring
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, start, end);
      ctx.strokeStyle = isFront ? '#0A0A0C' : '#3F3F46';
      ctx.lineWidth = isFront ? 2 : 1.5;
      ctx.stroke();

      // Moving energy spark along the orbit
      const normPulse = ((pulseAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const pulseOnThisHalf = isFront ? normPulse <= Math.PI : normPulse > Math.PI;
      if (pulseOnThisHalf) {
        const px = ringRx * Math.cos(normPulse);
        const py = ringRy * Math.sin(normPulse);
        const glow = ctx.createRadialGradient(px, py, 0, px, py, 14);
        glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
        glow.addColorStop(0.35, 'rgba(147, 197, 253, 0.8)');
        glow.addColorStop(1, 'rgba(10, 10, 12, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    let rotation = 0.28; // Start centered on Europe / Africa / Middle East / Asia
    let pulse = 0.9;
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      // Soft floor drop shadow with subtle ocean-blue tint
      const shadow = ctx.createRadialGradient(cx, cy + R + 32, 6, cx, cy + R + 32, 128);
      shadow.addColorStop(0, 'rgba(15, 46, 115, 0.22)');
      shadow.addColorStop(0.45, 'rgba(10, 10, 12, 0.12)');
      shadow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.save();
      ctx.translate(cx, cy + R + 32);
      ctx.scale(1, 0.22);
      ctx.translate(-cx, -(cy + R + 32));
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.arc(cx, cy + R + 32, 128, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Soft outer atmospheric blue halo behind sphere
      const atmoGrad = ctx.createRadialGradient(cx, cy, R - 4, cx, cy, R + 18);
      atmoGrad.addColorStop(0, 'rgba(59, 130, 246, 0.22)');
      atmoGrad.addColorStop(0.6, 'rgba(59, 130, 246, 0.06)');
      atmoGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = atmoGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 18, 0, Math.PI * 2);
      ctx.fill();

      // Back half of orbital ring
      drawOrbitHalf(false, pulse);

      // Deep sapphire / royal ocean-blue 3D sphere with rich studio lighting
      const sphereGrad = ctx.createRadialGradient(
        cx - R * 0.36,
        cy - R * 0.38,
        R * 0.06,
        cx,
        cy,
        R
      );
      sphereGrad.addColorStop(0, '#3B82F6');
      sphereGrad.addColorStop(0.28, '#1D4ED8');
      sphereGrad.addColorStop(0.65, '#0F2E73');
      sphereGrad.addColorStop(1, '#07173B');

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Clip interior effects & continent dots
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // Subtle cool rim reflection at bottom of ocean sphere
      const rimGrad = ctx.createRadialGradient(
        cx + 8,
        cy + R - 10,
        6,
        cx + 4,
        cy + R - 12,
        R * 0.78
      );
      rimGrad.addColorStop(0, 'rgba(147, 197, 253, 0.28)');
      rimGrad.addColorStop(0.45, 'rgba(59, 130, 246, 0.10)');
      rimGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = rimGrad;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Soft upper-left cyan-white atmospheric rim sheen
      const sheenGrad = ctx.createRadialGradient(
        cx - R * 0.52,
        cy - R * 0.54,
        8,
        cx,
        cy,
        R
      );
      sheenGrad.addColorStop(0, 'rgba(191, 219, 254, 0.32)');
      sheenGrad.addColorStop(0.5, 'rgba(147, 197, 253, 0.06)');
      sheenGrad.addColorStop(1, 'rgba(147, 197, 253, 0)');
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Render crisp white halftone continent dots
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);

      for (let i = 0; i < GLOBE_DOTS.length; i++) {
        const d = GLOBE_DOTS[i];
        const x1 = d.x * cosR + d.z * sinR;
        const z1 = -d.x * sinR + d.z * cosR;
        const y2 = d.y * cosTilt - z1 * sinTilt;
        const z2 = d.y * sinTilt + z1 * cosTilt;

        if (z2 <= 0) continue;

        const px = cx + x1 * (R - 1);
        const py = cy - y2 * (R - 1);
        const alpha = 0.28 + z2 * 0.72;
        const dotR = 0.95 + z2 * 0.65;

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Subtle luminous sky-blue outline around sphere
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.35)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Front half of orbital ring
      drawOrbitHalf(true, pulse);

      rotation += 0.004;
      pulse += 0.016;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Rotating 3D global digital network"
      className={`w-full max-w-[440px] sm:max-w-[480px] aspect-square block select-none pointer-events-none ${className}`}
    />
  );
};
