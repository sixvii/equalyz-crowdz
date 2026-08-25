import { Apple, Play } from "lucide-react";

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 sm:gap-4 ${className}`}>
      <a
        href="#"
        className="flex items-center gap-3 rounded-lg bg-ink px-4 py-2.5 text-background transition-transform hover:-translate-y-0.5"
      >
        <Play className="h-6 w-6 shrink-0 fill-current" />
        <span className="leading-tight">
          <span className="block text-[10px] uppercase tracking-wide opacity-80">Get it on</span>
          <span className="block text-base font-semibold">Google Play</span>
        </span>
      </a>
      <a
        href="#"
        className="flex items-center gap-3 rounded-lg bg-ink px-4 py-2.5 text-background transition-transform hover:-translate-y-0.5"
      >
        <Apple className="h-6 w-6 shrink-0 fill-current" />
        <span className="leading-tight">
          <span className="block text-[10px] tracking-wide opacity-80">Download on the</span>
          <span className="block text-base font-semibold">App Store</span>
        </span>
      </a>
    </div>
  );
}
