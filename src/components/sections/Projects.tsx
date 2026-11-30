import { EndpointPipeline } from "@/components/projects/diagrams/EndpointPipeline";
import { IdentityLifecycle } from "@/components/projects/diagrams/IdentityLifecycle";
import { MobileMatrix } from "@/components/projects/diagrams/MobileMatrix";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { Section, SectionHeader } from "@/components/ui/Section";
import { projects } from "@/content/projects";
import type { ProjectDiagram } from "@/content/types";

const diagrams: Partial<Record<ProjectDiagram, React.ReactNode>> = {
  endpoint: <EndpointPipeline />,
  identity: <IdentityLifecycle />,
  mobile: <MobileMatrix />,
};

export function Projects() {
  const [featured, ...rest] = projects;
  return (
    <Section id="projects">
      <SectionHeader
        id="projects"
        title="What I've built"
        intro="One platform I designed and built, and the endpoint, identity and mobile standards I run, written up as case studies."
        meta={`${projects.length} case studies`}
      />

      <FeaturedProject project={featured} />

      <div className="mt-20 sm:mt-24">
        <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-line pb-3" data-reveal>
          <p className="eyebrow text-fg-muted">More case studies</p>
          <p className="meta text-fg-subtle">Projects 02–{String(projects.length).padStart(2, "0")}</p>
        </div>
        <ProjectIndex
          items={rest.map((project, i) => ({
            project,
            number: String(i + 2).padStart(2, "0"),
            diagram: diagrams[project.diagram],
          }))}
        />
      </div>
    </Section>
  );
}
