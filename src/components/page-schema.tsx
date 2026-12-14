import type { PagePath } from "@/config/pages";
import { pageGraph } from "@/lib/structured-data";

export function PageSchema({ path, mainEntity }: { path: PagePath; mainEntity?: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraph(path, mainEntity)).replace(/</g, "\\u003c") }}
    />
  );
}
