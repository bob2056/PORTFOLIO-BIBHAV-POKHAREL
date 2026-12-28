import { Skill, SkillCategory } from '@/types';

// The stored categories, shown as the six groups from the requirements.
// The order also decides which group keeps a skill that was entered twice.
const GROUPS: { label: string; categories: SkillCategory[] }[] = [
  { label: 'Programming Languages', categories: ['Programming'] },
  { label: 'Database Technologies', categories: ['Database'] },
  { label: 'Frontend Development', categories: ['Frontend'] },
  { label: 'Backend Development', categories: ['Backend'] },
  { label: 'Development Tools', categories: ['Tools', 'DevOps'] },
  { label: 'Additional Technical Knowledge', categories: ['AI / Machine Learning'] },
];

const DISPLAY_ORDER = [
  'Frontend Development',
  'Backend Development',
  'Database Technologies',
  'Programming Languages',
  'Development Tools',
  'Additional Technical Knowledge',
];

// "JavaScript (ES6+)" and "JavaScript", or "Docker & Containers" and "Docker", are one skill
const key = (name: string) => name.replace(/\(.*?\)| & containers/gi, '').trim().toLowerCase();

export const groupSkills = (skills: Skill[]) => {
  const seen = new Set<string>();
  return GROUPS.map(({ label, categories }) => ({
    label,
    skills: skills
      .filter((skill) => categories.includes(skill.category))
      .filter((skill) => {
        if (seen.has(key(skill.name))) return false;
        seen.add(key(skill.name));
        return true;
      }),
  }))
    .filter((group) => group.skills.length > 0)
    .sort((a, b) => DISPLAY_ORDER.indexOf(a.label) - DISPLAY_ORDER.indexOf(b.label));
};
