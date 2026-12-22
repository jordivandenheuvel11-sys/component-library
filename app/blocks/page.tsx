import { DocsNav } from "@/components/docs/docs-nav";
import { LibraryIndex } from "@/components/docs/library-index";

export default function BlocksPage() {
  return (
    <div className="docs">
      <DocsNav />
      <LibraryIndex kind="block" title="Blokken" lead="Afgeronde flows. Kies een blok als je een heel stuk pagina nodig hebt." />
    </div>
  );
}
