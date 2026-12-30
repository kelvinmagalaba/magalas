import { notFound } from "next/navigation";
import { studies } from "@/lib/studio";
import Scene from "./Scene";

export const generateStaticParams = () => studies.map((s) => ({ slug: s.id }));
export const metadata = {
  title: "Interactive website concept",
  robots: { index: false },
};
export default async function Concept({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = studies.find((s) => s.id === slug);
  if (!study) notFound();
  return <Scene study={study} />;
}
