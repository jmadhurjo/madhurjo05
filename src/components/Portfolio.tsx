"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";
import { categories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

type Filter = "All" | (typeof categories)[number];

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const filters: Filter[] = ["All", ...categories];

  return (
    <section id="portfolio" className="section bg-surface">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Portfolio</p>
          <h2 className="h2">My Creative Work</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">Designs created by me. More work will be added as projects are completed.</p>
        </Reveal>

        <div role="group" aria-label="Filter portfolio by category" className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                filter === f ? "border-accent-strong bg-accent-strong text-white dark:text-[#18121f]" : "border-line bg-bg text-muted hover:border-accent/50 hover:text-accent"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-line bg-bg p-10 text-center text-muted">
            No designs in this category yet. New work will appear here soon.
          </p>
        ) : (
          <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
            {visible.map((p, i) => (
              <li key={p.id} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Open ${p.title} in full screen`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-bg shadow-card"
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-4 text-left text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span>
                      <span className="block text-sm font-semibold">{p.title}</span>
                      <span className="block text-xs text-white/80">{p.category}</span>
                    </span>
                    <Expand size={18} aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {open !== null && (
        <Lightbox items={visible} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
