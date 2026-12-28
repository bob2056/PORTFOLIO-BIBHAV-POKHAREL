import dotenv from "dotenv";
dotenv.config();

import { createSchema, pool } from "../config/database";
import { Admin, createAdmin } from "../models/Admin";
import { Profile } from "../models/Profile";
import { Project } from "../models/Project";
import { Skill } from "../models/Skill";
import { DEFAULT_PROJECTS } from "../controllers/project.controller";
import { DEFAULT_SKILLS } from "../controllers/skill.controller";

const seedDatabase = async () => {
  console.log("[Seed] Connecting to PostgreSQL.");

  try {
    await createSchema();
    console.log("[Seed] Connected to PostgreSQL.");

    // 1. Seed Admin
    const adminCount = await Admin.count();
    if (adminCount === 0) {
      const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
      const password = process.env.ADMIN_PASSWORD;
      if (!email || !password || password.length < 12) {
        throw new Error(
          "Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) to create the initial admin.",
        );
      }

      await createAdmin(email, password);
      console.log(`[Seed] Created initial Admin account: ${email}`);
    } else {
      console.log(`[Seed] Admin already exists (${adminCount} found).`);
    }

    // 2. Seed Profile
    const profileCount = await Profile.count();
    if (profileCount === 0) {
      await Profile.create({
        fullName: "Bibhav Pokharel",
        professionalTitle:
          "Advanced Computing Student | Full-Stack PERN & AI/ML Developer",
        shortIntro:
          "Passionate Advanced Computing student and Software Developer specializing in full-stack PERN (PostgreSQL, Express, React, Node.js, Next.js) web applications and applied AI / Machine Learning solutions.",
        aboutDescription:
          "I am an MSc Advanced Computing student at Keele University / British College, with a BSc in CSIT from Tribhuvan University (2019-2023). My core focus centers on modern full-stack PERN engineering (Next.js, React, Node.js, Express, PostgreSQL, TypeScript) and applied AI / Machine Learning pipelines in Python (Scikit-learn, neural networks, predictive modeling, NLP). Currently seeking opportunities as a Full-Stack PERN Developer, AI/ML Engineer, or Software Engineer.",
        profileImage: "/profile.jpg",
        email: "bibhav.bale@gmail.com",
        phone: "[ADD YOUR PHONE]",
        location: "Kathmandu, Nepal / Keele, UK",
        githubUrl: "https://github.com/bob2056",
        linkedinUrl: "https://www.linkedin.com/in/bibhav-pokharel-47669a31a/",
        cvUrl: "[ADD YOUR CV]",
        personalWebsiteUrl: "https://bibhavpokharel.com",
        yearsOfExperience: "1+ Years (Academic & Practical Development)",
        availability: "Available for Full-Stack PERN & AI/ML Developer Roles",
      });
      console.log("[Seed] Created default Profile for Bibhav Pokharel.");
    } else {
      console.log(`[Seed] Profile already exists.`);
    }

    // 3. Seed Projects
    const projectCount = await Project.count();
    if (projectCount === 0) {
      for (const project of DEFAULT_PROJECTS) await Project.create(project);
      console.log(`[Seed] Seeded ${DEFAULT_PROJECTS.length} default projects.`);
    } else {
      console.log(`[Seed] Projects already exist (${projectCount} found).`);
    }

    // 4. Seed Skills
    const skillCount = await Skill.count();
    if (skillCount === 0) {
      for (const skill of DEFAULT_SKILLS) await Skill.create(skill);
      console.log(`[Seed] Seeded ${DEFAULT_SKILLS.length} default skills.`);
    } else {
      console.log(`[Seed] Skills already exist (${skillCount} found).`);
    }

    console.log("[Seed] Database seeding completed successfully! ✨");
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("[Seed] Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
