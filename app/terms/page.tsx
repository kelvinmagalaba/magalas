import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Editable draft terms of service for the MAGALAS website, project inquiries and digital studio engagements.",
};

export default function TermsPage() {
  return (
    <>
      <section className="phero">
        <div className="container">
          <p className="eyebrow">Legal · Editable Draft</p>
          <h1 className="phero__title">Terms of Service</h1>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="article">
            <p className="muted" style={{ fontSize: 13 }}>
              Draft studio terms — review and customise with your legal advisor before
              commercial launch.
            </p>
            <h2>1. Website Use &amp; Showcases</h2>
            <p>
              This website introduces MAGALAS services, selected projects, interactive
              website concepts, and studio contact channels. Interactive previews and
              concept showcases are presented for demonstration and exploration.
            </p>
            <h2>2. Inquiries, Proposals &amp; Commercial Agreements</h2>
            <p>
              Submitting a project inquiry or consultation request through this website
              does not create a binding contract, quotation, or payment obligation. Formal
              project scope, timelines, deliverables, and payment terms are confirmed in a
              separate written proposal or client agreement after discovery.
            </p>
            <h2>3. Intellectual Property</h2>
            <p>
              Unless otherwise stated in a signed client agreement, MAGALAS retains
              ownership of its brand identity, website design, studio tools, and proprietary
              products. Ownership and licensing of custom client deliverables are governed
              by the applicable project contract.
            </p>
            <h2>4. Contact</h2>
            <p>
              For questions regarding these draft terms, contact{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="link">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
