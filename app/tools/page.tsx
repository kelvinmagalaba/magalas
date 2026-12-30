import { Suspense } from "react";
import Tools from "./Tools";
export const metadata = {
  title: "Creative tools and motion",
  description:
    "Test motion effects, edit text animations and check color contrast.",
};
export default function ToolsPage() {
  return (
    <Suspense>
      <Tools />
    </Suspense>
  );
}
