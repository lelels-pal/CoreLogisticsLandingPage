import { ChevronDown, MessageSquare } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { flowIn, scrubEach, useScrollReveal } from "@/lib/motion";

function revealFaq(root: HTMLElement) {
  const head = root.querySelector("[data-reveal='head']");
  if (head) flowIn(head, {}, { drift: 3 });

  const list = root.querySelector("[data-reveal='list']");
  if (list) scrubEach(list.querySelectorAll("[data-reveal='item']"), { y: 32 });
}

export function FaqSection() {
  const sectionRef = useScrollReveal<HTMLElement>(revealFaq);

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto">
        <div data-reveal="head" className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cl-blue)] mb-3">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-foreground leading-[1.08] text-balance"
          >
            Answers about CoreLogistics
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed m-0">
            Clear details on how the four stations, 3D Site Twin, DVR Replay, Agentic Copilot, and
            site onboarding work together.
          </p>
        </div>

        <div data-reveal="list" className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              data-reveal="item"
              open={idx === 0}
              className="group glass-panel rounded-[20px] px-5 sm:px-6 py-4 sm:py-5 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-base sm:text-lg text-foreground tracking-[-0.01em] select-none [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 pt-3 border-t border-[var(--cl-border)] text-sm sm:text-[15px] text-muted-foreground leading-relaxed m-0">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="#consultation"
            className="cl-btn-ghost inline-flex items-center gap-2 px-5 py-2.5 text-sm no-underline"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Have a site-specific question? Schedule a consultation</span>
          </a>
        </div>
      </div>
    </section>
  );
}
