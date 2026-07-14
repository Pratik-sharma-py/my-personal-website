import { projects } from "@/data/projects";
import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import ProjectsList from "./ProjectCard";

export default function Projects() {
  return (
    <Container className="mt-9">
      <PageIntro
        title="Projects & initiatives"
        intro="A mix of hands-on AI projects and youth-led initiatives through THINKniti."
      />
      <div className="mt-16">
        <ProjectsList projects={projects} />
      </div>
    </Container>
  );
}
