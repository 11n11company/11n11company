import React, { useEffect, useRef } from 'react';

// Approximate continent polygons as [lat, lon] rectangles/blobs in degrees for a crisp dotted 3D globe
const CONTINENT_MASKS: Array<[number, number, number, number]> = [
  // North America
  [48, -125, 22, 16],
  [54, -108, 18, 22],
  [40, -102, 14, 22],
  [36, -86, 12, 14],
  [26, -102, 8, 9],
  [18, -94, 7, 10],
  [63, -148, 8, 16],
  // Greenland
  [72, -42, 9, 16],
  // South America
  [4, -66, 10, 14],
  [-8, -56, 14, 18],
  [-22, -56, 14, 12],
  [-38, -66, 14, 7],
  // Europe
  [48, 10, 10, 16],
  [54, 22, 10, 16],
  [62, 18, 8, 14],
  [42, -4, 6, 8],
  [54, -2, 5, 5],
  // Africa
  [24, 10, 12, 24],
  [12, 20, 12, 26],
  [2, 24, 10, 18],
  [-12, 24, 12, 14],
  [-26, 24, 9, 10],
  [-19, 46, 6, 4],
  // Middle East & Asia
  [26, 46, 10, 12],
  [38, 44, 9, 14],
  [54, 62, 16, 36],
  [62, 105, 14, 48],
  [46, 98, 14, 34],
  [32, 92, 14, 26],
  [22, 78, 11, 10],
  [12, 78, 7, 5],
  [20, 104, 10, 10],
  [36, 138, 6, 6],
  [2, 114, 6, 14],
  // Australia
  [-25, 134, 12, 20],
];

function isLand(latDeg: number, lonDeg: number): boolean {
  for (let i = 0; i < CONTINENT_MASKS.length; i++) {
    const [cLat, cLon, rLat, rLon] = CONTINENT_MASKS[i];
    const dLat = (latDeg - cLat) / rLat;
    let rawDLon = lonDeg - cLon;
    if (rawDLon > 180) rawDLon -= 360;
    if (rawDLon < -180) rawDLon += 360;
    const dLon = rawDLon / rLon;
    // Slight organic edge noise
    const wave =
      Math.sin(latDeg * 0.28 + lonDeg * 0.19) * 0.16 +
      Math.cos(latDeg * 0.17 - lonDeg * 0.23) * 0.12;
    if (dLat * dLat + dLon * dLon < 1.0 + wave) {
      return true;
    }
  }
  return false;
}

interface GlobeDot {
  x: number;
  y: number;
  z: number;
  land: boolean;
}

function buildGlobeDots(): GlobeDot[] {
  const dots: GlobeDot[] = [];
  const latStep = 4.2;
  for (let lat = -76; lat <= 76; lat += latStep) {
    const latRad = (lat * Math.PI) / 180;
    const cosLat = Math.cos(latRad);
    const sinLat = Math.sin(latRad);
    const count = Math.max(8, Math.round(84 * cosLat));
    for (let i = 0; i < count; i++) {
      const lon = -180 + (360 * i) / count;
      const land = isLand(lat, lon);
      if (!land) continue;
      const lonRad = (lon * Math.PI) / 180;
      dots.push({
        x: cosLat * Math.sin(lonRad),
        y: sinLat,
        z: cosLat * Math.cos(lonRad),
        land,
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
    const cy = size / 2 - 6;
    const R = 166;
    const tiltX = -0.22; // Slight globe axis tilt
    const cosTilt = Math.cos(tiltX);
    const sinTilt = Math.sin(tiltX);

    // Orbital ring parameters
    const ringRx = 222;
    const ringRy = 66;
    const ringAngle = -0.34; // Diagonal tilt

    const drawOrbitHalf = (isFront: boolean, pulseAngle: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ringAngle);

      const start = isFront ? 0 : Math.PI;
      const end = isFront ? Math.PI : Math.PI * 2;

      // Soft outer red glow
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, start, end);
      ctx.strokeStyle = isFront ? 'rgba(237, 14, 31, 0.36)' : 'rgba(237, 14, 31, 0.22)';
      ctx.lineWidth = isFront ? 10 : 7;
      ctx.stroke();

      // Core bright ring
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, start, end);
      ctx.strokeStyle = isFront ? '#FF2939' : '#B80C18';
      ctx.lineWidth = isFront ? 2.6 : 2;
      ctx.stroke();

      // Moving energy dot along the ring
      const normPulse = ((pulseAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const pulseOnThisHalf = isFront ? normPulse <= Math.PI : normPulse > Math.PI;
      if (pulseOnThisHalf) {
        const px = ringRx * Math.cos(normPulse);
        const py = ringRy * Math.sin(normPulse);
        const glow = ctx.createRadialGradient(px, py, 0, px, py, 14);
        glow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        glow.addColorStop(0.3, 'rgba(237, 14, 31, 0.85)');
        glow.addColorStop(1, 'rgba(237, 14, 31, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    let rotation = 0.65; // Start showing Europe / Africa / Asia
    let pulse = 0.6;
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      // Floor drop shadow (soft dark + subtle red tint)
      const shadow = ctx.createRadialGradient(cx, cy + R + 34, 8, cx, cy + R + 34, 138);
      shadow.addColorStop(0, 'rgba(237, 14, 31, 0.24)');
      shadow.addColorStop(0.4, 'rgba(10, 10, 12, 0.14)');
      shadow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.save();
      ctx.translate(cx, cy + R + 34);
      ctx.scale(1, 0.24);
      ctx.translate(-cx, -(cy + R + 34));
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.arc(cx, cy + R + 34, 138, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Back half of glowing red orbital ring
      drawOrbitHalf(false, pulse);

      // Dark 3D Sphere with lighting + red bottom bounce glow
      const sphereGrad = ctx.createRadialGradient(cx - 58, cy - 64, 18, cx, cy, R);
      sphereGrad.addColorStop(0, '#3C3F47');
      sphereGrad.addColorStop(0.38, '#1B1C20');
      sphereGrad.addColorStop(0.78, '#0D0D10');
      sphereGrad.addColorStop(1, '#1A080A');

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Red rim reflection at bottom of sphere
      const rimGrad = ctx.createRadialGradient(cx, cy + R - 18, 8, cx, cy + R - 10, R * 0.92);
      rimGrad.addColorStop(0, 'rgba(237, 14, 31, 0.55)');
      rimGrad.addColorStop(0.45, 'rgba(237, 14, 31, 0.16)');
      rimGrad.addColorStop(1, 'rgba(237, 14, 31, 0)');
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = rimGrad;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Subtle rotated halftone continent dots
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);

      for (let i = 0; i < GLOBE_DOTS.length; i++) {
        const d = GLOBE_DOTS[i];
        // Rotate around Y axis
        const x1 = d.x * cosR + d.z * sinR;
        const z1 = -d.x * sinR + d.z * cosR;
        // Apply slight X tilt
        const y2 = d.y * cosTilt - z1 * sinTilt;
        const z2 = d.y * sinTilt + z1 * cosTilt;

        if (z2 <= 0) continue; // Hide back-facing dots

        const px = cx + x1 * R;
        const py = cy - y2 * R;
        const alpha = 0.22 + z2 * 0.72;
        const dotR = 0.95 + z2 * 0.85;

        ctx.fillStyle = `rgba(245, 246, 250, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Subtle crisp sphere edge highlight
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Front half of glowing red orbital ring
      drawOrbitHalf(true, pulse);

      rotation += 0.0045;
      pulse += 0.018;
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
