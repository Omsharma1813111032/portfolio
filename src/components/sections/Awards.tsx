import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { getAwards } from "@/lib/data";

export function Awards() {
  const awards = getAwards();

  return (
    <section id="awards" className="section-space">
      <Container>
        <MotionReveal>
          <div className="rounded-3xl border border-border bg-gradient-to-r from-[#0f172a] to-[#071a2a] p-7 md:p-10">
            <h2 className="font-heading text-3xl text-text-primary">
              Awards & <span className="text-lime-300">Achievements</span>
            </h2>
            <div className="mt-8 flex flex-wrap items-end gap-4">
              {awards.map((award, index) => (
                <div
                  key={award.title}
                  className={`grid place-items-center rounded-full border border-white/10 px-5 text-center text-sm font-medium ${
                    award.variant === "accent" || (award.variant === undefined && index % 2 !== 0)
                      ? "h-28 w-28 bg-lime-300 text-[#0d1220]"
                      : "h-24 w-24 bg-[#101d32] text-text-primary"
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
