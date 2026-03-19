"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  dx: number;
  dy: number;
  radius: number;
}

const PARTICLE_COUNT = 40;

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let animationFrame = 0;
    const particles: Particle[] = [];

    const setupCanvas = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const createParticles = () => {
      particles.length = 0;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          dx: (Math.random() - 0.5) * 0.5,
          dy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2.2 + 0.8,
        });
      }
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);

      context.fillStyle = "rgba(34, 211, 238, 0.75)";

      particles.forEach((particle) => {
        const pullX = (pointerRef.current.x - width / 2) * 0.00002;
        const pullY = (pointerRef.current.y - height / 2) * 0.00002;

        particle.x += particle.dx + pullX;
        particle.y += particle.dy + pullY;

        if (particle.x <= 0 || particle.x >= width) {
          particle.dx *= -1;
        }
        if (particle.y <= 0 || particle.y >= height) {
          particle.dy *= -1;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });

      animationFrame = window.requestAnimationFrame(draw);
    };

    setupCanvas();
    createParticles();
    draw();

    const handleResize = () => {
      setupCanvas();
      createParticles();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-[#070b15] p-4 shadow-[0_0_60px_rgba(99,102,241,0.2)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.2),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(34,211,238,0.2),transparent_40%)]" />
      <canvas ref={canvasRef} className="relative block h-[280px] w-full md:h-[360px]" aria-hidden="true" />
    </div>
  );
}
