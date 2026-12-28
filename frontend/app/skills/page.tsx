import React from 'react';
import type { Metadata } from 'next';
import { Skills } from '@/components/Skills';
import { getSkills } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Skills & Technical Proficiencies | Bibhav Pokharel',
  description:
    'Detailed overview of programming languages, full-stack frameworks, databases, and development tools mastered by Bibhav Pokharel.',
};

export default async function SkillsPage() {
  const skills = await getSkills();

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Skills skills={skills} isPageTitle />

      </div>
    </div>
  );
}
