"use client";

import { useState } from "react";
import { CodeBlock } from "@/registry/components/code-block/code-block";
import { Demo } from "@/components/docs/demos";

export function PreviewPanel({ id, usage }: { id: string; usage: string }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Voorbeeld">
        <button type="button" role="tab" aria-selected={tab === "preview"} onClick={() => setTab("preview")}>Voorbeeld</button>
        <button type="button" role="tab" aria-selected={tab === "code"} onClick={() => setTab("code")}>Code</button>
      </div>
      {tab === "preview" ? (
        <div className="preview" key={tab}>
          <Demo id={id} />
        </div>
      ) : (
        <div className="preview-code" key={tab}>
          <CodeBlock code={usage} />
        </div>
      )}
    </div>
  );
}
