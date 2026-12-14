import { cn } from "@/lib/utils";

type BrandMarkProps = {
  size?: "sm" | "md";
  className?: string;
};

/**
 * CoreLogistics brand emblem rendered inside a rounded squircle badge.
 */
export function BrandMark({ size = "md", className }: BrandMarkProps) {
  const isSmall = size === "sm";

  return (
    <span
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-[#040d29] shrink-0 border border-white/15",
        isSmall
          ? "w-7 h-7 rounded-[8px] shadow-[0_6px_14px_-4px_rgba(0,102,204,0.55)]"
          : "w-9 h-9 rounded-[11px] shadow-[0_8px_18px_-6px_rgba(0,102,204,0.65)] transition-transform duration-200 group-hover:scale-105",
        className,
      )}
      aria-hidden="true"
    >
      <img
        src="/logo.jpg"
        alt=""
        className="w-full h-full object-cover scale-[1.48] select-none pointer-events-none"
        draggable={false}
      />
    </span>
  );
}
