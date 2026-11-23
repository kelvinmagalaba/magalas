import type { Metadata } from "next";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MAGALAS handles contact and project inquiry information.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="phero">
        <div className="container">
          <p className="eyebrow">Legal</p>
          <h1 className="phero__title">Privacy Policy</h1>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="article">
            <p>
              MAGALAS respects your privacy. Any information you share through our contact form, project brief or WhatsApp is used solely to respond to your inquiry and deliver our digital services.
            </p>
            <p>
              We do not sell or share your personal or business details with third parties. If you would like your inquiry records updated or deleted, contact us at{" "}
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
