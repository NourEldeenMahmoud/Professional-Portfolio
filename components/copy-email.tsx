"use client";

import { useState } from "react";

export function CopyEmail({
  email,
  label,
  done,
}: {
  email: string;
  label: string;
  done: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="key"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          return;
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
    >
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
