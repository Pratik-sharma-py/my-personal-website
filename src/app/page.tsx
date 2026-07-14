import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import JourneyCard from "@/components/home/JourneyCard";
import ContactTeaserCard from "@/components/home/ContactTeaserCard";
import Container from "@/components/common/Container";
import { ProjectListItem } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-text">
                Recent projects
              </h2>
              <Link
                href="/projects"
                className="flex items-center gap-1 text-sm font-medium text-primary"
              >
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 flex flex-col gap-16">
              {projects.map((project) => (
                <ProjectListItem key={project.slug} project={project} />
              ))}
            </div>
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <ContactTeaserCard />
            <JourneyCard />
          </div>
        </div>
      </Container>
    </>
  );
}
