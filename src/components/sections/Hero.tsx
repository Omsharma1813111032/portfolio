import Link from "next/link";

import { HeroInteractiveVisual } from "@/components/sections/HeroInteractiveVisual";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { getSiteContent } from "@/lib/data";

export function Hero() {
  const { hero, links } = getSiteContent();

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="grid-overlay" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <MotionReveal className="space-y-7 text-center lg:text-left" y={20}>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{hero.title}</p>

          <h1 className="font-heading text-4xl leading-[1.12] text-text-primary sm:text-5xl lg:text-6xl">
            Hey, It&apos;s {hero.name}.
            <br />
            I Build Interactive
            <span className="text-lime-300"> Digital Products</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base text-text-secondary sm:text-lg lg:mx-0">{hero.subtitle}</p>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link href="#contact">
              <Button className="min-w-44 bg-lime-300 text-[#0d1220] hover:bg-lime-200">{hero.ctaPrimary}</Button>
            </Link>
            <a href={links?.resume ?? "/files/Om_Sharma_FullStack.pdf"} download>
              <Button variant="secondary" className="min-w-44">
                {hero.ctaSecondary}
              </Button>
            </a>
          </div>

          <div className="mx-auto flex max-w-xl flex-wrap justify-center gap-3 lg:mx-0 lg:justify-start">
            {(hero.highlights ?? []).map((item) => (
              <span key={item} className="rounded-full border border-white/15 bg-[#0d1628]/80 px-4 py-2 text-xs text-text-secondary">
                {item}
              </span>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <HeroInteractiveVisual />
        </MotionReveal>
      </Container>
    </section>
  );
}
