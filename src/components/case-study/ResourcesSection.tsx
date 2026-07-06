import { ProjectData } from "@/data/projects";

export default function ResourcesSection({ project, index }: { project: ProjectData, index: string }) {
  const hasResources = project.githubUrl || project.demoUrl || project.techDocUrl || project.architecturePdfUrl || project.presentationUrl;
  
  if (!hasResources) return null;

  const resources = [
    { label: "Live Demo", url: project.demoUrl },
    { label: "GitHub Repository", url: project.githubUrl },
    { label: "Technical Documentation", url: project.techDocUrl },
    { label: "Architecture PDF", url: project.architecturePdfUrl },
    { label: "Presentation Deck", url: project.presentationUrl },
  ].filter(r => r.url && r.url !== "#");

  if (resources.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Resources
      </h2>
      <div className="flex flex-col border-t-2 border-[var(--text-primary)]">
        {resources.map((resource, i) => (
          <a 
            key={i} 
            href={resource.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex flex-col md:flex-row justify-between items-start md:items-center py-6 md:py-8 border-b border-[var(--grid-line)] transition-colors hover:bg-white px-4 -mx-4"
          >
            <span className="font-display text-[clamp(1.5rem,3vw,2.5rem)] uppercase">
              {resource.label}
            </span>
            <span className="font-mono text-[clamp(0.75rem,1.2vw,1rem)] tracking-widest uppercase group-hover:text-[var(--accent-red)] transition-colors">
              View ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
