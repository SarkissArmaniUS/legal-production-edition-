import { LogoMark } from "@/components/ui/LogoMark";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-9 w-auto transition-[height] duration-300 group-data-[scrolled=true]/header:h-7" />
      <span className="leading-none">
        <span className="block font-display text-2xl font-medium tracking-[0.28em] text-paper transition-[font-size] duration-300 group-data-[scrolled=true]/header:text-xl">ATLAS</span>
        <span className="mt-1 block max-h-4 overflow-hidden text-[0.6875rem] tracking-[0.5em] text-muted transition-all duration-300 group-data-[scrolled=true]/header:mt-0 group-data-[scrolled=true]/header:max-h-0 group-data-[scrolled=true]/header:opacity-0">LAW GROUP</span>
      </span>
    </span>
  );
}
