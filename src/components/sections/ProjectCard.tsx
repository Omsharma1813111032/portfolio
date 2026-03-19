import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <Card interactive className="flex h-full flex-col overflow-hidden p-0">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={project.cover}
            alt={`${project.title} preview`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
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
