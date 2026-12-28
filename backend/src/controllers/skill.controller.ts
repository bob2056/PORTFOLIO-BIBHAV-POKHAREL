import { Request, Response, NextFunction } from 'express';
import { Skill, ISkill, SkillCategory } from '../models/Skill';

export const DEFAULT_SKILLS: Partial<ISkill>[] = [
  { name: 'React', category: 'Frontend', level: 80, icon: 'code', order: 1 },
  { name: 'Next.js', category: 'Frontend', level: 80, icon: 'code', order: 2 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 80, icon: 'code', order: 3 },
  { name: 'shadcn/ui', category: 'Frontend', level: 80, icon: 'code', order: 4 },
  { name: 'Responsive Web Design', category: 'Frontend', level: 80, icon: 'code', order: 5 },
  { name: 'Node.js', category: 'Backend', level: 80, icon: 'code', order: 1 },
  { name: 'Express.js', category: 'Backend', level: 80, icon: 'code', order: 2 },
  { name: 'RESTful APIs', category: 'Backend', level: 80, icon: 'code', order: 3 },
  { name: 'API Integration', category: 'Backend', level: 80, icon: 'code', order: 4 },
  { name: 'Middleware', category: 'Backend', level: 80, icon: 'code', order: 5 },
  { name: 'CRUD', category: 'Backend', level: 80, icon: 'code', order: 6 },
  { name: 'Axios', category: 'Backend', level: 80, icon: 'code', order: 7 },
  { name: 'JWT Authentication', category: 'Backend', level: 80, icon: 'code', order: 8 },
  { name: 'Role-Based Access Control', category: 'Backend', level: 80, icon: 'code', order: 9 },
  { name: 'Socket.IO', category: 'Backend', level: 80, icon: 'code', order: 10 },
  { name: 'File Uploads', category: 'Backend', level: 80, icon: 'code', order: 11 },
  { name: 'Email Integration', category: 'Backend', level: 80, icon: 'code', order: 12 },
  { name: 'Validation & Error Handling', category: 'Backend', level: 80, icon: 'code', order: 13 },
  { name: 'CMS Development', category: 'Backend', level: 80, icon: 'code', order: 14 },
  { name: 'PostgreSQL', category: 'Database', level: 80, icon: 'code', order: 1 },
  { name: 'MongoDB', category: 'Database', level: 80, icon: 'code', order: 2 },
  { name: 'Mongoose', category: 'Database', level: 80, icon: 'code', order: 3 },
  { name: 'Database Design', category: 'Database', level: 80, icon: 'code', order: 4 },
  { name: 'JavaScript', category: 'Programming', level: 80, icon: 'code', order: 1 },
  { name: 'TypeScript', category: 'Programming', level: 80, icon: 'code', order: 2 },
  { name: 'Python', category: 'Programming', level: 80, icon: 'code', order: 3 },
  { name: 'HTML5 & CSS3', category: 'Programming', level: 80, icon: 'code', order: 4 },
  { name: 'Git & GitHub', category: 'Tools', level: 80, icon: 'code', order: 1 },
  { name: 'Linux', category: 'Tools', level: 80, icon: 'code', order: 2 },
  { name: 'Postman', category: 'Tools', level: 80, icon: 'code', order: 3 },
  { name: 'npm', category: 'Tools', level: 80, icon: 'code', order: 4 },
  { name: 'Vercel', category: 'Tools', level: 80, icon: 'code', order: 5 },
  { name: 'Odoo', category: 'Tools', level: 80, icon: 'code', order: 6 },
  { name: 'AI API Integration', category: 'AI / Machine Learning', level: 80, icon: 'code', order: 1 },
];

// GET /api/skills
export const getSkills = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { category } = req.query;
    const filter: Partial<ISkill> = {};
    if (category && category !== 'All') {
      filter.category = String(category) as SkillCategory;
    }

    let skills = await Skill.find(filter, { orderBy: '"order", "name"' });

    if (skills.length === 0 && (!category || category === 'All')) {
      res.status(200).json({ success: true, count: DEFAULT_SKILLS.length, data: DEFAULT_SKILLS });
      return;
    }

    res.status(200).json({ success: true, count: skills.length, data: skills });
  } catch (error) {
    let result = DEFAULT_SKILLS;
    const { category } = req.query;
    if (category && category !== 'All') {
      result = result.filter((s) => s.category === category);
    }
    res.status(200).json({ success: true, count: result.length, data: result });
  }
};

// POST /api/skills (Protected)
export const createSkill = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { name, category, level, icon, order } = req.body;
    const skill = await Skill.create({
      name,
      category,
      level: Number(level) || 80,
      icon: icon || 'code',
      order: Number(order) || 0,
    });

    res.status(201).json({
      success: true,
      message: 'Skill created successfully',
      data: skill,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/skills/:id (Protected)
export const updateSkill = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = String(req.params.id);
    const skill = await Skill.update(id, req.body);

    if (!skill) {
      res.status(404).json({ success: false, message: 'Skill not found' });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Skill updated successfully',
      data: skill,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/skills/:id (Protected)
export const deleteSkill = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!(await Skill.remove(id))) {
      res.status(404).json({ success: false, message: 'Skill not found' });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Skill deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
