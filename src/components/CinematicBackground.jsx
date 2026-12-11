import React, { useEffect, useRef } from 'react';

export default function CinematicBackground() {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width * 0.5, y: height * 0.4, active: false, overInteractive: false };
    const smoothMouse = { x: width * 0.5, y: height * 0.4 };
    const ringPos = { x: width * 0.5, y: height * 0.4 };
    const trail = [];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      mouse.overInteractive = Boolean(
        e.target && e.target.closest && e.target.closest('a, button, input, textarea')
      );
      if (!prefersReduced) {
        trail.push({ x: e.clientX, y: e.clientY, time: performance.now() });
        if (trail.length > 18) trail.shift();
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.overInteractive = false;
    };

    window.addEventListener('resize', handleResize);
    if (!isTouch) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    const particleCount = prefersReduced ? 16 : Math.min(42, Math.floor((width * height) / 28000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.7 + 0.9,
      alpha: Math.random() * 0.35 + 0.25
    }));

    let rafId = 0;
    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      const now = performance.now();
      smoothMouse.x += (mouse.x - smoothMouse.x) * 0.14;
      smoothMouse.y += (mouse.y - smoothMouse.y) * 0.14;
      ringPos.x += (mouse.x - ringPos.x) * 0.17;
      ringPos.y += (mouse.y - ringPos.y) * 0.17;

      if (spotlightRef.current && !isTouch) {
        spotlightRef.current.style.transform = `translate3d(${smoothMouse.x}px, ${smoothMouse.y}px, 0) translate(-50%, -50%)`;
        spotlightRef.current.style.opacity = mouse.active ? '1' : '0.4';
      }

      if (ringRef.current && !isTouch && !prefersReduced) {
        const scale = mouse.overInteractive ? 1.24 : 1;
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.opacity = mouse.active ? '1' : '0';
        ringRef.current.classList.toggle('is-active', mouse.overInteractive);
      }

      if (dotRef.current && !isTouch && !prefersReduced) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = mouse.active ? '1' : '0';
      }

      ctx.clearRect(0, 0, width, height);

      // Draw smooth fading cursor motion trail
      if (!isTouch && !prefersReduced && trail.length > 1) {
        while (trail.length > 0 && now - trail[0].time > 280) {
          trail.shift();
        }
        for (let t = 1; t < trail.length; t += 1) {
          const prev = trail[t - 1];
          const curr = trail[t];
          const age = 1 - (now - curr.time) / 280;
          if (age <= 0) continue;
          const progress = t / trail.length;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(94, 234, 212, ${age * progress * 0.42})`;
          ctx.lineWidth = Math.max(1, progress * 3);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        let boost = 0;
        if (mouse.active && !isTouch) {
          const dx = smoothMouse.x - p.x;
          const dy = smoothMouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 185) {
            boost = (1 - dist / 185) * 0.55;
            if (!prefersReduced && dist > 26) {
              p.x -= (dx / dist) * 0.24;
              p.y -= (dy / dist) * 0.24;
            }
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(smoothMouse.x, smoothMouse.y);
            ctx.strokeStyle = `rgba(186, 230, 253, ${(1 - dist / 185) * 0.26})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(165, 180, 252, ${(1 - dist / 140) * 0.18})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + boost * 0.9, 0, Math.PI * 2);
        ctx.fillStyle = boost > 0.1
          ? `rgba(224, 242, 254, ${Math.min(0.9, p.alpha + boost)})`
          : `rgba(199, 210, 254, ${p.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="cinematic-bg" aria-hidden="true">
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="bg-grid" />
      <canvas ref={canvasRef} className="particle-canvas" />
      <div ref={spotlightRef} className="cursor-spotlight" />
      <div ref={ringRef} className="cursor-light-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
