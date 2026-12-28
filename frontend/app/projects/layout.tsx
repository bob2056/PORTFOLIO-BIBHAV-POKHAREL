import React from 'react';
import type { Metadata } from 'next';

// The list page is a client component, so its title lives here. Detail pages set their own.
export const metadata: Metadata = {
  title: 'Projects | Bibhav Pokharel',
  description: 'Full-stack and data projects by Bibhav Pokharel, with source code links.',
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
