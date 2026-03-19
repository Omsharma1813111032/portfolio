import { AIChat } from "@/components/sections/AIChat";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AISection() {
  return (
    <section id="ai" className="section-space">
      <Container>
        <SectionHeading
          eyebrow="AI"
          title="Interactive assistant preview"
          description="A frontend-only chat interface that simulates recruiter Q&A around skills and projects."
        />
        <MotionReveal>
          <AIChat />
        </MotionReveal>
      </Container>
    </section>
  );
}
