import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getJourney } from "@/lib/data";

export function Journey() {
  const journey = getJourney();

  return (
    <section id="journey" className="section-space">
      <Container>
        <SectionHeading
          eyebrow="Journey"
          title="How I evolved as an engineer"
          description="A concise timeline showing the transition from fundamentals to product-level frontend execution."
        />

        <div className="space-y-4">
          {journey.map((step, index) => (
            <MotionReveal key={step.year} delay={index * 0.08}>
              <article className="rounded-2xl border border-border bg-surface p-6">
                <p className="mb-2 text-sm font-semibold text-accent">{step.year}</p>
                <h3 className="text-xl font-semibold text-text-primary">{step.title}</h3>
                <p className="mt-2 text-text-secondary">{step.description}</p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
