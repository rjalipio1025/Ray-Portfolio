import type { ReactNode } from "react";
import { sectionIndex } from "@/content/navigation";
import type { SectionId } from "@/content/types";
import { cn } from "@/lib/cn";

type SectionProps = {
  id: SectionId;
  children: ReactNode;
  className?: string;
  /** Alternate band: one step up the surface ramp, with hairlines above and below. */
  raised?: boolean;
};

export function Section({ id, children, className, raised }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "relative scroll-mt-[-1rem] py-20 sm:py-24 lg:scroll-mt-[-2rem] lg:py-28",
        raised && "border-y border-line bg-bg-raised",
        className,
      )}
    >
      <div className="container-page relative">{children}</div>
    </section>
  );
}

type HeaderProps = {
  id: SectionId;
  title: ReactNode;
  intro?: ReactNode;
  /** Right side of the identifier row, e.g. "7 systems · 5 domains". */
  meta?: ReactNode;
  className?: string;
};

/**
 * Section identifier (index and label, with optional metadata on the right),
 * a display headline and an offset intro paragraph.
 */
export function SectionHeader({ id, title, intro, meta, className }: HeaderProps) {
  const entry = sectionIndex.find((s) => s.id === id);
  return (
    <header className={cn("mb-10 sm:mb-14", className)}>
      <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3" data-reveal>
        <p className="eyebrow flex items-baseline gap-3 text-fg-muted">
          <span className="meta tabular text-fg-subtle">{entry?.code}</span>
          {entry?.label}
        </p>
        {meta ? <p className="meta hidden text-fg-subtle sm:block">{meta}</p> : null}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2
          id={`${id}-title`}
          className="display pb-[0.1em] text-[clamp(2.1rem,1.4rem+2.6vw,3.6rem)] text-fg outline-none lg:col-span-7"
          data-reveal
        >
          {title}
        </h2>
        {intro ? (
          <p
            className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-pretty text-fg-muted lg:col-span-5 lg:pb-3"
            data-reveal
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </header>
  );
}
