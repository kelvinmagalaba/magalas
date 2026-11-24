"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { PROJECTS, type ProjectCategory } from "@/lib/data";
import { gsap, ScrollTrigger, useGSAP, isDesktop, motionOK } from "@/lib/gsap";
import { ProjectCard } from "./ProjectMock";
import { Arrow, Lines } from "./ui";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Websites",
  "Software & Systems",
  "Digital Products",
  "Creative Design",
];

export default function WorkSection() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [index, setIndex] = useState(1);
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  const items =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useGSAP(
    () => {
      const root = rootRef.current;
      const track = trackRef.current;
      if (!root || !track) return;

      gsap.set(track, { x: 0 });
      if (barRef.current) gsap.set(barRef.current, { scaleX: 1 / Math.max(items.length, 1) });
      setIndex(1);

      if (!isDesktop() || !motionOK()) return;

      const getMaxScroll = () => Math.max(0, track.scrollWidth - window.innerWidth);
      if (getMaxScroll() <= 40) return;

      root.classList.add("is-pinned");

      const tween = gsap.to(track, {
        x: () => -getMaxScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(getMaxScroll(), 500)}`,
          onUpdate: (self) => {
            const p = self.progress;
            const current = Math.min(
              items.length,
              Math.max(1, Math.round(p * (items.length - 1)) + 1)
            );
            setIndex(current);
            if (barRef.current) {
              const minScale = 1 / Math.max(items.length, 1);
              gsap.set(barRef.current, {
                scaleX: minScale + p * (1 - minScale),
              });
            }
          },
        },
      });

      return () => {
        root.classList.remove("is-pinned");
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: rootRef, dependencies: [filter, items.length] }
  );

  const handleFilter = (cat: "All" | ProjectCategory) => {
    setFilter(cat);
    window.setTimeout(() => ScrollTrigger.refresh(), 80);
  };

  return (
    <section ref={rootRef} id="work" className="section section--light work" aria-labelledby="work-title">
      <div className="container">
        <div className="work__head">
          <div>
            <p className="eyebrow" data-reveal="">
              Selected Work
            </p>
            <h2 id="work-title" className="h2 shead__title" data-reveal-lines="">
              <Lines lines={["Work that speaks", "for itself."]} />
            </h2>
          </div>

          <div className="filters" role="group" aria-label="Filter projects by category" data-reveal="">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className="chip"
                aria-pressed={filter === cat}
                onClick={() => handleFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="work__viewport"
        onScroll={(e) => {
          if (isDesktop()) return;
          const el = e.currentTarget;
          const max = Math.max(1, el.scrollWidth - el.clientWidth);
          const p = el.scrollLeft / max;
          const current = Math.min(
            items.length,
            Math.max(1, Math.round(p * (items.length - 1)) + 1)
          );
          setIndex(current);
          if (barRef.current) {
            const minScale = 1 / Math.max(items.length, 1);
            barRef.current.style.transform = `scaleX(${minScale + p * (1 - minScale)})`;
          }
        }}
      >
        <div ref={trackRef} className="work__track">
          {items.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

      <div className="container">
        <div className="work__foot">
          <div className="work__progress" aria-live="polite">
            <span>
              {index} of {items.length}
            </span>
            <div className="work__bar" aria-hidden="true">
              <span ref={barRef} />
            </div>
          </div>

          <Link href="/work" className="btn btn--outline">
            View All Work <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
