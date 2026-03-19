import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSkills } from "@/lib/data";

export function Skills() {
  const skills = getSkills();

  return (
    <section id="skills" className="section-space">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Technical strengths across the stack"
          description="Structured by specialization so recruiters can quickly scan depth and breadth."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <MotionReveal key={group.title} delay={index * 0.08}>
              <Card interactive className="h-full">
                <h3 className="text-xl font-semibold text-text-primary">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} className="transition-colors duration-300 hover:border-accent hover:text-accent">
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
