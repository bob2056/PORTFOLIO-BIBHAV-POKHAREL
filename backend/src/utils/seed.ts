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
          "Junior Full-Stack Developer | MERN Stack",
        shortIntro:
          "Junior Full-Stack Developer with an MSc in Advanced Computer Science (Distinction) from Keele University, building web applications with React, Next.js, Node.js and Express.",
        aboutDescription:
          "I hold an MSc in Advanced Computer Science with Distinction from Keele University, studied at British International College, and a BSc in CSIT from Tribhuvan University (2019–2024). I worked as an Odoo ERP Developer Intern at Shreeram Group Pvt Ltd. My core focus is full-stack web development (Next.js, React, Node.js, Express, PostgreSQL, TypeScript). I am looking for MERN Stack and junior full-stack developer roles.",
        profileImage: "/profile.jpg",
        email: "bibhav.bale@gmail.com",
        phone: "[ADD YOUR PHONE]",
        location: "Kathmandu, Nepal / Keele, UK",
        githubUrl: "https://github.com/bob2056",
        linkedinUrl: "https://www.linkedin.com/in/bibhav-pokharel-47669a31a/",
        cvUrl: "[ADD YOUR CV]",
        personalWebsiteUrl: "https://bibhavpokharel.com",
        yearsOfExperience: "1+ Years (Academic & Practical Development)",
        availability: "Available for MERN Stack & Junior Full-Stack Roles",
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
