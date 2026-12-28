import { Request, Response, NextFunction } from 'express';
import { Project, IProject } from '../models/Project';
import { slugify } from '../utils/slugify';

// Fallback seed projects if database is empty/offline
export const DEFAULT_PROJECTS: Partial<IProject>[] = [
  {
    title: 'E-Commerce Platform',
    slug: 'ecommerce-platform',
    shortDescription:
      'E-commerce web app with a Next.js storefront and admin panel on a TypeScript / Express API.',
    fullDescription:
      'A full-stack e-commerce project: a Next.js storefront and admin panel for brands, categories and banners, backed by a TypeScript / Express API with JWT authentication, role-based access, image uploads and real-time chat over Socket.IO.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Express', 'MongoDB', 'PostgreSQL', 'Socket.IO', 'Tailwind CSS'],
    category: 'Full Stack',
    image: '',
    githubUrl: 'https://github.com/bob2056/Ecommerce-simple-crud-app',
    liveUrl: '',
    featured: true,
  },
  {
    title: 'Data Visualization & ML Analytics Case Study',
    slug: 'data-visualization-ml-analytics',
    shortDescription:
      'Exploratory data analysis, statistical modeling, and machine learning visualization pipelines in Python.',
    fullDescription:
      'Advanced exploratory data analysis and predictive modeling using Python, Pandas, Matplotlib, Seaborn, and Scikit-learn. Explores clustering, feature correlation analysis, and regression modeling with comprehensive visual reports.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    category: 'AI/ML',
    image: '/projects/data-viz.jpg',
    githubUrl: 'https://github.com/bob2056/Data-visualization-case-2-',
    liveUrl: '',
    featured: true,
  },
];

// GET /api/projects
export const getProjects = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { category, featured, search } = req.query;
    const filter: Partial<IProject> = {};

    if (category && category !== 'All') {
      filter.category = String(category) as IProject['category'];
    }

    if (featured !== undefined) {
      filter.featured = featured === 'true';
    }

    const projects = await Project.find(filter, {
      orderBy: '"featured" DESC, "createdAt" DESC',
      search:
        search && typeof search === 'string'
          ? {
              sql: `to_tsvector('english', "title" || ' ' || "shortDescription" || ' ' || "fullDescription") @@ websearch_to_tsquery('english', ?)`,
              value: search,
            }
          : undefined,
    });

    if (projects.length === 0 && (!category || category === 'All') && !search) {
      // If DB has no projects yet, return fallback projects
      let result = DEFAULT_PROJECTS;
      if (featured === 'true') {
        result = result.filter((p) => p.featured);
      }
      res.status(200).json({ success: true, count: result.length, data: result });
      return;
    }

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    // If DB is unreachable, return fallback projects gracefully
    let result = DEFAULT_PROJECTS;
    const { category, featured } = req.query;
    if (category && category !== 'All') {
      result = result.filter((p) => p.category === category);
    }
    if (featured === 'true') {
      result = result.filter((p) => p.featured);
    }
    res.status(200).json({ success: true, count: result.length, data: result });
  }
};

// GET /api/projects/:slug
export const getProjectBySlug = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const slug = String(req.params.slug);
    let project = await Project.findOne({ slug });

    if (!project) {
      const fallback = DEFAULT_PROJECTS.find((p) => p.slug === slug);
      if (fallback) {
        res.status(200).json({ success: true, data: fallback });
        return;
      }
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    res.status(200).json({ success: true, data: project });
  } catch (error) {
    const slug = String(req.params.slug);
    const fallback = DEFAULT_PROJECTS.find((p) => p.slug === slug);
    if (fallback) {
      res.status(200).json({ success: true, data: fallback });
      return;
    }
    next(error);
  }
};

// POST /api/projects (Protected)
export const createProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { title, shortDescription, fullDescription, problem, tradeoff, technologies, category, image, githubUrl, liveUrl, featured } = req.body;

    let slug = req.body.slug ? slugify(req.body.slug) : slugify(title || '');

    // Verify unique slug
    let existing = await Project.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const techArray = Array.isArray(technologies)
      ? technologies
      : typeof technologies === 'string'
      ? technologies.split(',').map((t) => t.trim())
      : [];

    const project = await Project.create({
      title,
      slug,
      shortDescription,
      fullDescription,
      problem,
      tradeoff,
      technologies: techArray,
      category: category || 'Full Stack',
      image: image || '/project-placeholder.jpg',
      githubUrl: githubUrl || '',
      liveUrl: liveUrl || '',
      featured: Boolean(featured),
    });

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/projects/:id (Protected)
export const updateProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = String(req.params.id);

    if (req.body.title && !req.body.slug) {
      req.body.slug = slugify(req.body.title);
    }

    if (req.body.technologies && typeof req.body.technologies === 'string') {
      req.body.technologies = req.body.technologies.split(',').map((t: string) => t.trim());
    }

    const project = await Project.update(id, req.body);

    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:id (Protected)
export const deleteProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!(await Project.remove(id))) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/projects/upload-image (Protected)
export const uploadProjectImage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ success: false, message: 'No image file uploaded' });
      return;
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    res.status(200).json({
      success: true,
      imageUrl,
      message: 'Project image uploaded successfully',
    });
  } catch (error) {
    next(error);
  }
};
