"use client";

import Image from "next/image";
import { useMemo, useRef, useState, type CSSProperties, type MouseEventHandler } from "react";

export function HeroInteractiveVisual() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const handleMove: MouseEventHandler<HTMLDivElement> = (event) => {
    const node = cardRef.current;
    if (!node) {
      return;
    }

    const rect = node.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left) / rect.width;
    const offsetY = (event.clientY - rect.top) / rect.height;
    const rotateY = (offsetX - 0.5) * 14;
    const rotateX = (0.5 - offsetY) * 14;

    setPointer({ x: offsetX * 100, y: offsetY * 100 });
    node.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    const node = cardRef.current;
    if (!node) {
      return;
    }

    setPointer({ x: 50, y: 50 });
    node.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  const spotlightStyle = useMemo(
    () =>
      ({
        "--mx": `${pointer.x}%`,
        "--my": `${pointer.y}%`,
      }) as CSSProperties,
    [pointer.x, pointer.y],
  );

  return (
    <div
      className="relative mx-auto w-full max-w-[420px]"
      style={spotlightStyle}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="hero-glow pointer-events-none absolute inset-8 -z-20 rounded-full" />
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_var(--mx)_var(--my),rgba(34,211,238,0.42),transparent_56%)] blur-2xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 [animation:spin_18s_linear_infinite]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/30 [animation:spin_14s_linear_infinite_reverse]" />
      <div
        ref={cardRef}
        className="relative mx-auto h-[280px] w-[280px] overflow-hidden rounded-full border-2 border-white/45 bg-[#0b1320] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_24px_60px_rgba(0,0,0,0.5)] transition-transform duration-200 ease-out sm:h-[320px] sm:w-[320px]"
      >
        <Image
          src="/images/my.jpg"
          alt="Portrait of Om Sharma"
          fill
          priority
          className="scale-[1.03] object-cover object-center"
          sizes="(max-width: 640px) 280px, 320px"
        />
      </div>

      <div className="float-soft absolute -left-3 top-16 rounded-full border border-white/20 bg-[#0d1628]/90 px-3 py-2 text-xs text-text-primary shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        Next.js
      </div>
      <div className="float-soft absolute -right-2 top-20 rounded-full border border-white/20 bg-[#0d1628]/90 px-3 py-2 text-xs text-text-primary shadow-[0_8px_24px_rgba(0,0,0,0.35)] [animation-delay:180ms]">
        TypeScript
      </div>
      <div className="float-soft absolute -left-5 bottom-18 rounded-full border border-white/20 bg-[#0d1628]/90 px-3 py-2 text-xs text-text-primary shadow-[0_8px_24px_rgba(0,0,0,0.35)] [animation-delay:300ms]">
        Node.js
      </div>
      <div className="float-soft absolute -right-4 bottom-16 rounded-full border border-white/20 bg-[#0d1628]/90 px-3 py-2 text-xs text-text-primary shadow-[0_8px_24px_rgba(0,0,0,0.35)] [animation-delay:380ms]">
        GSAP
      </div>
      <div className="absolute left-1/2 top-full mt-4 -translate-x-1/2 rounded-full border border-white/15 bg-[#081120]/85 px-4 py-2 text-xs text-text-secondary">
        Move cursor over photo
      </div>
    </div>
  );
}
