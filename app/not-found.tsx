import Link from "next/link";
import { Arrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="nf">
      <div>
        <p className="eyebrow">404 — Page Not Found</p>
        <h1 className="display mt-s">Lost in the grid.</h1>
        <p className="lead muted mt-s">
          The page you are looking for has moved or doesn&apos;t exist.
        </p>
        <div className="mt-m">
          <Link href="/" className="btn btn--primary">
            Back to Home <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
