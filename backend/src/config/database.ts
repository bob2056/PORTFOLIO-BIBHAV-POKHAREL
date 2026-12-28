import { Pool } from "pg";

export const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://postgres@127.0.0.1:5432/bibhav_portfolio",
  connectionTimeoutMillis: 5000,
});

// An idle connection can drop; without a listener that would crash the process
pool.on("error", (error) => {
  console.error("[PostgreSQL] Connection error:", error.message);
});

const COMMON = `
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()`;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS admins (${COMMON},
  "email" text NOT NULL UNIQUE CHECK ("email" <> ''),
  "password" text NOT NULL,
  "role" text NOT NULL DEFAULT 'admin' CHECK ("role" = 'admin')
);
CREATE TABLE IF NOT EXISTS contacts (${COMMON},
  "name" text NOT NULL CHECK (char_length("name") BETWEEN 1 AND 100),
  "email" text NOT NULL CHECK ("email" <> ''),
  "subject" text NOT NULL CHECK (char_length("subject") BETWEEN 1 AND 200),
  "message" text NOT NULL CHECK (char_length("message") BETWEEN 1 AND 5000),
  "status" text NOT NULL DEFAULT 'unread' CHECK ("status" IN ('unread', 'read', 'replied'))
);
CREATE TABLE IF NOT EXISTS profiles (${COMMON},
  "fullName" text NOT NULL CHECK ("fullName" <> ''),
  "professionalTitle" text NOT NULL CHECK ("professionalTitle" <> ''),
  "shortIntro" text NOT NULL CHECK ("shortIntro" <> ''),
  "aboutDescription" text NOT NULL CHECK ("aboutDescription" <> ''),
  "profileImage" text NOT NULL DEFAULT '/profile.jpg',
  "email" text NOT NULL CHECK ("email" <> ''),
  "phone" text NOT NULL DEFAULT '',
  "location" text NOT NULL DEFAULT '',
  "githubUrl" text NOT NULL DEFAULT '',
  "linkedinUrl" text NOT NULL DEFAULT '',
  "cvUrl" text NOT NULL DEFAULT '',
  "personalWebsiteUrl" text NOT NULL DEFAULT '',
  "yearsOfExperience" text NOT NULL DEFAULT '',
  "availability" text NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS projects (${COMMON},
  "title" text NOT NULL CHECK ("title" <> ''),
  "slug" text NOT NULL UNIQUE CHECK ("slug" <> ''),
  "shortDescription" text NOT NULL CHECK ("shortDescription" <> ''),
  "fullDescription" text NOT NULL CHECK ("fullDescription" <> ''),
  "problem" text NOT NULL DEFAULT '',
  "tradeoff" text NOT NULL DEFAULT '',
  "technologies" text[] NOT NULL DEFAULT '{}',
  "category" text NOT NULL DEFAULT 'Full Stack'
    CHECK ("category" IN ('Frontend', 'Backend', 'Full Stack', 'AI/ML', 'Other')),
  "image" text NOT NULL DEFAULT '/project-placeholder.jpg',
  "githubUrl" text NOT NULL DEFAULT '',
  "liveUrl" text NOT NULL DEFAULT '',
  "featured" boolean NOT NULL DEFAULT false
);
CREATE TABLE IF NOT EXISTS skills (${COMMON},
  "name" text NOT NULL CHECK ("name" <> ''),
  "category" text NOT NULL CHECK ("category" IN
    ('Frontend', 'Backend', 'Database', 'Programming', 'AI / Machine Learning', 'Tools', 'DevOps')),
  "level" integer NOT NULL DEFAULT 80 CHECK ("level" BETWEEN 0 AND 100),
  "icon" text NOT NULL DEFAULT 'code',
  "order" integer NOT NULL DEFAULT 0
);`;

export const createSchema = async (): Promise<void> => {
  await pool.query(SCHEMA);
};

export const connectDB = async (): Promise<void> => {
  try {
    await createSchema();
    console.log("[PostgreSQL] Connected and tables are ready.");
  } catch (error) {
    console.error(
      "[PostgreSQL] Connection error:",
      error instanceof Error ? error.message : error,
    );
    console.warn(
      "[PostgreSQL] Note: Backend will continue running. Please make sure PostgreSQL is running or check your DATABASE_URL.",
    );
  }
};
