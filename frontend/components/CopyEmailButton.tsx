"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/utils";

const LABELS = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Copy failed, select the address above",
};

export const CopyEmailButton: React.FC = () => {
  const [status, setStatus] = useState<keyof typeof LABELS>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = () =>
    navigator.clipboard.writeText(CONTACT_EMAIL).then(
      () => setStatus("copied"),
      () => setStatus("failed"),
    );

  const Icon = status === "copied" ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-xs font-mono text-fg-muted hover:border-accent transition-colors cursor-pointer"
    >
      <Icon className="w-3.5 h-3.5" />
      <span aria-live="polite">{LABELS[status]}</span>
    </button>
  );
};
