import type { Metadata } from "next";
import AboutStudioPage from "@/components/AboutStudioPage";

export const metadata: Metadata = {
  title: "About MAGALAS — Studio Story & Principles",
  description:
    "Technology, design and business thinking united in one studio — serving Tanzania and international markets.",
};

export default function AboutPage() {
  return <AboutStudioPage />;
}
