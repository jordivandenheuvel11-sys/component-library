"use client";
import { useState } from "react";
import { Button } from "../button/button";

export function CopyButton({ value, label = "Kopieer" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="secondary"
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      }}
    >
      {copied ? "Gekopieerd" : label}
    </Button>
  );
}
