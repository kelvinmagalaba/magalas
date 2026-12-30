"use client";
import { useSearchParams } from "next/navigation";
import { MotionLab } from "@/components/MotionLab";
import ToolsLabPage from "@/components/ToolsLabPage";
import { lab } from "@/lib/studio";
export default function Tools() {
  const params = useSearchParams();
  const id = lab.find((t) => t[0] === params.get("tool"))?.[0] || "text";
  return (
    <>
      <div className="mx-wrap mx-directory">
        <small className="mx-label">Creative tools</small>
        <h1>Experiment with motion.</h1>
        <a href="#text-editor" className="mx-line">
          Advanced text editor ↓
        </a>
        <MotionLab key={params.toString()} initial={id} full />
      </div>
      <div id="text-editor">
        <ToolsLabPage key={params.toString()} />
      </div>
    </>
  );
}
