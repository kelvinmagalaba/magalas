import type { Metadata } from "next";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the MAGALAS digital agency and creative platform.",
};

export default function TermsPage() {
  return (
    <>
      <section className="phero">
        <div className="container">
          <p className="eyebrow">Legal</p>
          <h1 className="phero__title">Terms of Use</h1>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="article">
            <p>
              Welcome to MAGALAS. The website previews, prompt blueprints and
              creative tools published on our platform are provided as
              inspiration and educational resources for business owners,
              designers and developers.
            </p>
            <p>
              All bespoke client software, brand identities and production
              deliverables are governed by the project agreement signed at the
              start of each engagement. For questions, contact{" "}
              <a href={`mailto:${CONTACT.email}`} className="link">
                {CONTACT.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
