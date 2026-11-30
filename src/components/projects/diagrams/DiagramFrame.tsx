import type { ReactNode } from "react";
import { Frame } from "@/components/ui/Frame";

/** Consistent frame for every project diagram. */
export function DiagramFrame({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <Frame label={label} meta={hint}>
      <div className="p-4 sm:p-6">{children}</div>
    </Frame>
  );
}
