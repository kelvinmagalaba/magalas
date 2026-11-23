"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  INSPIRATION_COLLECTIONS,
  type InspirationCollection,
} from "@/lib/data";
import AutoMotionRail from "./AutoMotionRail";
import { Arrow, ArrowUpRight, Lines } from "./ui";

export default function InspirationSection({
  hideHeader = false,
}: {
  hideHeader?: boolean;
} = {}) {
  const [selected, setSelected] = useState<InspirationCollection | null>(null);
  const featuredCollections = INSPIRATION_COLLECTIONS.slice(0, 4);

  return (
    <section
      id="inspiration"
      className="section section--light"
      aria-labelledby={hideHeader ? undefined : "insp-title"}
    >
      <div className="container">
        {!hideHeader && (
          <div className="shead shead--compact">
            <div>
              <p className="eyebrow" data-reveal="">
                Inspiration &amp; Design Direction
              </p>
              <h2
                id="insp-title"
                className="h2 shead__title"
                data-reveal-lines=""
              >
                <Lines
                  lines={[
                    "A space for",
                    <span key="c">
                      creative <em className="serif-accent">ideas.</em>
                    </span>,
                  ]}
                />
              </h2>
            </div>
            <p className="lead muted shead__aside" data-reveal="">
              Typography, grids and UI direction.
            </p>
          </div>
        )}

        <AutoMotionRail className="hrail--insp" ariaLabel="Inspiration collections">
          {featuredCollections.map((item) => (
            <button
              key={item.id}
              type="button"
              className="insp-tile insp-tile--compact hover-card"
              onClick={() => setSelected(item)}
            >
              <div className="insp-tile__media">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>

              <div className="insp-tile__body">
                <div className="insp-tile__meta">
                  <span>{item.category}</span>
                  <span>{item.count}</span>
                </div>
                <div className="insp-tile__row">
                  <h3 className="insp-tile__title">{item.title}</h3>
                  <span className="insp-tile__action">
                    Inspect <ArrowUpRight size={14} />
                  </span>
                </div>
                <p className="insp-tile__note">{item.note}</p>
              </div>
            </button>
          ))}
        </AutoMotionRail>

        <div className="mt-m" data-reveal="">
          <Link href="/inspiration" className="btn btn--outline btn--sm">
            All Inspiration <Arrow />
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="customizer-modal"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="preview-modal__top">
                <div>
                  <span className="eyebrow">
                    {selected.category} · {selected.count}
                  </span>
                  <h3 className="h4">{selected.title}</h3>
                </div>
                <button
                  type="button"
                  className="chip"
                  onClick={() => setSelected(null)}
                >
                  Close ✕
                </button>
              </div>

              <div className="customizer-modal__grid">
                <div
                  className="customizer-stage"
                  style={{ padding: 0, overflow: "hidden" }}
                >
                  <img
                    src={selected.image}
                    alt={selected.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      maxHeight: 420,
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div className="customizer-controls">
                  <p className="eyebrow">Curatorial Note</p>
                  <p className="lead">{selected.note}</p>

                  <div>
                    <p className="eyebrow mb-s">Design Tokens &amp; Specs</p>
                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
                    >
                      {selected.tokens.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 10,
                      marginTop: "auto",
                    }}
                  >
                    <Link
                      href="/inspiration"
                      className="btn btn--primary btn--sm"
                    >
                      Open Full Archive <Arrow />
                    </Link>
                    <Link href="/start" className="btn btn--outline btn--sm">
                      Apply to My Project
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
