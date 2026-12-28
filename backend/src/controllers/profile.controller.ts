import { Request, Response, NextFunction } from 'express';
import { Profile } from '../models/Profile';

// Default Bibhav Pokharel profile fallback if DB empty
const DEFAULT_PROFILE = {
  fullName: 'Bibhav Pokharel',
  professionalTitle: "Junior Full-Stack Developer | MERN Stack",
  shortIntro:
    "Junior Full-Stack Developer with an MSc in Advanced Computer Science (Distinction) from Keele University, building web applications with React, Next.js, Node.js and Express.",
  aboutDescription:
    "I hold an MSc in Advanced Computer Science with Distinction from Keele University, studied at British International College, and a BSc in CSIT from Tribhuvan University (2019–2024). I worked as an Odoo ERP Developer Intern at Shreeram Group Pvt Ltd. My core focus is full-stack web development (Next.js, React, Node.js, Express, PostgreSQL, TypeScript). I am looking for MERN Stack and junior full-stack developer roles.",
  profileImage: '/profile.jpg',
  email: 'bibhav.bale@gmail.com',
  phone: '[ADD YOUR PHONE]',
  location: 'Kathmandu, Nepal / Keele, UK',
  githubUrl: 'https://github.com/bob2056',
  linkedinUrl: 'https://www.linkedin.com/in/bibhav-pokharel-47669a31a/',
  cvUrl: '[ADD YOUR CV]',
  personalWebsiteUrl: 'https://bibhavpokharel.com',
  yearsOfExperience: '1+ Years (Academic & Practical Development)',
  availability: "Available for MERN Stack & Junior Full-Stack Roles",
};

// GET /api/profile
export const getProfile = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      try {
        profile = await Profile.create(DEFAULT_PROFILE);
      } catch {
        res.status(200).json({ success: true, data: DEFAULT_PROFILE });
        return;
      }
    }
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    // If DB is offline, return default profile gracefully
    res.status(200).json({ success: true, data: DEFAULT_PROFILE });
  }
};

// PUT /api/profile (Protected)
export const updateProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({ ...DEFAULT_PROFILE, ...updateData });
    } else {
      profile = await Profile.update(String(profile._id), updateData);
    }
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/profile/upload-photo (Protected)
export const uploadProfilePhoto = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: 'No image file uploaded or file rejected by validator.',
      });
      return;
    }

    const imageUrl = `/uploads/${req.file.filename}`;

    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({
        ...DEFAULT_PROFILE,
        profileImage: imageUrl,
      });
    } else {
      profile = await Profile.update(String(profile._id), { profileImage: imageUrl });
    }

    res.status(200).json({
      success: true,
      message: 'Profile photo uploaded successfully',
      imageUrl,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};
