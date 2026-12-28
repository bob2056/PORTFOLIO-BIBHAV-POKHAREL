import React from "react";
import { gmailComposeUrl } from '@/lib/utils';
import Link from "next/link";
import { Github, Linkedin, Mail, Terminal } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-background/50 transition-colors mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-accent text-accent-contrast flex items-center justify-center">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-fg tracking-tight">
                Bibhav Pokharel
              </span>
            </div>
            <p className="text-fg-muted text-sm leading-relaxed max-w-md">
              Junior Full-Stack Developer | MERN Stack. MSc Advanced Computer
              Science (Distinction), Keele University, and BSc CSIT graduate.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://github.com/bob2056"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-11 h-11 rounded-lg border border-line bg-card flex items-center justify-center text-fg-muted hover:text-fg hover:border-line-strong transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bibhav-pokharel-47669a31a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-11 h-11 rounded-lg border border-line bg-card flex items-center justify-center text-fg-muted hover:text-[#0077b5] dark:hover:text-[#38a3dd] hover:border-line-strong transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={gmailComposeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email Me"
                className="w-11 h-11 rounded-lg border border-line bg-card flex items-center justify-center text-fg-muted hover:text-rose-500 hover:border-line-strong transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h2 className="text-xs font-semibold text-fg uppercase tracking-wider mb-4">
              Navigation
            </h2>
            <ul className="text-sm [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
              <li>
                <Link
                  href="/"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  About Me
                </Link>
              </li>
              <li>
                <Link
                  href="/skills"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  Projects & Repositories
                </Link>
              </li>
              <li>
                <Link
                  href="/experience"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/education"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  Education
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Focus & Contact */}
          <div>
            <h2 className="text-xs font-semibold text-fg uppercase tracking-wider mb-4">
              Core Tech
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {[
                "Next.js",
                "React",
                "TypeScript",
                "Node.js",
                "Express",
                "PostgreSQL",
                "MongoDB",
                "Python",
                "Tailwind CSS",
              ].map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 rounded-md bg-muted/60 text-fg-muted font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between text-xs text-fg-muted space-y-3 sm:space-y-0">
          <p>© {currentYear} Bibhav Pokharel. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <span>Built with Next.js, Express & TypeScript</span>
            </span>
            <Link
              href="/admin"
              className="inline-flex min-h-11 items-center text-fg-muted hover:text-accent"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
