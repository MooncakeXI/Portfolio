import { Calendar } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SectionHeading } from "./section-heading";
import { experiences } from "@/data/portfolio";

export function Experience() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="experience" className="px-6 pt-10 pb-20 md:pt-12 md:pb-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="02" title="Experience" />

        <div ref={ref} className="space-y-8">
          {experiences.map((exp, index) => (
            <article
              key={exp.company}
              className={`reveal reveal-delay-${index + 1} glow-surface group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg md:p-8`}
            >
              <div className="grid gap-4 md:grid-cols-[210px_1fr] md:gap-8">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary/80 px-3 py-1 font-mono text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{exp.period}</span>
                  </div>
                  <p className="text-base font-bold text-foreground">
                    {exp.company}
                  </p>
                </div>

                <div>
                  <h3 className="mb-4 text-lg font-semibold text-foreground">
                    {exp.role}{" "}
                    <span className="text-primary">@ {exp.company}</span>
                  </h3>

                  <ul className="space-y-3">
                    {exp.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mb-2 mt-6 font-mono text-xs text-muted-foreground">
                    Key technologies:
                  </p>
                  <ul className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
                    {exp.skillsLearned.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-secondary px-2.5 py-1"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
