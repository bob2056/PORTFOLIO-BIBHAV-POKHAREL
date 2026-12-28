import { table, Row } from '../config/table';

export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Programming'
  | 'AI / Machine Learning'
  | 'Tools'
  | 'DevOps';

export interface ISkill extends Row {
  name: string;
  category: SkillCategory;
  level: number; // 0 - 100
  icon: string;
  order: number;
}

export const Skill = table<ISkill>('skills', ['name', 'category', 'level', 'icon', 'order']);
