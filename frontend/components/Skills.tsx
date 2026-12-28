import React from 'react';
import Link from 'next/link';
import { Skill } from '@/types';
import { FALLBACK_SKILLS } from '@/lib/utils';
import { groupSkills } from '@/lib/skills';

interface SkillsProps {
  skills?: Skill[];
  isPageTitle?: boolean;
  compact?: boolean;
}

export const Skills: React.FC<SkillsProps> = ({ skills = FALLBACK_SKILLS, isPageTitle = false, compact = false }) => {
  const Title = isPageTitle ? 'h1' : 'h2';
  const GroupTitle = isPageTitle ? 'h2' : 'h3';

  return (
    <section id="skills" className={compact ? 'py-14 border-t border-line' : ''}>
      <div className={compact ? 'max-w-6xl mx-auto px-4 sm:px-6' : ''}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Title className={`${isPageTitle ? 'heading-page' : 'heading-section'} text-fg`}>Skills</Title>
          {compact && (
            <Link href="/skills" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
              View skills page
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {groupSkills(skills).map((group) => (
            <div key={group.label} className="rounded-xl border border-line bg-card p-5">
              <GroupTitle className="mb-3 text-sm font-semibold text-fg">{group.label}</GroupTitle>
              <ul className="flex flex-wrap gap-2 font-mono text-xs">
                {group.skills.map((skill) => (
                  <li key={skill._id || skill.name} className="rounded-md bg-muted px-2.5 py-1.5 text-fg">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
