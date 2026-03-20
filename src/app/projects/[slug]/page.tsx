import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getProjectBySlug, getProjects } from "@/lib/data";

interface ProjectDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const isPlaceholderCover = project ? /^\/images\/project-\d+\.svg$/.test(project.cover) : false;

  if (!project) {
    notFound();
  }

  return (
    <main className="section-space pb-24">
      <Container className="space-y-10">
        <Link href="/" className="text-sm text-accent transition-opacity hover:opacity-80">
          ← Back to home
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5">
            <h1 className="font-heading text-4xl text-text-primary md:text-5xl">{project.title}</h1>
            <p className="text-text-secondary">{project.summary}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {project.links.live ? (
                <Link href={project.links.live} target="_blank" rel="noreferrer">
                  <Button>Live Demo</Button>
                </Link>
              ) : null}
              {project.links.github ? (
                <Link href={project.links.github} target="_blank" rel="noreferrer">
                  <Button variant="secondary">GitHub</Button>
                </Link>
              ) : null}
            </div>
          </div>

          <div className="relative h-72 overflow-hidden rounded-2xl border border-border">
            {isPlaceholderCover ? (
              <div className="relative flex h-full items-end bg-[radial-gradient(circle_at_75%_18%,rgba(34,211,238,0.28),transparent_35%),radial-gradient(circle_at_20%_85%,rgba(99,102,241,0.34),transparent_45%),linear-gradient(160deg,#0c1220,#111d35)] p-6">
                <div className="absolute inset-0 opacity-40 [background:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:30px_30px]" />
                <p className="relative text-lg font-semibold text-text-primary">{project.title}</p>
              </div>
            ) : (
              <Image
                src={project.cover}
                alt={`${project.title} cover image`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            )}
          </div>
        </div>

        <section className="grid gap-6 rounded-2xl border border-border bg-surface p-6 md:grid-cols-2">
          <article>
            <h2 className="mb-2 text-lg font-semibold text-text-primary">Overview</h2>
            <p className="text-text-secondary">{project.details.overview}</p>
          </article>
          <article>
            <h2 className="mb-2 text-lg font-semibold text-text-primary">Problem</h2>
            <p className="text-text-secondary">{project.details.problem}</p>
          </article>
          <article>
            <h2 className="mb-2 text-lg font-semibold text-text-primary">Solution</h2>
            <p className="text-text-secondary">{project.details.solution}</p>
          </article>
          <article>
            <h2 className="mb-2 text-lg font-semibold text-text-primary">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.details.techStack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </article>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-text-primary">Challenges</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {project.details.challenges.map((challenge) => (
              <article key={challenge.title} className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="text-lg font-semibold text-text-primary">{challenge.title}</h3>
                <p className="mt-2 text-text-secondary">{challenge.content}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-2 text-2xl font-semibold text-text-primary">Outcome</h2>
          <p className="text-text-secondary">{project.details.outcome}</p>
        </section>
      </Container>
    </main>
  );
}
