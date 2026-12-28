"use client";

import React, { useState } from "react";
import Image from "next/image";

// Stock mock-ups that shipped with the site; they are not screenshots of these projects
const MOCKUPS = [
  "/project-placeholder.jpg",
  ...["blog-platform", "web-novel", "data-viz", "cloud-demo", "portfolio"].map((n) => `/projects/${n}.jpg`),
];

interface ProjectImageProps {
  src?: string;
  title: string;
  technologies: string[];
  repoUrl?: string;
  sizes: string;
  preload?: boolean;
}

// Fills a parent with a fixed height or aspect ratio, so a missing image never shifts layout
export const ProjectImage: React.FC<ProjectImageProps> = ({ src, title, technologies, repoUrl, sizes, preload }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed || MOCKUPS.includes(src)) {
    // "owner/repo" when the link points at a repository rather than a profile
    const repo = repoUrl?.match(/github\.com\/([^/]+\/[^/]+?)\/?$/)?.[1];

    return (
      <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-end gap-2 overflow-hidden px-5 pb-5">
        <div className="bg-grid absolute inset-0" />
        {repo && (
          <span className="relative break-all font-mono text-sm font-bold text-slate-900 dark:text-white">
            {repo}
          </span>
        )}
        <span className="relative truncate font-mono text-xs text-indigo-600 dark:text-cyan-400">
          {technologies.slice(0, 3).join(" / ")}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={title}
      fill
      sizes={sizes}
      preload={preload}
      onError={() => setFailed(true)}
      className="object-cover"
    />
  );
};
