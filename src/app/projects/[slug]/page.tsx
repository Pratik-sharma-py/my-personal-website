import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import Container from "@/components/common/Container";
import Badge from "@/components/common/Badge";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study`,
    description: project.excerpt,
  };
}

export default async function ProjectPage(
  props: PageProps<"/projects/[slug]">
) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <Container className="mt-9">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>

        <article>
          <header className="flex flex-col">
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-text sm:text-5xl">
              {project.title}
            </h1>
            <p className="order-first flex items-center text-base text-text-faint">
              <span className="h-4 w-0.5 rounded-full bg-border" />
              <span className="ml-3">{project.status}</span>
            </p>
          </header>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>

          {project.stats ? (
            <div className="mt-8 flex flex-wrap gap-8">
              {project.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-lg font-bold text-text">{stat.value}</p>
                  <p className="text-xs text-text-faint">{stat.label}</p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-8 space-y-6 text-base text-text-muted">
            {project.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </Container>
  );
}
