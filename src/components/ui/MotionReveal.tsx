"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";


interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
}

export function MotionReveal({ children, className, y = 28, delay = 0 }: MotionRevealProps) {
  const nodeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = nodeRef.current;

    if (!node) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      node.style.opacity = "1";
      node.style.transform = "none";
      return;
    }

    // Keep transitions subtle and predictable across sections.
    const animation = gsap.fromTo(
      node,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay,
        ease: "power2.out",
      },
    );

    return () => {
      animation.kill();
    };
  }, [delay, y]);

  return (
    <div ref={nodeRef} className={className}>
      {children}
    </div>
  );
}
