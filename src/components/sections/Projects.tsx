import { ProjectCard } from "@/components/sections/ProjectCard";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { getProjects } from "@/lib/data";

export function Projects() {
  const projects = getProjects();

  return (
    <section id="projects" className="section-space">
      <Container>
        <p className="text-xs uppercase tracking-[0.2em] text-text-secondary">Works</p>
        <h2 className="mb-8 mt-2 font-heading text-4xl text-text-primary">My Beautiful Works</h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <MotionReveal key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
