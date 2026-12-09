import React, { useEffect, useRef } from 'react';

export default function CinematicBackground() {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);
  const cursorRingRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width * 0.5, y: height * 0.4, active: false };
    const smoothMouse = { x: width * 0.5, y: height * 0.4 };
    const trailMouse = { x: width * 0.5, y: height * 0.4 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    if (!isTouch) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    const particleCount = prefersReduced ? 22 : Math.min(68, Math.floor((width * height) / 20000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.9 + 0.9,
      alpha: Math.random() * 0.45 + 0.22
    }));

    let rafId;
    const render = () => {
      smoothMouse.x += (mouse.x - smoothMouse.x) * 0.16;
      smoothMouse.y += (mouse.y - smoothMouse.y) * 0.16;
      trailMouse.x += (mouse.x - trailMouse.x) * 0.08;
      trailMouse.y += (mouse.y - trailMouse.y) * 0.08;

      if (spotlightRef.current && !isTouch) {
        spotlightRef.current.style.transform = `translate3d(${trailMouse.x}px, ${trailMouse.y}px, 0) translate(-50%, -50%)`;
        spotlightRef.current.style.opacity = mouse.active ? '1' : '0.55';
      }

      if (cursorRingRef.current && !isTouch && !prefersReduced) {
        cursorRingRef.current.style.transform = `translate3d(${smoothMouse.x}px, ${smoothMouse.y}px, 0) translate(-50%, -50%)`;
        cursorRingRef.current.style.opacity = mouse.active ? '0.95' : '0';
      }

      if (cursorDotRef.current && !isTouch && !prefersReduced) {
        cursorDotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
        cursorDotRef.current.style.opacity = mouse.active ? '1' : '0';
      }

      ctx.clearRect(0, 0, width, height);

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
          if (dist < 190) {
            boost = (1 - dist / 190) * 0.75;
            if (!prefersReduced && dist > 24) {
              p.x -= (dx / dist) * 0.35;
              p.y -= (dy / dist) * 0.35;
            }
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(smoothMouse.x, smoothMouse.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 190) * 0.28})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 130) * 0.16})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + boost * 1.3, 0, Math.PI * 2);
        ctx.fillStyle = boost > 0.12
          ? `rgba(94, 234, 212, ${Math.min(0.95, p.alpha + boost)})`
          : `rgba(165, 180, 252, ${p.alpha})`;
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
      <div className="aurora aurora-3" />
      <div className="bg-grid" />
      <canvas ref={canvasRef} className="particle-canvas" />
      <div ref={spotlightRef} className="cursor-spotlight" />
      <div ref={cursorRingRef} className="cursor-ring" />
      <div ref={cursorDotRef} className="cursor-dot" />
    </div>
  );
}
