import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const gallery = [
  "/images/project-1.svg",
  "/images/project-2.svg",
  "/images/project-3.svg",
  "/images/blog-1.svg",
  "/images/blog-2.svg",
  "/images/blog-3.svg",
];

export function Photography() {
  return (
    <section id="gallery" className="section-space">
      <Container>
        <MotionReveal>
          <h2 className="text-center font-heading text-4xl text-text-primary">
            I love <span className="text-accent">visual storytelling</span>,
            <br />
            here are some frames.
          </h2>
        </MotionReveal>
      </Container>

      <div className="mt-10 grid grid-cols-2 gap-2 px-2 sm:grid-cols-3 md:grid-cols-6 md:px-6">
        {gallery.map((src, index) => (
          <MotionReveal key={src} delay={index * 0.05}>
            <div className="relative aspect-square overflow-hidden rounded-sm border border-border">
              <Image
                src={src}
                alt={`Gallery item ${index + 1}`}
                fill
                className="object-cover transition-transform duration-400 hover:scale-105"
                sizes="(max-width: 768px) 50vw, 16vw"
              />
            </div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
