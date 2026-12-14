import { BrandMark } from "@/components/BrandLogo";
import { scrubIn, useScrollReveal } from "@/lib/motion";

function revealFooter(root: HTMLElement) {
  const panel = root.querySelector("[data-reveal='panel']");
  // The footer sits at the very bottom, so it never climbs much above the bottom of the viewport.
  // Finish the reveal while it is still entering from below, so it is fully visible at max scroll.
  if (panel) scrubIn(panel, { y: 40 }, { start: 110, end: 96 });
}

export function LandingFooter() {
  const year = new Date().getFullYear();
  const footerRef = useScrollReveal<HTMLElement>(revealFooter);

  return (
    <footer ref={footerRef} className="px-4 sm:px-6 pb-10 pt-6">
      <div data-reveal="panel" className="max-w-6xl mx-auto glass-subtle rounded-[20px] px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BrandMark size="sm" />
          <div>
            <p className="text-sm font-bold text-foreground m-0">
              CoreLogistics{" "}
              <span className="font-normal text-muted-foreground">
                by{" "}
                <a
                  href="https://stratacore.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/90 hover:text-[var(--cl-blue)] underline underline-offset-4"
                >
                  Stratacore
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </span>
            </p>
            <p className="text-xs text-muted-foreground m-0">
              One operational record across Tower, Gate, Warehouse, and Driver.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted-foreground">
          <a href="#product-film" className="hover:text-foreground no-underline">
            Product Film
          </a>
          <a href="#interactive-tour" className="hover:text-foreground no-underline">
            How It Interacts
          </a>
          <a href="#spatial-tools" className="hover:text-foreground no-underline">
            3D & DVR
          </a>
          <a href="#copilot" className="hover:text-foreground no-underline">
            Copilot
          </a>
          <a href="#onboarding" className="hover:text-foreground no-underline">
            Onboarding
          </a>
          <a href="#faq" className="hover:text-foreground no-underline">
            FAQ
          </a>
          <a href="#consultation" className="hover:text-foreground no-underline">
            Consultation
          </a>
          <span>© {year} Stratacore</span>
        </div>
      </div>
    </footer>
  );
}
