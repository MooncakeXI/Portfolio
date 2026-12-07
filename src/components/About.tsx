import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SectionHeading } from "./section-heading";
import { personalInfo, skillGroups } from "@/data/portfolio";

export function About() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="px-6 pt-10 pb-24 md:pt-12 md:pb-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="01" title="About Me" />

        <div
          ref={ref}
          className="grid items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12"
        >
          <div className="space-y-6">
            <p className="reveal text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">
              {personalInfo.aboutLead}
            </p>

            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`reveal reveal-delay-${index + 1} text-base leading-relaxed text-muted-foreground md:text-[17px]`}
              >
                {paragraph}
              </p>
            ))}

            <div className="reveal reveal-delay-3 grid gap-3.5 pt-2 sm:grid-cols-3">
              {personalInfo.aboutHighlights.map((item) => (
                <div
                  key={item.label}
                  className="glow-surface rounded-2xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-base font-bold text-foreground">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal reveal-delay-2 glow-surface rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
            <h3 className="text-lg font-bold text-foreground">
              Tools &amp; Technologies
            </h3>
            <p className="mb-6 mt-1 font-mono text-xs text-primary">
              Stack across internships &amp; projects
            </p>

            <div className="space-y-6">
              {skillGroups.map((group) => (
                <div key={group.category}>
                  <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <div
                        key={skill}
                        className="group relative flex items-center gap-1.5 rounded-lg border border-border bg-background/70 px-3.5 py-2 font-mono text-xs text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary hover:shadow-sm md:text-[13px]"
                      >
                        <span className="text-[10px] text-primary transition-transform duration-300 group-hover:translate-x-0.5">
                          ▹
                        </span>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
