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
  /** Controlled active tab index. */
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

// Damped spring: ~12% overshoot, smooth liquid settle
const DAMPING_RATIO = 0.56;
const NATURAL_FREQ = 10.2;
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
    Math.max(0, Math.min(resolvedItems.length - 1, idx));

  const [internalIndex, setInternalIndex] = useState(() =>
    clampIndex(defaultIndex),
  );
  const currentIndex =
    activeIndex !== undefined ? clampIndex(activeIndex) : internalIndex;

  const trackRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const currentIndexRef = useRef(currentIndex);
  currentIndexRef.current = currentIndex;

  const lensState = useRef<{ x: number; w: number; ready: boolean }>({
    x: 0,
    w: 0,
    ready: false,
  });
  const rafRef = useRef<number>(0);

  const applyLens = (x: number, w: number, stretch = 0) => {
    const lens = lensRef.current;
    if (!lens) return;
    const scaleX = 1 + stretch * 0.06;
    const scaleY = 1 - stretch * 0.025;
    lens.style.transform = `translate3d(${x}px, 0, 0) scale(${scaleX}, ${scaleY})`;
    lens.style.width = `${w}px`;
    lens.style.opacity = w > 0 ? "1" : "0";
  };

  const animateToIndex = (idx: number, immediate = false) => {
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
      applyLens(toX, toW, 0);
      return;
    }

    const fromX = lensState.current.x;
    const fromW = lensState.current.w;
    if (Math.abs(toX - fromX) < 0.5 && Math.abs(toW - fromW) < 0.5) {
      lensState.current = { x: toX, w: toW, ready: true };
      applyLens(toX, toW, 0);
      return;
    }

    const t0 = performance.now();
    let prevX = fromX;

    const tick = (now: number) => {
      const elapsed = (now - t0) / 1000;
      const p = elapsed > 1.25 ? 1 : sampleSpring(elapsed);
      const nextX = fromX + (toX - fromX) * p;
      const nextW = fromW + (toW - fromW) * p;
      const velocity = Math.min(1, Math.abs(nextX - prevX) / 28);
      prevX = nextX;

      lensState.current = { x: nextX, w: nextW, ready: true };
      applyLens(nextX, nextW, p === 1 ? 0 : velocity);

      if (p !== 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useIsomorphicLayoutEffect(() => {
    animateToIndex(currentIndex, !lensState.current.ready);
  }, [currentIndex, resolvedItems.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let lastWidth = track.clientWidth;
    const ro = new ResizeObserver(() => {
      const nextWidth = track.clientWidth;
      if (nextWidth === lastWidth) return;
      lastWidth = nextWidth;
      animateToIndex(currentIndexRef.current, true);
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
      className={cn(
        "relative inline-flex items-center p-1 rounded-[16px] border border-[var(--cl-border)]",
        "bg-black/[0.04] dark:bg-white/[0.035]",
        "shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]",
        className,
      )}
    >
      {/* Sliding Liquid-Glass Lens */}
      <div
        ref={lensRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1 bottom-1 left-0 rounded-[12px] opacity-0 will-change-transform origin-center",
          "bg-gradient-to-b from-white/55 via-white/25 to-white/40",
          "dark:from-white/[0.15] dark:via-white/[0.04] dark:to-white/[0.10]",
          "backdrop-blur-xl backdrop-saturate-[180%] backdrop-brightness-110",
          "shadow-[0_6px_20px_-6px_rgba(10,14,20,0.28),inset_0_0_10px_rgba(255,255,255,0.08)]",
          "dark:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.55),inset_0_0_12px_rgba(255,255,255,0.05)]",
        )}
      >
        {/* Top specular glass sheen */}
        <div
          className="absolute inset-x-2 top-[1px] h-[42%] rounded-t-[10px] opacity-80 dark:opacity-55"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 100%)",
          }}
        />
        {/* Chromatic aberration edge fringe */}
        <div
          className="absolute inset-0 rounded-[12px]"
          style={{
            boxShadow:
              "inset 2px 0 3px -1px rgba(80,145,255,0.75), inset -2px 0 3px -1px rgba(155,115,255,0.65)",
            WebkitMask:
              "linear-gradient(90deg, #000 0 14px, transparent 30px calc(100% - 30px), #000 calc(100% - 14px))",
            mask: "linear-gradient(90deg, #000 0 14px, transparent 30px calc(100% - 30px), #000 calc(100% - 14px))",
          }}
        />
        {/* Specular glass rim */}
        <div
          className="absolute inset-0 rounded-[12px]"
          style={{
            boxShadow:
              "inset 0 0 0 1px rgba(255,255,255,0.34), inset 0 1.5px 1px -0.5px rgba(255,255,255,0.85), inset 0 -1.5px 1px -0.5px rgba(255,255,255,0.35)",
          }}
        />
      </div>

      {/* Tab Items */}
      {resolvedItems.map((item, idx) => {
        const isActive = idx === currentIndex;
        const sharedClass = cn(
          "relative z-10 inline-flex items-center justify-center gap-1.5 rounded-[12px] no-underline whitespace-nowrap select-none cursor-pointer",
          "transition-[color,text-shadow,transform] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#4678ff] focus-visible:outline-offset-2",
          variant === "stacked"
            ? "flex-col px-4 py-2 text-xs font-medium"
            : "px-3.5 py-1.5 text-[13px] font-semibold",
          isActive
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground",
        );

        const content = (
          <>
            {item.icon ? (
              <span
                className={cn(
                  "inline-flex items-center justify-center transition-transform duration-300",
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
