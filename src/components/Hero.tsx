import { useEffect, useRef } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  size: number; alpha: number;
  color: [number, number, number];
}

function initParticle(w: number, h: number): Particle {
  const r = Math.random();
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    size: Math.random() * 1.6 + 0.3,
    alpha: Math.random() * 0.7 + 0.15,
    color:
      r < 0.28 ? [139, 92, 246] :
      r < 0.52 ? [34, 211, 238] :
      r < 0.66 ? [167, 139, 250] :
      [248, 250, 252],
  };
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const text = useTypewriter();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    let w = 0, h = 0;
    let particles: Particle[] = [];
    let raf: number;

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: 90 }, () => initParticle(w, h));
    };

    const onMouse = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          p.vx -= (dx / dist) * force * 0.04;
          p.vy -= (dy / dist) * force * 0.04;
        }

        p.x += p.vx;
        p.y += p.vy;

        p.vx *= 0.99;
        p.vy *= 0.99;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        const [r, g, b] = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${p.alpha})`;
        ctx.fill();
      }

      const maxDist = 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouse, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <section className="hero" id="home">
      <canvas id="hero-canvas" ref={canvasRef} />
      <div className="hero-gradient" />

      <div className="container hero-container">
        <div className="hero-badge">
          <span className="badge-ping" />
          <span>Open to Opportunities</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-first">Israel</span>
          <span className="hero-last">Okonkwo</span>
        </h1>

        <div className="hero-role-wrap">
          <span className="hero-prefix mono">I build </span>
          <span className="hero-typewriter">{text}</span>
          <span className="hero-cursor">_</span>
        </div>

        <p className="hero-desc">
          Game Developer crafting immersive worlds across PC, Console, Mobile &amp; VR.
          High-performance systems. Unforgettable experiences.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View My Games
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="mailto:vinceisrael7@gmail.com" className="btn btn-ghost">Get In Touch</a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="stat-num">50+</span>
            <span className="stat-lbl">Games Shipped</span>
          </div>
          <div className="stat-sep" />
          <div className="hero-stat">
            <span className="stat-num">7+</span>
            <span className="stat-lbl">Years Dev</span>
          </div>
          <div className="stat-sep" />
          <div className="hero-stat">
            <span className="stat-num">12</span>
            <span className="stat-lbl">Jam Wins</span>
          </div>
          <div className="stat-sep" />
          <div className="hero-stat">
            <span className="stat-num">6</span>
            <span className="stat-lbl">Platforms</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-track" />
        <span className="mono">scroll</span>
      </div>
    </section>
  );
}
