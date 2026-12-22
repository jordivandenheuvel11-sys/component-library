"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/registry/components/copy-button/copy-button";

export function InstallCommand({ id }: { id: string }) {
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOrigin(window.location.origin));
    return () => cancelAnimationFrame(frame);
  }, []);

  const command = `npx shadcn@latest add ${origin || ""}/r/${id}.json`;

  return (
    <div className="install">
      <code>{command}</code>
      <CopyButton value={command} />
    </div>
  );
}
