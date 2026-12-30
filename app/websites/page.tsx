import { Suspense } from "react";
import Directory from "./Directory";
export const metadata = {
  title: "Websites",
  description:
    "Preview and personalize MAGALAS website concepts and explore the demo library.",
};
export default function WebsitesPage() {
  return (
    <div className="mx-wrap mx-directory">
      <div className="mx-label">Websites　/　Interactive concepts</div>
      <h1>Find a direction for your website.</h1>
      <Suspense>
        <Directory />
      </Suspense>
    </div>
  );
}
