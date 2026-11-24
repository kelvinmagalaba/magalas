import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Editable draft privacy policy explaining how MAGALAS handles project inquiries and consultation requests.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="phero">
        <div className="container">
          <p className="eyebrow">Legal · Editable Draft</p>
          <h1 className="phero__title">Privacy Policy</h1>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="article">
            <p className="muted" style={{ fontSize: 13 }}>
              Draft studio policy — review and customise with your legal advisor before
              commercial launch.
            </p>
            <h2>1. Information We Collect</h2>
            <p>
              When you submit a project inquiry, consultation request, email, or WhatsApp
              message to MAGALAS, we collect only the contact and project details you
              choose to share—such as your name, email address, phone or WhatsApp number,
              company name, project scope, preferred budget range, and timeline.
            </p>
            <h2>2. How We Use Your Information</h2>
            <p>
              We use the information you submit solely to review your request, respond to
              your inquiry, schedule discovery conversations, prepare tailored project
              proposals, and deliver agreed digital services.
            </p>
            <h2>3. Sharing &amp; Storage</h2>
            <p>
              MAGALAS does not sell, rent, or trade your personal or business contact
              details to third parties. Where backend databases or email notification
              providers are configured, data is transmitted securely and restricted to
              authorised team members.
            </p>
            <h2>4. Updating or Deleting Your Information</h2>
            <p>
              You may request access to, correction of, or removal of your submitted
              inquiry records at any time by contacting{" "}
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
