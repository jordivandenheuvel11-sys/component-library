import { DocsNav } from "@/components/docs/docs-nav";
import { LibraryIndex } from "@/components/docs/library-index";

export default function ScreensPage() {
  return (
    <div className="docs">
      <DocsNav />
      <LibraryIndex kind="screen" title="Schermen" lead="Hele views voor werk dat mensen echt doen: instellingen, overzicht, inbox en contacten." />
    </div>
  );
}
