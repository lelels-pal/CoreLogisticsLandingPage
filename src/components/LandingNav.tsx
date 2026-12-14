import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { BrandMark } from "@/components/BrandLogo";
import { LiquidGlassTabBar } from "@/components/ui/liquid-glass-tab-bar";
import { subscribeColorSchemeStorage, toggleColorScheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#product-film", id: "product-film", label: "Film" },
  { href: "#what-it-does", id: "what-it-does", label: "Overview" },
  { href: "#interactive-tour", id: "interactive-tour", label: "How It Interacts" },
  { href: "#spatial-tools", id: "spatial-tools", label: "3D & DVR" },
  { href: "#copilot", id: "copilot", label: "Copilot" },
  { href: "#onboarding", id: "onboarding", label: "Onboarding" },
  { href: "#faq", id: "faq", label: "FAQ" },
  { href: "#consultation", id: "consultation", label: "Consultation" },
] as const;

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollLockUntilRef = useRef<number>(0);

  useEffect(() => subscribeColorSchemeStorage(), []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 36);
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
      });
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (performance.now() < scrollLockUntilRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none transform-gpu">
      <div
        className={cn(
          "pointer-events-auto mx-auto transition-[max-width] duration-300 ease-out",
          scrolled ? "max-w-5xl" : "max-w-6xl",
        )}
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            "relative overflow-hidden rounded-[22px] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 sm:gap-4 transition-[box-shadow,background-color] duration-300",
            scrolled
              ? "glass-strong shadow-[0_20px_50px_-14px_rgba(0,0,0,0.45),inset_0_1px_0_var(--cl-highlight)]"
              : "glass-panel shadow-[0_12px_34px_-12px_rgba(0,0,0,0.28),inset_0_1px_0_var(--cl-highlight)]",
          )}
        >
          {/* Specular top rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-80"
          />

          {/* Brand Identity */}
          <a
            href="#top"
            aria-label="CoreLogistics — back to top"
            className="group flex items-center text-foreground no-underline shrink-0 py-0.5 pl-0.5"
          >
            <BrandMark size="md" />
          </a>

          {/* Liquid Glass Sliding-Lens Navigation Track */}
          <LiquidGlassTabBar
            items={NAV_LINKS}
            activeIndex={Math.max(
              0,
              NAV_LINKS.findIndex((item) => item.id === activeId),
            )}
            onChange={(idx) => {
              const target = NAV_LINKS[idx];
              if (!target) return;
              scrollLockUntilRef.current = performance.now() + 900;
              setActiveId(target.id);
            }}
            className="hidden lg:inline-flex"
          />

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleColorScheme()}
              className="w-9 h-9 rounded-[12px] inline-flex items-center justify-center border border-[var(--cl-border-strong)] bg-black/[0.03] dark:bg-white/[0.05] text-foreground hover:border-[var(--cl-blue)] hover:bg-black/[0.06] dark:hover:bg-white/[0.09] transition-all cursor-pointer"
            >
              <span className="theme-show-when-light">
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span className="visually-hidden">Switch to dark theme</span>
              </span>
              <span className="theme-show-when-dark">
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span className="visually-hidden">Switch to light theme</span>
              </span>
            </button>

            <a
              href="#consultation"
              className="group cl-btn-primary inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] whitespace-nowrap shrink-0 no-underline"
            >
              <span className="sm:hidden">Consult</span>
              <span className="hidden sm:inline">Book Consultation</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 rounded-[12px] inline-flex items-center justify-center border border-[var(--cl-border-strong)] bg-black/[0.03] dark:bg-white/[0.05] text-foreground cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Subtle Integrated Scroll Progress Hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-transparent"
          >
            <div
              className="h-full origin-left transition-transform duration-75"
              style={{
                transform: `scaleX(${scrollProgress})`,
                background: "linear-gradient(90deg, #007aff 0%, #34c759 100%)",
              }}
            />
          </div>
        </nav>

        {/* Mobile Floating Glass Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden mt-2 glass-strong rounded-[20px] p-2.5 shadow-2xl"
          >
            <ul className="flex flex-col gap-1 list-none m-0 p-0">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-3.5 py-2.5 rounded-[12px] text-sm font-semibold no-underline transition-colors",
                        isActive
                          ? "bg-[color-mix(in_srgb,var(--cl-blue)_14%,transparent)] text-[var(--cl-blue)]"
                          : "text-foreground hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
