import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroBackgroundProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

interface Particle {
  x: number;
  y: number;
  baseVx: number;
  baseVy: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: string;
  tier: 'bg' | 'node';
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
}

const NODE_COLORS = [
  '96, 165, 250',  // blue-400
  '129, 140, 248', // indigo-400
  '167, 139, 250', // violet-400
  '56, 189, 248',  // sky-400
  '203, 213, 225', // slate-300
];

function createParticles(width: number, height: number): Particle[] {
  const area = width * height;
  const nodeCount = Math.max(26, Math.min(64, Math.round(area / 16500)));
  const bgCount = Math.max(14, Math.min(34, Math.round(area / 32000)));
  const particles: Particle[] = [];

  for (let i = 0; i < bgCount; i++) {
    const speed = 0.08 + Math.random() * 0.14;
    const angle = Math.random() * Math.PI * 2;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      baseVx: Math.cos(angle) * speed,
      baseVy: Math.sin(angle) * speed,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 0.7 + Math.random() * 0.85,
      alpha: 0.14 + Math.random() * 0.22,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.008 + Math.random() * 0.015,
      color: NODE_COLORS[Math.floor(Math.random() * NODE_COLORS.length)],
      tier: 'bg',
    });
  }

  for (let i = 0; i < nodeCount; i++) {
    const speed = 0.14 + Math.random() * 0.26;
    const angle = Math.random() * Math.PI * 2;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      baseVx: Math.cos(angle) * speed,
      baseVy: Math.sin(angle) * speed,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.15 + Math.random() * 1.4,
      alpha: 0.28 + Math.random() * 0.34,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.012 + Math.random() * 0.02,
      color: NODE_COLORS[Math.floor(Math.random() * NODE_COLORS.length)],
      tier: 'node',
    });
  }

  return particles;
}

export function HeroBackground({ sectionRef }: HeroBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = section.clientWidth;
    let height = section.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = createParticles(width, height);
    const ripples: Ripple[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    };

    let isVisible = true;
    let rafId = 0;

    const resize = () => {
      const nextWidth = section.clientWidth;
      const nextHeight = section.clientHeight;
      if (nextWidth === 0 || nextHeight === 0) return;

      const prevWidth = width || nextWidth;
      const prevHeight = height || nextHeight;
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rescale existing particles smoothly when resizing; regenerate if area changed drastically
      if (Math.abs(nextWidth - prevWidth) > 220 || Math.abs(nextHeight - prevHeight) > 220) {
        particles = createParticles(width, height);
      } else {
        const scaleX = nextWidth / prevWidth;
        const scaleY = nextHeight / prevHeight;
        for (const p of particles) {
          p.x *= scaleX;
          p.y *= scaleY;
        }
      }
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly ramp pointer influence so entering/leaving feels organic
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.08;

      const linkDistance = width < 640 ? 96 : 126;
      const pointerRadius = width < 640 ? 120 : 175;
      const linkDistSq = linkDistance * linkDistance;
      const pointerRadiusSq = pointerRadius * pointerRadius;

      // Update expanding click/tap ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.radius += 4.2;
        ripple.opacity *= 0.945;

        if (ripple.radius >= ripple.maxRadius || ripple.opacity < 0.015) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(96, 165, 250, ${ripple.opacity * 0.36})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Move particles
      if (animate) {
        for (const p of particles) {
          p.twinklePhase += p.twinkleSpeed;

          // Subtle ripple push
          for (const ripple of ripples) {
            const rdx = p.x - ripple.x;
            const rdy = p.y - ripple.y;
            const rDist = Math.hypot(rdx, rdy);
            const band = Math.abs(rDist - ripple.radius);
            if (band < 28 && rDist > 0.001) {
              const push = (1 - band / 28) * ripple.opacity * 0.42;
              p.vx += (rdx / rDist) * push;
              p.vy += (rdy / rDist) * push;
            }
          }

          // Gentle magnetic drift toward cursor when nearby (keeps a soft breathing cushion)
          if (pointer.strength > 0.02) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < pointerRadiusSq && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const factor = (1 - dist / pointerRadius) * pointer.strength;
              if (dist > 44) {
                const pull = factor * (p.tier === 'node' ? 0.028 : 0.012);
                p.vx += (dx / dist) * pull;
                p.vy += (dy / dist) * pull;
              } else {
                const nudge = factor * 0.045;
                p.vx -= (dx / dist) * nudge;
                p.vy -= (dy / dist) * nudge;
              }
            }
          }

          // Relax velocity back toward base drift
          p.vx += (p.baseVx - p.vx) * 0.03;
          p.vy += (p.baseVy - p.vy) * 0.03;

          p.x += p.vx;
          p.y += p.vy;

          // Wrap softly around edges so density stays balanced
          const pad = 24;
          if (p.x < -pad) p.x = width + pad;
          else if (p.x > width + pad) p.x = -pad;
          if (p.y < -pad) p.y = height + pad;
          else if (p.y > height + pad) p.y = -pad;
        }
      }

      // Draw constellation connections between node-tier particles
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (a.tier !== 'node') continue;

        // Nearby particle-to-particle links
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          if (b.tier !== 'node') continue;

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= linkDistSq) continue;

          const dist = Math.sqrt(distSq);
          let lineAlpha = (1 - dist / linkDistance) * 0.14;

          // Brighten filaments near the cursor for subtle responsive depth
          if (pointer.strength > 0.05) {
            const mx = (a.x + b.x) * 0.5;
            const my = (a.y + b.y) * 0.5;
            const pDistSq = (mx - pointer.x) ** 2 + (my - pointer.y) ** 2;
            if (pDistSq < pointerRadiusSq) {
              const boost = (1 - Math.sqrt(pDistSq) / pointerRadius) * pointer.strength;
              lineAlpha += boost * 0.22;
            }
          }

          ctx.strokeStyle = `rgba(129, 140, 248, ${Math.min(lineAlpha, 0.38)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // Delicate cursor tether lines
        if (pointer.strength > 0.05) {
          const cdx = a.x - pointer.x;
          const cdy = a.y - pointer.y;
          const cDistSq = cdx * cdx + cdy * cdy;
          if (cDistSq < pointerRadiusSq) {
            const cDist = Math.sqrt(cDistSq);
            const tetherAlpha = (1 - cDist / pointerRadius) * 0.28 * pointer.strength;
            ctx.strokeStyle = `rgba(96, 165, 250, ${tetherAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles with soft twinkling halo on closer nodes
      for (const p of particles) {
        const twinkle = 0.72 + Math.sin(p.twinklePhase) * 0.28;
        let finalAlpha = p.alpha * twinkle;
        let finalRadius = p.radius;

        if (pointer.strength > 0.05) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerRadiusSq) {
            const proximity = (1 - Math.sqrt(distSq) / pointerRadius) * pointer.strength;
            finalAlpha = Math.min(0.9, finalAlpha + proximity * (p.tier === 'node' ? 0.38 : 0.16));
            finalRadius += proximity * (p.tier === 'node' ? 0.9 : 0.35);
          }
        }

        if (p.tier === 'node' && finalAlpha > 0.38) {
          ctx.fillStyle = `rgba(${p.color}, ${finalAlpha * 0.22})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, finalRadius * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${p.color}, ${finalAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, finalRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden) return;
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      window.cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        drawFrame(false);
        return;
      }
      if (isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = section.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = section.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 6,
        maxRadius: width < 640 ? 150 : 210,
        opacity: 0.9,
      });
      if (ripples.length > 4) {
        ripples.shift();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        startLoop();
      }
    };

    resize();
    startLoop();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(section);

    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    section.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      section.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [sectionRef, prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_96%_88%_at_50%_40%,#000_58%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_96%_88%_at_50%_40%,#000_58%,transparent_100%)]"
    >
      {/* Slowly Drifting Animated Gradient Mesh Lobes */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [-28, 48, -12, -28],
                y: [-16, 28, 12, -16],
                scale: [1, 1.12, 0.96, 1],
                opacity: [0.42, 0.56, 0.38, 0.42],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-36 left-[10%] h-[34rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.28)_0%,rgba(59,130,246,0.1)_42%,transparent_72%)] blur-2xl will-change-transform"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [30, -42, 18, 30],
                y: [12, -26, 22, 12],
                scale: [1.04, 0.94, 1.14, 1.04],
                opacity: [0.36, 0.5, 0.32, 0.36],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[6%] right-[6%] h-[32rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.24)_0%,rgba(99,102,241,0.09)_45%,transparent_74%)] blur-2xl will-change-transform"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 56, -34, 0],
                y: [18, -12, -22, 18],
                scale: [0.95, 1.08, 1, 0.95],
                opacity: [0.22, 0.34, 0.2, 0.22],
              }
        }
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[-8rem] left-[30%] h-[28rem] w-[42rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.18)_0%,rgba(79,70,229,0.08)_46%,transparent_74%)] blur-2xl will-change-transform"
      />

      {/* Interactive Constellation Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
