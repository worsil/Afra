import {forwardRef, useEffect, useImperativeHandle, useRef} from 'react';
import {type ConfettiParticle, createConfettiBurst} from '../utils/newYear';

export interface CelebrationCanvasHandle {
  fireGrandBurst: (originX?: number, originY?: number) => void;
  launchLantern: (label: string) => void;
}

interface AmbientStar {
  x: number;
  y: number;
  r: number;
  alpha: number;
  driftY: number;
  phase: number;
  speed: number;
  hue: 'violet' | 'blue';
}

interface WishLantern {
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  alpha: number;
  phase: number;
  life: number;
  maxLife: number;
  color: string;
}

interface FireworkFlash {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  tint: string;
}

export const CelebrationCanvas = forwardRef<CelebrationCanvasHandle>(
  function CelebrationCanvas(_props, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<ConfettiParticle[]>([]);
    const starsRef = useRef<AmbientStar[]>([]);
    const lanternsRef = useRef<WishLantern[]>([]);
    const flashesRef = useRef<FireworkFlash[]>([]);
    const timeoutsRef = useRef<number[]>([]);
    const sizeRef = useRef({w: 1440, h: 900});

    const addParticles = (next: ConfettiParticle[]) => {
      const current = particlesRef.current;
      if (current.length > 760) {
        current.splice(0, current.length - 560);
      }
      current.push(...next);
    };

    const spawnFireworkBloom = (x: number, y: number, count: number, tint: string) => {
      flashesRef.current.push({
        x,
        y,
        radius: 8,
        maxRadius: 105 + Math.random() * 55,
        life: 0,
        maxLife: 32,
        tint,
      });
      addParticles(createConfettiBurst(x, y, count, 0, Math.PI * 2, 2.2, 7.8));
    };

    useImperativeHandle(ref, () => ({
      fireGrandBurst(originX?: number, originY?: number) {
        const {w, h} = sizeRef.current;
        const cx = originX ?? w * 0.5;
        const cy = originY ?? h * 0.55;

        // Wave 1: Primary fountain eruption directly out of the gift box / button
        addParticles(createConfettiBurst(cx, cy, 105, -Math.PI / 2, Math.PI * 0.85, 6.4, 15.2));
        flashesRef.current.push({
          x: cx,
          y: cy,
          radius: 14,
          maxRadius: 155,
          life: 0,
          maxLife: 28,
          tint: '167, 139, 250',
        });

        // Wave 2: Twin violet-blue side cannons
        const t1 = window.setTimeout(() => {
          const cur = sizeRef.current;
          addParticles(createConfettiBurst(cur.w * 0.08, cur.h * 0.72, 62, -Math.PI * 0.32, Math.PI * 0.34, 8, 16.5));
          addParticles(createConfettiBurst(cur.w * 0.92, cur.h * 0.72, 62, -Math.PI * 0.68, Math.PI * 0.34, 8, 16.5));
        }, 160);

        // Wave 3: Elevated sapphire & lavender blooms
        const t2 = window.setTimeout(() => {
          const cur = sizeRef.current;
          spawnFireworkBloom(cur.w * 0.27, cur.h * 0.26, 46, '96, 165, 250');
          spawnFireworkBloom(cur.w * 0.73, cur.h * 0.24, 46, '167, 139, 250');
        }, 420);

        // Wave 4: Soft crowning center bloom
        const t3 = window.setTimeout(() => {
          const cur = sizeRef.current;
          spawnFireworkBloom(cur.w * 0.5, cur.h * 0.19, 52, '147, 197, 253');
        }, 780);

        timeoutsRef.current.push(t1, t2, t3);
      },

      launchLantern() {
        const {w, h} = sizeRef.current;
        const startX = w * (0.28 + Math.random() * 0.44);
        const startY = h * 0.82;
        const color = Math.random() > 0.5 ? '#A78BFA' : '#60A5FA';

        lanternsRef.current.push({
          x: startX,
          y: startY,
          vx: (Math.random() - 0.5) * 0.45,
          vy: -(1.25 + Math.random() * 0.55),
          scale: 0.92 + Math.random() * 0.34,
          alpha: 0,
          phase: Math.random() * Math.PI * 2,
          life: 0,
          maxLife: 380,
          color,
        });

        addParticles(createConfettiBurst(startX, startY, 20, -Math.PI / 2, Math.PI * 1.1, 1.5, 4.4));
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;
        sizeRef.current = {w, h};
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const targetCount = Math.min(64, Math.max(26, Math.floor((w * h) / 23000)));
        const stars: AmbientStar[] = [];
        for (let i = 0; i < targetCount; i++) {
          stars.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.65 + Math.random() * 1.45,
            alpha: 0.16 + Math.random() * 0.44,
            driftY: -(0.04 + Math.random() * 0.11),
            phase: Math.random() * Math.PI * 2,
            speed: 0.008 + Math.random() * 0.015,
            hue: i % 2 === 0 ? 'violet' : 'blue',
          });
        }
        starsRef.current = stars;
      };

      resize();
      window.addEventListener('resize', resize);

      let rafId = 0;
      const render = () => {
        const {w, h} = sizeRef.current;
        ctx.clearRect(0, 0, w, h);

        // 1. Twinkling purple & blue stardust
        for (const star of starsRef.current) {
          if (!reducedMotion) {
            star.phase += star.speed;
            star.y += star.driftY;
            if (star.y < -6) {
              star.y = h + 6;
              star.x = Math.random() * w;
            }
          }
          const twinkle = 0.55 + Math.sin(star.phase) * 0.45;
          const rgb = star.hue === 'violet' ? '196, 181, 253' : '147, 197, 253';
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${(star.alpha * twinkle).toFixed(3)})`;
          ctx.fill();
        }

        // 2. Soft sapphire & violet radial flashes
        const flashes = flashesRef.current;
        for (let i = flashes.length - 1; i >= 0; i--) {
          const f = flashes[i];
          f.life += 1;
          if (f.life >= f.maxLife) {
            flashes.splice(i, 1);
            continue;
          }
          const progress = f.life / f.maxLife;
          const r = f.radius + (f.maxRadius - f.radius) * Math.pow(progress, 0.55);
          const alpha = (1 - progress) * 0.28;
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
          grad.addColorStop(0, `rgba(235, 240, 255, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(${f.tint}, ${(alpha * 0.5).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${f.tint}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3. Rising glowing purple/blue wish lanterns
        const lanterns = lanternsRef.current;
        for (let i = lanterns.length - 1; i >= 0; i--) {
          const l = lanterns[i];
          l.life += 1;
          l.phase += 0.025;
          l.x += l.vx + Math.sin(l.phase) * 0.25;
          l.y += l.vy;
          const fadeIn = Math.min(1, l.life / 24);
          const fadeOut = l.life > l.maxLife - 80 ? Math.max(0, (l.maxLife - l.life) / 80) : 1;
          l.alpha = fadeIn * fadeOut;

          if (l.life >= l.maxLife || l.y < -60) {
            lanterns.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.translate(l.x, l.y);
          ctx.scale(l.scale, l.scale);
          ctx.globalAlpha = l.alpha;

          const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 30);
          glow.addColorStop(0, 'rgba(241, 245, 255, 0.85)');
          glow.addColorStop(0.45, l.color === '#A78BFA' ? 'rgba(167, 139, 250, 0.34)' : 'rgba(96, 165, 250, 0.34)');
          glow.addColorStop(1, 'rgba(96, 165, 250, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, 30, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = l.color;
          ctx.beginPath();
          ctx.roundRect(-7, -10, 14, 18, [5, 5, 3, 3]);
          ctx.fill();

          ctx.fillStyle = '#F8FAFF';
          ctx.beginPath();
          ctx.arc(0, 3, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 4. Tumbling violet, lavender, sapphire & ice-silver confetti
        const particles = particlesRef.current;
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += 1;
          if (p.life >= p.maxLife || p.y > h + 50) {
            particles.splice(i, 1);
            continue;
          }

          p.flutterPhase += p.flutterSpeed;
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.x += p.vx + Math.sin(p.flutterPhase) * (p.shape === 'spark' ? 0.08 : 0.65);
          p.y += p.vy;
          p.rotation += p.rotationSpeed;
          p.tilt += p.tiltSpeed;

          const remaining = 1 - p.life / p.maxLife;
          const alpha = remaining < 0.28 ? remaining / 0.28 : 1;
          const tiltScale = Math.cos(p.tilt);
          const isGlinting = Math.abs(tiltScale) < 0.28;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.fillStyle = isGlinting ? p.shimmerColor : p.color;

          if (p.shape === 'spark') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * remaining, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'circle') {
            ctx.scale(1, Math.max(0.25, Math.abs(tiltScale)));
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'ribbon') {
            const rw = p.size * 0.42;
            const rh = p.size * p.aspect;
            ctx.scale(Math.max(0.2, Math.abs(tiltScale)), 1);
            ctx.fillRect(-rw / 2, -rh / 2, rw, rh);
          } else {
            const fw = p.size;
            const fh = p.size * p.aspect;
            ctx.scale(1, Math.max(0.2, Math.abs(tiltScale)));
            ctx.fillRect(-fw / 2, -fh / 2, fw, fh);
          }

          ctx.restore();
        }

        rafId = window.requestAnimationFrame(render);
      };

      rafId = window.requestAnimationFrame(render);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        timeoutsRef.current.forEach((id) => window.clearTimeout(id));
        timeoutsRef.current = [];
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        data-testid="celebration-canvas"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      />
    );
  },
);
