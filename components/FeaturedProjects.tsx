import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/projects";

export function FeaturedProjects() {
  return (
    <section
      id="work"
      className="border-t border-white/5 bg-surface/40 py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="Featured work"
          title="Our Completed"
          accent="Projects"
        />

        <div className="mt-14">
          <ProjectsCarousel label="Completed projects">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </ProjectsCarousel>
        </div>
      </Container>
    </section>
  );
}
