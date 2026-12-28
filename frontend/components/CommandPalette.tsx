"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toggleTheme } from "@/lib/theme";
import { CONTACT_EMAIL, FALLBACK_PROJECTS, gmailComposeUrl, isListedProject } from "@/lib/utils";

export const OPEN_PALETTE_EVENT = "open-command-palette";

interface Command {
  label: string;
  group: "Page" | "Project" | "Action";
  run: () => void;
  keepOpen?: boolean;
}

const PAGES = [
  ["Home", "/"],
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Projects", "/projects"],
  ["Experience", "/experience"],
  ["Contact", "/contact"],
];

const openTab = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export const CommandPalette: React.FC = () => {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const open = () => {
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) dialogRef.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
    };
  }, []);

  const commands: Command[] = [
    ...PAGES.map(([label, href]): Command => ({ label, group: "Page", run: () => router.push(href) })),
    ...FALLBACK_PROJECTS.filter(isListedProject).map((p): Command => ({
      label: p.title,
      group: "Project",
      run: () => router.push(`/projects/${p.slug}`),
    })),
    { label: "Toggle light / dark theme", group: "Action", run: toggleTheme },
    {
      label: "Copy email address",
      group: "Action",
      keepOpen: true,
      run: () =>
        void navigator.clipboard.writeText(CONTACT_EMAIL).then(
          () => setNotice("Email copied"),
          () => setNotice(`Copy failed. Email: ${CONTACT_EMAIL}`),
        ),
    },
    { label: "Email me with Gmail", group: "Action", run: () => openTab(gmailComposeUrl()) },
    { label: "Open GitHub profile", group: "Action", run: () => openTab("https://github.com/bob2056") },
    { label: "Open LinkedIn profile", group: "Action", run: () => openTab("https://www.linkedin.com/in/bibhav-pokharel-47669a31a/") },
  ];

  const matches = commands.filter((c) =>
    `${c.group} ${c.label}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const run = (command: Command) => {
    if (!command.keepOpen) dialogRef.current?.close();
    command.run();
  };

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && matches[activeIndex]) {
      e.preventDefault();
      run(matches[activeIndex]);
    }
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && matches.length) {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      const next = (activeIndex + step + matches.length) % matches.length;
      setActiveIndex(next);
      document.getElementById(`command-${next}`)?.scrollIntoView({ block: "nearest" });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onClose={() => {
        setQuery("");
        setActiveIndex(0);
        setNotice("");
      }}
      onClick={(e) => {
        // A click on the backdrop targets the dialog element itself
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="mx-auto mt-[12vh] w-[min(36rem,calc(100%-2rem))] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0 text-slate-900 dark:text-slate-100 backdrop:bg-slate-950/70"
    >
      <input
        autoFocus
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls="command-list"
        aria-activedescendant={matches[activeIndex] ? `command-${activeIndex}` : undefined}
        aria-label="Search pages, projects and actions"
        placeholder="Search pages, projects and actions"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(0);
        }}
        onKeyDown={onInputKeyDown}
        className="w-full border-b border-slate-200 dark:border-slate-700 bg-transparent px-4 py-4 text-sm outline-none"
      />
      <ul id="command-list" role="listbox" aria-label="Results" className="max-h-80 overflow-y-auto p-2">
        {matches.map((command, i) => (
          <li
            key={command.label}
            id={`command-${i}`}
            role="option"
            aria-selected={i === activeIndex}
            onClick={() => run(command)}
            onMouseMove={() => setActiveIndex(i)}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 text-sm ${
              i === activeIndex ? "bg-slate-100 dark:bg-slate-800" : ""
            }`}
          >
            <span>{command.label}</span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{command.group}</span>
          </li>
        ))}
        {matches.length === 0 && (
          <li className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">No results</li>
        )}
      </ul>
      <p role="status" className="px-4 pb-3 text-xs font-mono text-slate-600 dark:text-slate-300 empty:hidden">
        {notice}
      </p>
    </dialog>
  );
};
