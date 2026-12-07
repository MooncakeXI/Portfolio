import { Award, BookOpen, Calendar, GraduationCap } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SectionHeading } from "./section-heading";
import { certificates, education } from "@/data/portfolio";

export function Education() {
  const timelineRef = useScrollReveal<HTMLDivElement>();
  const honorsRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="education" className="px-6 pt-10 pb-20 md:pt-12 md:pb-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="04" title="Education" />

        <div
          ref={timelineRef}
          className="relative space-y-12 border-l border-border pl-6 md:ml-12 md:pl-10"
        >
          {education.map((item, index) => (
            <div
              key={item.school + "-" + index}
              className={`reveal reveal-delay-${index + 1} group relative`}
            >
              {/* Timeline marker */}
              <div className="absolute -left-[31px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary/10 group-hover:text-primary md:-left-[47px]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </div>

              {/* Card Container */}
              <div className="glow-surface relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg">
                {/* Top primary gradient accent, brightens on hover */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/40 via-primary to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">
                      {item.degree}
                    </h3>
                    {item.major && (
                      <p className="mt-1 flex items-center gap-1.5 font-mono text-sm text-primary">
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.major}</span>
                      </p>
                    )}
                  </div>
                  <div className="flex w-fit items-center gap-1.5 rounded-full bg-secondary/80 px-3 py-1 font-mono text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <h4 className="mb-2 text-base font-semibold text-foreground/90">
                  {item.school}
                </h4>

                {item.details && (
                  <p className="mt-3 border-l-2 border-border pl-3 text-sm leading-relaxed text-muted-foreground">
                    {item.details}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Honors & Recognition */}
        <div ref={honorsRef} className="mt-20">
          <div className="reveal mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-sm text-primary">
                Competitions &amp; Olympiads
              </p>
              <h3 className="text-2xl font-bold text-foreground">
                Honors &amp; Recognition
              </h3>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {certificates.map((certificate, index) => (
              <div
                key={certificate.title}
                className={`reveal reveal-delay-${index + 1} glow-surface group relative flex flex-col rounded-lg border border-border/60 bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg`}
              >
                <div className="relative">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                    <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <h4 className="mb-1 font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                    {certificate.title}
                  </h4>
                  <p className="mb-3 font-mono text-xs text-primary">
                    {certificate.issuer} · {certificate.period}
                  </p>
                  {certificate.description && (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {certificate.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
