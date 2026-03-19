import Link from "next/link";

import { HeroInteractiveVisual } from "@/components/sections/HeroInteractiveVisual";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { getSiteContent } from "@/lib/data";

export function Hero() {
  const { hero } = getSiteContent();

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="grid-overlay" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <MotionReveal className="space-y-7 text-center lg:text-left" y={20}>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Full Stack Developer</p>

          <h1 className="font-heading text-4xl leading-[1.12] text-text-primary sm:text-5xl lg:text-6xl">
            Hey, It&apos;s {hero.name}.
            <br />
            I Build Interactive
            <span className="text-lime-300"> Digital Products</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base text-text-secondary sm:text-lg lg:mx-0">
            I engineer polished web experiences with clean architecture, responsive UI, and smooth motion systems
            that feel fast and modern.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link href="#contact">
              <Button className="min-w-44 bg-lime-300 text-[#0d1220] hover:bg-lime-200">Hire me</Button>
            </Link>
            <a href="/resume.pdf" download>
              <Button variant="secondary" className="min-w-44">
                Download Resume
              </Button>
            </a>
          </div>

          <div className="mx-auto flex max-w-xl flex-wrap justify-center gap-3 lg:mx-0 lg:justify-start">
            <span className="rounded-full border border-white/15 bg-[#0d1628]/80 px-4 py-2 text-xs text-text-secondary">
              3+ years in frontend engineering
            </span>
            <span className="rounded-full border border-white/15 bg-[#0d1628]/80 px-4 py-2 text-xs text-text-secondary">
              Performance-focused builds
            </span>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <HeroInteractiveVisual />
        </MotionReveal>
      </Container>
    </section>
  );
}
