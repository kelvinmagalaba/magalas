import type { Metadata } from "next";
import WorkShowcasePage from "@/components/WorkShowcasePage";

export const metadata: Metadata = {
  title: "Our Work — JoyVite, Seating, BMS & Case Studies",
  description:
    "Explore MAGALAS software products, business management systems (BMS), JoyVite, Seating Management and digital case studies.",
};

export default function WorkPage() {
  return <WorkShowcasePage />;
}
