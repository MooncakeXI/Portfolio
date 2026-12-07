import { useEffect, useRef } from "react";

interface CachedSurface {
  el: HTMLElement;
  left: number;
  top: number;
  right: number;
  bottom: number;
  active: boolean;
}

const SPOTLIGHT_RADIUS = 220;
const DOT_GRID_SIZE = 30;
const CARD_PROXIMITY_MARGIN = 320;

export function MouseGlow() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const spotlight = spotlightRef.current;
    const dots = dotsRef.current;
    if (!spotlight || !dots) return;

    const surfaces: CachedSurface[] = Array.from(
      document.querySelectorAll<HTMLElement>(".glow-surface"),
    ).map((el) => ({
      el,
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      active: false,
    }));

    let moveRaf = 0;
    let rectRaf = 0;
    let spotlightActive = false;
    let latest = { x: 0, y: 0 };

    const refreshRects = () => {
      for (let i = 0; i < surfaces.length; i++) {
        const item = surfaces[i];
        const rect = item.el.getBoundingClientRect();
        item.left = rect.left;
        item.top = rect.top;
        item.right = rect.right;
        item.bottom = rect.bottom;
      }
    };

    const scheduleRectRefresh = () => {
      if (rectRaf) return;
      rectRaf = requestAnimationFrame(() => {
        rectRaf = 0;
        refreshRects();
      });
    };

    const update = () => {
      moveRaf = 0;
      const ox = latest.x - SPOTLIGHT_RADIUS;
      const oy = latest.y - SPOTLIGHT_RADIUS;
      const remX = ((ox % DOT_GRID_SIZE) + DOT_GRID_SIZE) % DOT_GRID_SIZE;
      const remY = ((oy % DOT_GRID_SIZE) + DOT_GRID_SIZE) % DOT_GRID_SIZE;

      spotlight.style.transform = `translate3d(${ox}px, ${oy}px, 0)`;
      dots.style.transform = `translate3d(${-remX}px, ${-remY}px, 0)`;
      if (!spotlightActive) {
        spotlightActive = true;
        spotlight.dataset.active = "true";
      }

      const vh = window.innerHeight;
      for (let i = 0; i < surfaces.length; i++) {
        const item = surfaces[i];
        const near =
          item.bottom > -CARD_PROXIMITY_MARGIN &&
          item.top < vh + CARD_PROXIMITY_MARGIN &&
          latest.x >= item.left - CARD_PROXIMITY_MARGIN &&
          latest.x <= item.right + CARD_PROXIMITY_MARGIN &&
          latest.y >= item.top - CARD_PROXIMITY_MARGIN &&
          latest.y <= item.bottom + CARD_PROXIMITY_MARGIN;

        if (near) {
          item.el.style.setProperty("--lx", `${latest.x - item.left}px`);
          item.el.style.setProperty("--ly", `${latest.y - item.top}px`);
          if (!item.active) {
            item.active = true;
            item.el.dataset.glowActive = "true";
          }
        } else if (item.active) {
          item.active = false;
          delete item.el.dataset.glowActive;
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      latest = { x: e.clientX, y: e.clientY };
      if (!moveRaf) {
        moveRaf = requestAnimationFrame(update);
      }
    };

    const handleMouseLeave = () => {
      if (spotlightActive) {
        spotlightActive = false;
        delete spotlight.dataset.active;
      }
      for (let i = 0; i < surfaces.length; i++) {
        const item = surfaces[i];
        if (item.active) {
          item.active = false;
          delete item.el.dataset.glowActive;
        }
      }
    };

    refreshRects();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleRectRefresh)
        : null;
    resizeObserver?.observe(document.body);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", scheduleRectRefresh, { passive: true });
    window.addEventListener("resize", scheduleRectRefresh, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", scheduleRectRefresh);
      window.removeEventListener("resize", scheduleRectRefresh);
      document.removeEventListener("mouseleave", handleMouseLeave);
      resizeObserver?.disconnect();
      if (moveRaf) cancelAnimationFrame(moveRaf);
      if (rectRaf) cancelAnimationFrame(rectRaf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0" aria-hidden="true">
      <div className="dot-grid-base" />
      <div ref={spotlightRef} className="dot-grid-spotlight">
        <div ref={dotsRef} className="dot-grid-spotlight-dots" />
      </div>
    </div>
  );
}
