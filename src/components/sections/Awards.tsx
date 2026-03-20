import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { getAwards } from "@/lib/data";

export function Awards() {
  const awards = getAwards();

  return (
    <section id="awards" className="section-space">
      <Container>
        <MotionReveal>
          <div className="rounded-3xl border border-border bg-[radial-gradient(circle_at_18%_20%,rgba(34,211,238,0.12),transparent_38%),linear-gradient(125deg,#0d1730,#071524)] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:p-10">
            <div className="mb-8 flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Recognition</p>
              <h2 className="font-heading text-3xl text-text-primary">
                Awards & <span className="text-lime-300">Achievements</span>
              </h2>
              <p className="max-w-2xl text-sm text-text-secondary">
                Milestones from enterprise project delivery, campaign products, and certifications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 md:gap-5">
              {awards.map((award, index) => (
                <div
                  key={award.title}
                  className={`grid h-28 w-28 place-items-center rounded-full border px-4 text-center text-sm font-medium transition-transform duration-300 hover:-translate-y-1 ${
                    award.variant === "accent" || (award.variant === undefined && index % 2 !== 0)
                      ? "border-lime-200/80 bg-lime-300 text-[#0d1220]"
                      : "border-white/15 bg-[#101d32] text-text-primary"
                  }`}
                >
                  {award.title}
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
