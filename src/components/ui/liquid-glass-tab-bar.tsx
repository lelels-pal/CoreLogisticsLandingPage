"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { BarChart3, Home, User } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LiquidGlassTabItem {
  id?: string;
  label: string;
  href?: string;
  icon?: ReactNode;
}

export interface LiquidGlassTabBarProps {
  /** Custom tab items (supports links or buttons). Overrides `labels` when provided. */
  items?: readonly LiquidGlassTabItem[];
  /** Labels for the default three tabs (Home, Analytics, Account). */
  labels?: [string, string, string];
  /** Tab selected on mount when uncontrolled (0-based). */
  defaultIndex?: number;
  /** Controlled active tab index (-1 means none active). */
  activeIndex?: number;
  /** Called when a tab is clicked. */
  onChange?: (index: number) => void;
  /** Visual density: "bar" for inline nav pills, "stacked" for icon-above-label tabs. */
  variant?: "bar" | "stacked";
  className?: string;
}

const DEFAULT_ICONS: [ReactNode, ReactNode, ReactNode] = [
  <Home key="home" className="w-4 h-4" aria-hidden="true" />,
  <BarChart3 key="analytics" className="w-4 h-4" aria-hidden="true" />,
  <User key="account" className="w-4 h-4" aria-hidden="true" />,
];

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Damped spring: crisp settle with subtle liquid glide
const DAMPING_RATIO = 0.68;
const NATURAL_FREQ = 11.5;
const DAMPED_FREQ = NATURAL_FREQ * Math.sqrt(1 - DAMPING_RATIO * DAMPING_RATIO);
const SPRING_K = DAMPING_RATIO / Math.sqrt(1 - DAMPING_RATIO * DAMPING_RATIO);

function sampleSpring(t: number): number {
  if (t <= 0) return 0;
  return (
    1 -
    Math.exp(-DAMPING_RATIO * NATURAL_FREQ * t) *
      (Math.cos(DAMPED_FREQ * t) + SPRING_K * Math.sin(DAMPED_FREQ * t))
  );
}

export function LiquidGlassTabBar({
  items,
  labels = ["Home", "Analytics", "Account"],
  defaultIndex = 0,
  activeIndex,
  onChange,
  variant = "bar",
  className,
}: LiquidGlassTabBarProps) {
  const resolvedItems: readonly LiquidGlassTabItem[] =
    items ??
    labels.map((label, idx) => ({
      id: `tab-${idx}`,
      label,
      icon: DEFAULT_ICONS[idx],
    }));

  const clampIndex = (idx: number) =>
    idx < 0 ? -1 : Math.min(resolvedItems.length - 1, idx);

  const [internalIndex, setInternalIndex] = useState(() =>
    clampIndex(defaultIndex),
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const currentIndex =
    activeIndex !== undefined ? clampIndex(activeIndex) : internalIndex;
  const visualIndex = hoveredIndex !== null ? hoveredIndex : currentIndex;

  const trackRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const visualIndexRef = useRef(visualIndex);
  visualIndexRef.current = visualIndex;

  const lensState = useRef<{ x: number; w: number; ready: boolean }>({
    x: 0,
    w: 0,
    ready: false,
  });
  const rafRef = useRef<number>(0);

  const applyLens = (x: number, w: number, visible = true, stretch = 0) => {
    const lens = lensRef.current;
    if (!lens) return;
    if (!visible || w <= 0) {
      lens.style.opacity = "0";
      return;
    }
    const scaleX = 1 + stretch * 0.04;
    const scaleY = 1 - stretch * 0.02;
    lens.style.transform = `translate3d(${x}px, 0, 0) scale(${scaleX}, ${scaleY})`;
    lens.style.width = `${w}px`;
    lens.style.opacity = "1";
  };

  const animateToIndex = (idx: number, immediate = false) => {
    if (idx < 0) {
      cancelAnimationFrame(rafRef.current);
      applyLens(lensState.current.x, lensState.current.w, false, 0);
      return;
    }

    const target = itemRefs.current[idx];
    if (!target) return;

    const toX = target.offsetLeft;
    const toW = target.offsetWidth;
    if (toW === 0) return;

    cancelAnimationFrame(rafRef.current);

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (immediate || reduceMotion || !lensState.current.ready) {
      lensState.current = { x: toX, w: toW, ready: true };
      applyLens(toX, toW, true, 0);
      return;
    }

    const fromX = lensState.current.x;
    const fromW = lensState.current.w;
    if (Math.abs(toX - fromX) < 0.5 && Math.abs(toW - fromW) < 0.5) {
      lensState.current = { x: toX, w: toW, ready: true };
      applyLens(toX, toW, true, 0);
      return;
    }

    const t0 = performance.now();
    let prevX = fromX;

    const tick = (now: number) => {
      const elapsed = (now - t0) / 1000;
      const p = elapsed > 1.1 ? 1 : sampleSpring(elapsed);
      const nextX = fromX + (toX - fromX) * p;
      const nextW = fromW + (toW - fromW) * p;
      const velocity = Math.min(1, Math.abs(nextX - prevX) / 28);
      prevX = nextX;

      lensState.current = { x: nextX, w: nextW, ready: true };
      applyLens(nextX, nextW, true, p === 1 ? 0 : velocity);

      if (p !== 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useIsomorphicLayoutEffect(() => {
    animateToIndex(visualIndex, !lensState.current.ready);
  }, [visualIndex, resolvedItems.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let lastWidth = track.clientWidth;
    const ro = new ResizeObserver(() => {
      const nextWidth = track.clientWidth;
      if (nextWidth === lastWidth) return;
      lastWidth = nextWidth;
      animateToIndex(visualIndexRef.current, true);
    });
    ro.observe(track);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  const handleSelect = (idx: number) => {
    if (activeIndex === undefined) {
      setInternalIndex(idx);
    }
    onChange?.(idx);
  };

  return (
    <div
      ref={trackRef}
      onMouseLeave={() => setHoveredIndex(null)}
      className={cn(
        "relative inline-flex items-center gap-0.5 p-1 rounded-full",
        className,
      )}
    >
      {/* Subtle Frosted Glass Pill Lens */}
      <div
        ref={lensRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1 bottom-1 left-0 rounded-full opacity-0 will-change-transform origin-center transition-opacity duration-200",
          "bg-black/[0.06] dark:bg-white/[0.11]",
          "border border-black/[0.06] dark:border-white/[0.14]",
          "shadow-[0_2px_10px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.65)]",
          "dark:shadow-[0_4px_14px_-4px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.16)]",
        )}
      />

      {/* Tab Items */}
      {resolvedItems.map((item, idx) => {
        const isActive = idx === currentIndex;
        const isHighlighted = idx === visualIndex;
        const sharedClass = cn(
          "relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full no-underline whitespace-nowrap select-none cursor-pointer",
          "transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--cl-blue)] focus-visible:outline-offset-2",
          variant === "stacked"
            ? "flex-col px-4 py-2 text-xs font-medium"
            : "px-3.5 py-1.5 text-[13px]",
          isHighlighted
            ? "text-foreground font-semibold"
            : "text-muted-foreground font-medium hover:text-foreground",
        );

        const content = (
          <>
            {item.icon ? (
              <span
                className={cn(
                  "inline-flex items-center justify-center transition-transform duration-200",
                  isActive && variant === "stacked" && "-translate-y-0.5",
                )}
              >
                {item.icon}
              </span>
            ) : null}
            <span>{item.label}</span>
          </>
        );

        if (item.href) {
          return (
            <a
              key={item.id ?? item.href}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              onMouseEnter={() => setHoveredIndex(idx)}
              onClick={() => handleSelect(idx)}
              className={sharedClass}
            >
              {content}
            </a>
          );
        }

        return (
          <button
            key={item.id ?? item.label}
            type="button"
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            aria-pressed={isActive}
            onMouseEnter={() => setHoveredIndex(idx)}
            onClick={() => handleSelect(idx)}
            className={sharedClass}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}

export default LiquidGlassTabBar;
