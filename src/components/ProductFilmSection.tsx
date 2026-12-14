import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { scrubIn, useScrollReveal } from "@/lib/motion";

function revealFilm(root: HTMLElement) {
  const header = root.querySelector("[data-reveal='header']");
  const theater = root.querySelector("[data-reveal='theater']");
  if (header) scrubIn(header, { y: 24 }, { start: 92, end: 68 });
  if (theater) scrubIn(theater, { y: 32, scale: 0.98 }, { start: 92, end: 64 });
}

export function ProductFilmSection() {
  const sectionRef = useScrollReveal<HTMLElement>(revealFilm);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        } else {
          const video = videoRef.current;
          if (video && !video.paused) {
            video.pause();
            setIsPlaying(false);
          }
        }
      },
      { rootMargin: "250px 0px", threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleStart = () => {
    const video = videoRef.current;
    if (!video) return;
    setInView(true);
    setHasStarted(true);
    video.muted = false;
    void video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        video.muted = true;
        void video.play().then(() => setIsPlaying(true)).catch(() => {});
      });
  };

  return (
    <section
      ref={sectionRef}
      id="product-film"
      aria-labelledby="product-film-heading"
      className="relative py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div data-reveal="header" className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
          <h2
            id="product-film-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-foreground leading-[1.08] mb-3.5 text-balance"
          >
            Watch a shipment move from dispatch to delivery.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed m-0">
            Forty-three seconds across Control Tower, Gate &amp; Yard, Warehouse Floor, and Driver Cab, captured from the live system.
          </p>
        </div>

        <div
          ref={containerRef}
          data-reveal="theater"
          className="glass-panel rounded-[24px] p-2.5 sm:p-4"
        >
          <div className="relative rounded-[18px] overflow-hidden bg-[#040914] border border-[var(--cl-border-strong)]">
            <video
              ref={videoRef}
              src={inView ? "/media/corelogistics-launch-reel.mp4" : undefined}
              poster="/media/launch-reel-poster.webp"
              controls={hasStarted}
              playsInline
              preload={inView ? "metadata" : "none"}
              aria-label="CoreLogistics 43-second product launch film"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-auto block aspect-video object-cover"
            />

            {!hasStarted && (
              <button
                type="button"
                onClick={handleStart}
                aria-label="Play CoreLogistics 43-second product film"
                className={cn(
                  "absolute inset-0 w-full h-full flex items-center justify-center bg-[#040914]/30 transition-opacity duration-300 cursor-pointer border-0",
                  isPlaying ? "opacity-0 pointer-events-none" : "opacity-100",
                )}
              >
                <span className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#08153b]/88 text-white border border-white/20 backdrop-blur-xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.75)] transition-transform duration-200 hover:scale-[1.03]">
                  <span className="w-9 h-9 rounded-full bg-[var(--cl-blue)] flex items-center justify-center shrink-0">
                    <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span className="text-left pr-1">
                    <span className="block text-sm font-bold leading-tight">
                      Play Product Film
                    </span>
                    <span className="block text-xs text-slate-300 data-mono mt-0.5">
                      0:43
                    </span>
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
