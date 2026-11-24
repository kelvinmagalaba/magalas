"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, type ProjectCategory } from "@/lib/data";
import { ProjectCard } from "./ProjectMock";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Websites",
  "Software & Systems",
  "Digital Products",
  "Creative Design",
];

export default function WorkGrid() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const items =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex-between mb-m">
        <p className="eyebrow">Showing {items.length} projects</p>
        <div className="filters" role="group" aria-label="Filter projects">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className="chip"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="wgrid">
        <AnimatePresence mode="popLayout">
          {items.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
