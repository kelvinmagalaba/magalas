import type { Metadata } from "next";
import WebsitesCatalogPage from "@/components/WebsitesCatalogPage";

export const metadata: Metadata = {
  title: "Websites — Prompts & Live Builds Created by MAGALAS",
  description:
    "Explore interactive website builds and copy complete recreation prompts authored by MAGALAS — free without limits.",
};

export default function WebsitesPage() {
  return <WebsitesCatalogPage />;
}
