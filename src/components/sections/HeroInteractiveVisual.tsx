"use client";

import Image from "next/image";
import { useRef, type MouseEventHandler } from "react";

export function HeroInteractiveVisual() {
  const cardRef = useRef<HTMLDivElement | null>(null);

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

    node.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    const node = cardRef.current;
    if (!node) {
      return;
    }

    node.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div className="relative mx-auto w-full max-w-[390px]">
      <div className="hero-glow pointer-events-none absolute inset-6 -z-10 rounded-full" />
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative mx-auto h-[400px] w-[280px] overflow-hidden rounded-t-[140px] rounded-b-3xl border-4 border-white/90 bg-[#0b1320] transition-transform duration-200 ease-out sm:h-[440px] sm:w-[310px]"
      >
        <Image
          src="/images/profile.png"
          alt="Portrait of Om Sharma"
          fill
          priority
          className="object-cover object-center"
          sizes="(max-width: 640px) 280px, 310px"
        />
      </div>

      <div className="float-soft absolute -left-4 top-14 rounded-full border border-white/20 bg-[#0d1628]/90 px-3 py-2 text-xs text-text-primary">
        Next.js
      </div>
      <div className="float-soft absolute -right-2 top-28 rounded-full border border-white/20 bg-[#0d1628]/90 px-3 py-2 text-xs text-text-primary [animation-delay:180ms]">
        TypeScript
      </div>
      <div className="float-soft absolute -left-5 bottom-24 rounded-full border border-white/20 bg-[#0d1628]/90 px-3 py-2 text-xs text-text-primary [animation-delay:280ms]">
        UI/UX
      </div>
      <div className="float-soft absolute -right-4 bottom-18 rounded-full border border-white/20 bg-[#0d1628]/90 px-3 py-2 text-xs text-text-primary [animation-delay:380ms]">
        GSAP
      </div>
    </div>
  );
}
