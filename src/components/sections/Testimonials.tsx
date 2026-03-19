import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const testimonials = [
  {
    text: "Delivered production-ready frontend with sharp execution and clear communication.",
    author: "Tech Lead",
  },
  {
    text: "Strong eye for product UX and an excellent sense of design-system quality.",
    author: "Product Manager",
  },
  {
    text: "Reliable contributor who balances velocity with maintainable architecture.",
    author: "Engineering Manager",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-space">
      <Container>
        <h2 className="mb-8 text-center font-heading text-4xl text-lime-300">Testimonial</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <MotionReveal key={item.author} delay={index * 0.08}>
              <article className="rounded-xl border border-border bg-surface p-5">
                <p className="text-sm text-text-secondary">&ldquo;{item.text}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold text-text-primary">{item.author}</p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
