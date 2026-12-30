"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import dynamic from "next/dynamic";
import Explorer from "@/components/Explorer";
import { Arrow } from "@/components/ui";
import Link from "next/link";
import { WEBSITE_SHOWCASE } from "@/lib/data";
const Archive = dynamic(() => import("@/components/WebsitesCatalogPage"));
export default function Directory() {
  const params = useSearchParams();
  const [view, open] = useState(false);
  const [q, query] = useState("");
  const filtered = WEBSITE_SHOWCASE.filter((s) =>
    (s.title + " " + s.category).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <Explorer initial={params.get("site") ?? ""} />
      <div className="mx-archive" id="archive">
        <div className="mx-heading">
          <div>
            <small className="mx-label">More experiments</small>
            <h2>Demo archive.</h2>
          </div>
          <button
            className="mx-line"
            aria-expanded={view}
            onClick={() => open(!view)}
          >
            {view ? "Show list" : "Load live gallery"} <Arrow size={18} />
          </button>
        </div>
        <p>
          Some older demos use external images and fonts. Open a demo to see its
          full prompt.
        </p>
        {view ? (
          <Archive />
        ) : (
          <>
            <input
              type="search"
              value={q}
              placeholder="Search the archive"
              aria-label="Search the archive"
              onChange={(e) => query(e.target.value)}
            />
            {!filtered.length && <p>No matching demos.</p>}
            {filtered.map((s) => (
              <Link key={s.slug} href={"/websites/" + s.slug}>
                <span>{s.title}</span>
                <small>{s.category}</small>
                <Arrow size={20} />
              </Link>
            ))}
          </>
        )}
      </div>
    </>
  );
}
