import { ArrowDown, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { personalInfo } from "@/data/portfolio";
import { socialIconMap } from "@/lib/social-icons";

function TypewriterRole({
  words,
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseTime = 2000,
}: {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [inView, setInView] = useState(true);
  const [text, setText] = useState(() =>
    reducedMotion ? (words[0] ?? "") : "",
  );
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !inView || words.length === 0) return;
    const currentWord = words[wordIndex];

    if (!isDeleting && text === currentWord) {
      const pause = setTimeout(() => setIsDeleting(true), pauseTime);
      return () => clearTimeout(pause);
    }

    if (isDeleting && text === "") {
      const advance = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 0);
      return () => clearTimeout(advance);
    }

    const timeout = setTimeout(
      () => {
        setText(
          isDeleting
            ? currentWord.slice(0, text.length - 1)
            : currentWord.slice(0, text.length + 1),
        );
      },
      isDeleting ? deletingSpeed : typingSpeed,
    );

    return () => clearTimeout(timeout);
  }, [
    text,
    wordIndex,
    isDeleting,
    words,
    typingSpeed,
    deletingSpeed,
    pauseTime,
    reducedMotion,
    inView,
  ]);

  return (
    <span ref={spanRef}>
      <span className="text-primary">{text}</span>
      {!reducedMotion && (
        <span className="animate-pulse text-primary" aria-hidden="true">
          |
        </span>
      )}
    </span>
  );
}

export function Hero() {
  const [visible, setVisible] = useState(false);
  const {
    elementRef: btnMagneticRef,
    handleMouseMove: btnMagneticMouseMove,
    handleMouseLeave: btnMagneticMouseLeave,
  } = useMagnetic<HTMLAnchorElement>(0.2);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-28 lg:py-0">
      <div className="relative mx-auto w-full max-w-5xl">
        {/* Staggered entrance */}
        <div
          className={`transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "0ms" }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1.5 font-mono text-xs text-primary shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Available for software roles
          </div>
        </div>

        <div
          className={`transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          <p className="mb-3 font-mono text-sm text-primary">Hi, my name is</p>
          <h1 className="mb-3 text-5xl font-black tracking-[-0.045em] text-foreground md:text-7xl lg:text-[5.5rem] lg:leading-[0.98]">
            <span className="text-balance">
              {personalInfo.name}
              <span className="text-primary">.</span>
            </span>
          </h1>
        </div>

        <div
          className={`transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          <h2 className="mb-6 min-h-[4.25rem] text-2xl font-semibold tracking-tight text-muted-foreground sm:min-h-[2.75rem] md:min-h-[3rem] md:text-4xl">
            <span className="text-pretty">
              {"I'm a "}
              <TypewriterRole words={personalInfo.roles} />
            </span>
          </h2>
        </div>

        <div
          className={`transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "250ms" }}
        >
          <p className="mb-4 font-mono text-xs text-primary">
            Chulalongkorn University (CEDT) · SWE Intern @ PorTCAS &amp; Index
            Living Mall
          </p>
        </div>

        <div
          className={`transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          <p className="mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {personalInfo.bioShort}
          </p>
        </div>

        <div
          className={`transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <div className="flex flex-wrap items-center gap-4">
            <a
              ref={btnMagneticRef}
              onMouseMove={btnMagneticMouseMove}
              onMouseLeave={btnMagneticMouseLeave}
              href="#contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-primary px-7 py-3 font-mono text-sm text-primary shadow-[0_0_0_0_hsl(var(--primary)/0)] transition-all duration-300 hover:text-primary-foreground hover:shadow-[0_0_28px_-8px_hsl(var(--primary)/0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-300 group-hover:translate-x-0" />
              <span className="relative">Get in touch</span>
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-6 py-3 font-mono text-sm text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <div className="flex items-center gap-4 pl-1">
              {personalInfo.socialLinks.map((link) => {
                const IconComponent = socialIconMap[link.platform];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={
                      link.href.startsWith("mailto")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={link.label}
                    className="-m-3 rounded-full p-3 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className={`absolute bottom-10 left-1/2 hidden -translate-x-1/2 rounded-full p-2 text-muted-foreground transition-all duration-700 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:block ${
          visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
        style={{ transitionDelay: "800ms" }}
        aria-label="Scroll to about section"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-widest">
            Scroll
          </span>
          <ArrowDown className="h-4 w-4 animate-scroll-hint" aria-hidden="true" />
        </div>
      </a>
    </section>
  );
}
