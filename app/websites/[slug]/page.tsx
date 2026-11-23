import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WEBSITE_PROMPTS } from "@/lib/website-prompts";
import WebsitePromptDetailView from "@/components/WebsitePromptDetailView";
import FinalCtaSection from "@/components/FinalCtaSection";

export function generateStaticParams() {
  return WEBSITE_PROMPTS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = WEBSITE_PROMPTS.find((w) => w.slug === slug);
  if (!entry) return {};
  return {
    title: `${entry.title} — Created by MAGALAS`,
    description: entry.summary,
  };
}

export default async function WebsitePromptDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = WEBSITE_PROMPTS.find((w) => w.slug === slug);
  if (!entry) notFound();

  return (
    <>
      <WebsitePromptDetailView entry={entry} />
      <FinalCtaSection />
    </>
  );
}
