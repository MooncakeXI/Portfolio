import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useMagnetic } from "@/hooks/use-magnetic";
import { personalInfo } from "@/data/portfolio";
import { socialIconMap } from "@/lib/social-icons";

export function Contact() {
  const ref = useScrollReveal<HTMLDivElement>();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const {
    elementRef: btnRef,
    handleMouseMove: btnMouseMove,
    handleMouseLeave: btnMouseLeave,
  } = useMagnetic<HTMLAnchorElement>(0.15);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  };

  const directLinks = personalInfo.socialLinks.filter(
    (link) => link.platform === "linkedin" || link.platform === "github",
  );

  return (
    <section id="contact" className="px-6 pt-10 pb-20 md:pt-12 md:pb-24">
      <div
        ref={ref}
        className="contact-panel glow-surface relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-border/70 bg-card px-6 py-16 text-center shadow-2xl md:px-16 md:py-20"
      >
        <Mail
          className="reveal mx-auto mb-5 h-8 w-8 text-primary"
          aria-hidden="true"
        />
        <p className="reveal mb-4 font-mono text-sm text-primary">
          05. Contact
        </p>
        <h2 className="reveal reveal-delay-1 mb-6 text-4xl font-black tracking-tight text-foreground md:text-6xl">
          <span className="text-balance">Let's talk.</span>
        </h2>
        <p className="reveal reveal-delay-2 mx-auto mb-10 max-w-2xl leading-relaxed text-muted-foreground">
          I'm open to software roles and interesting projects. Tell me what
          you're working on, or just say hello.
        </p>

        <div className="reveal reveal-delay-3 flex flex-wrap items-center justify-center gap-3">
          <a
            ref={btnRef}
            onMouseMove={btnMouseMove}
            onMouseLeave={btnMouseLeave}
            href={`mailto:${personalInfo.email}`}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-primary px-9 py-4 font-mono text-sm text-primary shadow-[0_0_32px_-12px_hsl(var(--primary)/0.6)] transition-all duration-300 hover:text-primary-foreground hover:shadow-[0_0_40px_-10px_hsl(var(--primary)/0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative">Say Hello</span>
            <ArrowUpRight
              className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${personalInfo.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-5 py-4 font-mono text-xs text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-primary">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{personalInfo.email}</span>
              </>
            )}
          </button>
        </div>

        <div className="reveal reveal-delay-4 mt-8 flex flex-wrap items-center justify-center gap-6">
          {directLinks.map((link) => {
            const IconComponent = socialIconMap[link.platform];
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <IconComponent className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{link.label}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
