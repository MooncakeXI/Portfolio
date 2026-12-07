import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface SectionHeadingProps {
  index: string;
  title: string;
}

export function SectionHeading({ index, title }: SectionHeadingProps) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="reveal mb-10 flex items-center gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/[0.07] font-mono text-sm font-bold text-primary shadow-sm">
        {index}
      </span>
      <div>
        <p className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Section
        </p>
        <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">
          {title}
        </h2>
      </div>
      <div className="section-heading-line ml-2 h-px flex-1" />
    </div>
  );
}
