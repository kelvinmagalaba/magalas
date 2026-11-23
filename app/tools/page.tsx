import type { Metadata } from "next";
import ToolsLabPage from "@/components/ToolsLabPage";

export const metadata: Metadata = {
  title: "Tools — Interactive Motion Lab",
  description:
    "Text motion presets, interactive surface physics and tactile cursors built by MAGALAS.",
};

export default function ToolsPage() {
  return <ToolsLabPage />;
}
