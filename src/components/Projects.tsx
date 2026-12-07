import { useState } from "react";
import { ExternalLink, FolderGit2, Github } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SectionHeading } from "./section-heading";
import {
  featuredProjects,
  otherProjects,
  type ProjectItem,
} from "@/data/portfolio";

function getPreviewHostLabel(project: ProjectItem): string {
  const target = project.live || project.github;
  if (!target) return "system://architecture";
  try {
    const parsed = new URL(target);
    return parsed.hostname === "github.com"
      ? `github.com${parsed.pathname}`
      : parsed.hostname;
  } catch {
    return target;
  }
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  if (!project.github && !project.live) {
    return project.statusNote ? (
      <span className="inline-flex items-center rounded-full border border-border bg-secondary/70 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
        {project.statusNote}
      </span>
    ) : null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} GitHub`}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-2 text-xs font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>Code</span>
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live site`}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span>Live</span>
        </a>
      )}
    </div>
  );
}

function FeaturedProjectVisual({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(!project.image);
  const hostLabel = getPreviewHostLabel(project);

  return (
    <div className="project-frame">
      <div className="glow-surface project-visual relative overflow-hidden rounded-[1.75rem] bg-card shadow-md transition-shadow duration-500 group-hover:shadow-2xl">
        {project.image && !imgFailed ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="flex aspect-video w-full flex-col border border-border/70">
            <div className="flex items-center justify-between border-b border-border/70 bg-secondary/60 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-primary/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
              </div>
              <span className="truncate font-mono text-[11px] text-muted-foreground">
                {hostLabel}
              </span>
              <span className="shrink-0 font-mono text-[10px] text-primary">
                {project.live ? "LIVE" : "CODE"}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between bg-gradient-to-br from-primary/[0.08] via-card to-secondary/30 p-6">
              <div>
                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-primary">
                  {project.category ?? "Featured Build"}
                </p>
                <h4 className="text-xl font-bold tracking-tight text-foreground">
                  {project.title}
                </h4>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="my-4 space-y-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-0.5 font-mono text-primary"
                        aria-hidden="true"
                      >
                        ▹
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              <ul className="flex flex-wrap gap-1.5 font-mono text-[11px] text-muted-foreground">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`reveal reveal-delay-${index + 1} project-mini-card glow-surface group flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl`}
    >
      <div className="relative flex h-full flex-col">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
            <FolderGit2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <ProjectLinks project={project} />
        </div>

        {project.image && !imgError && (
          <div
            className={
              imgLoaded
                ? "mb-5 overflow-hidden rounded-2xl border border-border/60"
                : "hidden"
            }
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}

        <h4 className="mb-3 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
          {project.title}
        </h4>
        <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <ul className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-full bg-secondary px-2.5 py-1">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Projects() {
  const introRef = useScrollReveal<HTMLDivElement>();
  const featuredRef = useScrollReveal<HTMLDivElement>();
  const otherProjectsRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="projects" className="px-6 pt-10 pb-20 md:pt-12 md:pb-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="03" title="Projects" />

        <div
          ref={introRef}
          className="reveal -mt-4 mb-12 flex flex-col justify-between gap-5 border-b border-border/70 pb-8 sm:flex-row sm:items-end"
        >
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            A few things I've built, from live full-stack web apps to data and
            IoT systems.
          </p>
          <p className="shrink-0 font-mono text-sm text-primary">
            Selected builds
          </p>
        </div>

        {/* Featured projects */}
        <div ref={featuredRef} className="space-y-24">
          {featuredProjects.map((project, i) => (
            <div
              key={project.title}
              className={`reveal project-showcase group relative flex flex-col gap-8 md:flex-row md:items-center ${
                i % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Project visual */}
              <div className="flex-1">
                <FeaturedProjectVisual project={project} />
              </div>

              {/* Project info (always left-aligned for fast scanning) */}
              <div className="relative flex-1 text-left">
                <p className="mb-1 font-mono text-xs text-primary">
                  {project.category ?? "Featured Project"}
                </p>
                <h3 className="mb-3 text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">
                  {project.title}
                </h3>
                <div className="glow-surface mb-4 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
                  {project.description}
                </div>
                <ul className="mb-4 flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-secondary px-2.5 py-1"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center">
                  <ProjectLinks project={project} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div ref={otherProjectsRef} className="mt-28">
          <div className="reveal mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-sm text-primary">Other work</p>
              <h3 className="text-2xl font-bold text-foreground">
                More Projects
              </h3>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              Data pipelines &amp; embedded systems
            </span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
