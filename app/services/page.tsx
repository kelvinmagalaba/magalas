import type { Metadata } from "next";
import ServicesShowcasePage from "@/components/ServicesShowcasePage";

export const metadata: Metadata = {
  title: "Services — Web Development, Software, UI/UX Design & Automation",
  description:
    "Web development, custom software systems, UI/UX design, business automation, branding and IT infrastructure by MAGALAS.",
};

export default function ServicesPage() {
  return <ServicesShowcasePage />;
}
