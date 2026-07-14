import type { Project } from "@/data/projects";
import { Card, CardTitle, CardDescription, CardCta } from "@/components/common/Card";

export function ProjectListItem({ project }: { project: Project }) {
  return (
    <article className="relative md:pl-52">
      <p className="mb-3 text-sm text-text-faint md:absolute md:top-1 md:left-0 md:mb-0 md:w-44">
        {project.status}
      </p>
      <Card>
        <CardTitle href={`/projects/${project.slug}`}>{project.title}</CardTitle>
        <CardDescription>{project.excerpt}</CardDescription>
        <CardCta>Read case study</CardCta>
      </Card>
    </article>
  );
}

export default function ProjectsList({ projects }: { projects: Project[] }) {
  return (
    <div className="flex max-w-3xl flex-col space-y-16">
      {projects.map((project) => (
        <ProjectListItem key={project.slug} project={project} />
      ))}
    </div>
  );
}
