import { LibraryIndex } from "@/components/docs/library-index";
import { DocsNav } from "@/components/docs/docs-nav";

export default function ComponentsPage() {
  return (
    <div className="docs">
      <DocsNav />
      <LibraryIndex
        kind="component"
        title="Componenten"
        lead="Gesorteerd op taak: eerst wat je het vaakst nodig hebt bij een ontwerpkeuze."
      />
    </div>
  );
}
