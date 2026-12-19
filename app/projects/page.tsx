import PageFrame from "@/components/PageFrame";
import ProjectCard from "@/components/ProjectCard";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/components/projects.data";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <PageFrame scene="terrain">
      <main className="shell pb-20">
        <div className="max-w-6xl mx-auto">
          <SectionHeader level="h1" title="Projects" />
          <div className="project-list">
            {projects.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </main>
    </PageFrame>
  );
}
