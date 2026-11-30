"use client";

import { Users } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { topologyLayers, topologyNodes } from "@/content/topology";
import { cn } from "@/lib/cn";
import { Frame } from "@/components/ui/Frame";

/**
 * Phone layout of the access topology: one compact row per layer, linked by
 * a rail. When it scrolls into view, a signal traces down the rail layer by
 * layer twice, then rests; each tap replays it once. Tap a system to read what
 * it does, right under its layer.
 */
export function TopologyStack() {
  const [selected, setSelected] = useState<string | null>(null);
  // 0 = not started; each new value remounts the list, restarting the trace.
  const [run, setRun] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun((r) => r || 1);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Frame label="Access topology" footer={<span>Tap a system to see what it does</span>}>
      <ol
        key={run}
        ref={listRef}
        data-tracing={run === 0 ? undefined : run === 1 ? "" : "once"}
        className="relative px-3 py-1.5"
      >
        {topologyLayers.map((layer, li) => {
          const nodes = topologyNodes.filter((n) => n.layer === layer.id).sort((a, b) => a.x - b.x);
          const open = nodes.find((n) => n.id === selected);
          const detailId = `topo-m-${layer.id}`;
          return (
            <li
              key={layer.id}
              style={{ "--i": li } as CSSProperties}
              className="relative grid grid-cols-[4.75rem_minmax(0,1fr)] gap-x-2 border-b border-line py-2 last:border-b-0"
            >
              {/* Rail from this layer's marker to the next one's. */}
              {li < topologyLayers.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="trace-seg absolute top-[1.3875rem] left-[calc(0.76875rem-0.5px)] h-full w-px bg-line-strong"
                />
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "trace-node absolute top-[0.95rem] left-[0.55rem] size-[0.4375rem] border",
                  open ? "border-accent bg-accent" : "border-fg-subtle bg-surface",
                )}
              />
              <p className="meta pt-1.5 pl-5 text-[0.6875rem] text-fg-subtle">
                <span className="text-accent">L{li}</span> {layer.label === "Applications" ? "Apps" : layer.label}
              </p>
              <div className="flex flex-wrap gap-1">
                {nodes.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    aria-pressed={selected === n.id}
                    aria-controls={detailId}
                    onClick={() => {
                      setSelected((s) => (s === n.id ? null : n.id));
                      setRun((r) => r + 1);
                    }}
                    className={cn(
                      "trace-chip inline-flex min-h-8 items-center gap-1.5 rounded-[3px] border px-2 text-[0.8125rem] font-medium transition-colors",
                      selected === n.id ? "border-accent bg-accent-soft text-fg" : "border-line-strong bg-surface text-fg-muted",
                    )}
                  >
                    {n.layer === "user" ? <Users size={13} aria-hidden="true" className="text-accent" /> : null}
                    {n.label}
                  </button>
                ))}
              </div>
              <div id={detailId} aria-live="polite" className="col-span-2">
                {open ? (
                  <p className="mt-2 pl-5 text-sm leading-relaxed text-fg-muted">
                    <span className="meta mr-2 text-accent">{open.role}</span>
                    {open.description}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </Frame>
  );
}
