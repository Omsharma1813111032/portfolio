import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const services = [
  {
    title: "Product Design",
    detail: "Human-centered UI systems with design consistency and conversion-focused flow.",
  },
  {
    title: "Frontend Development",
    detail: "Modern React/Next.js apps with reusable components and interaction-rich UX.",
  },
  {
    title: "Stack End Development",
    detail: "Feature implementation from interface to API integration, focused on reliability.",
  },
];

export function Services() {
  return (
    <section id="services" className="section-space pt-8">
      <Container>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((item, index) => (
            <MotionReveal key={item.title} delay={index * 0.08}>
              <article className="h-full rounded-sm border border-border bg-gradient-to-b from-surface to-[#0d1321] p-5 transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-8 h-1 w-16 rounded bg-gradient-to-r from-accent to-lime-300" />
                <h3 className="text-xl font-semibold text-text-primary">{item.title}</h3>
                <p className="mt-3 text-sm text-text-secondary">{item.detail}</p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
