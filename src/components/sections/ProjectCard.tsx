import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isPlaceholderCover = /^\/images\/project-\d+\.svg$/.test(project.cover);

  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <Card interactive className="flex h-full flex-col overflow-hidden p-0">
        <div className="relative h-48 overflow-hidden">
          {isPlaceholderCover ? (
            <div className="relative flex h-full items-end bg-[radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.28),transparent_35%),radial-gradient(circle_at_15%_70%,rgba(99,102,241,0.34),transparent_45%),linear-gradient(160deg,#0c1220,#111d35)] p-4">
              <div className="absolute inset-0 opacity-40 [background:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:26px_26px]" />
              <p className="relative text-sm font-semibold text-text-primary">{project.title}</p>
            </div>
          ) : (
            <Image
              src={project.cover}
              alt={`${project.title} preview`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col space-y-4 p-5">
          <div>
            <h3 className="text-xl font-semibold text-text-primary">{project.title}</h3>
            <p className="mt-2 text-sm text-text-secondary">{project.summary}</p>
          </div>

          <div className="mt-auto flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  );
}
