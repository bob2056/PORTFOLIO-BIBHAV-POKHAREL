import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Terminal,
  Target,
  Sparkles,
  Github,
  Linkedin,
  Mail,
  CheckCircle,
} from 'lucide-react';
import { Education } from '@/components/Education';
import { getProfile } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Me | Bibhav Pokharel',
  description:
    'Learn more about Bibhav Pokharel — Junior Full-Stack Developer, MSc Advanced Computer Science (Distinction) from Keele University and BSc CSIT graduate.',
};

export default async function AboutPage() {
  const profile = await getProfile();

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono font-medium tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h1 className="heading-page text-fg">
            About Me
          </h1>
          <p className="text-fg-muted text-lg leading-relaxed">
            Computer science graduate with a Distinction-level MSc, focused on full-stack web development.
          </p>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Avatar and Quick Facts */}
          <div className="lg:col-span-4 space-y-6">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-line/80 bg-muted">
              <Image
                src={profile.profileImage}
                alt={profile.fullName}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="p-6 rounded-2xl border border-line/80 bg-card/70 space-y-4">
              <h2 className="text-sm font-mono font-bold text-fg uppercase tracking-wider">
                Quick Facts
              </h2>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs text-fg-muted font-mono block">Status</span>
                  <span className="font-medium text-fg">
                    MSc Advanced Computer Science Graduate
                  </span>
                </div>

                <div>
                  <span className="text-xs text-fg-muted font-mono block">Target Roles</span>
                  <span className="font-medium text-fg">
                    MERN Stack Intern, Junior Full-Stack Developer
                  </span>
                </div>

                <div>
                  <span className="text-xs text-fg-muted font-mono block">Location</span>
                  <span className="font-medium text-fg">
                    Kathmandu, Nepal / Keele, UK
                  </span>
                </div>

                <div>
                  <span className="text-xs text-fg-muted font-mono block">Core Tech</span>
                  <span className="font-medium text-fg">
                    React, Next.js, Node.js, Express, PostgreSQL, Python
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-line flex items-center gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-fg-muted hover:text-fg transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-xl text-xs font-semibold bg-accent text-accent-contrast hover:bg-accent-hover transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact Me</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Detailed Narrative */}
          <div className="lg:col-span-8 space-y-8">
            <div className="p-8 rounded-3xl border border-line/80 bg-card/70 space-y-6">
              <h2 className="heading-sub text-fg">
                My Story & Professional Philosophy
              </h2>

              <p className="text-base text-fg-muted leading-relaxed">
                I completed an MSc in Advanced Computer Science with Distinction from Keele University, after a Bachelor of Science in Computer Science and Information Technology (BSc CSIT) from Tribhuvan University (2019–2024).
              </p>

              <p className="text-base text-fg-muted leading-relaxed">
                During my academic studies and software development projects, I developed a passion for full-stack engineering and distributed systems. I focus on architecting responsive React and Next.js interfaces and designing resilient Node/Express APIs with PostgreSQL.
              </p>

              <p className="text-base text-fg-muted leading-relaxed">
                Simultaneously, I have built multiple full-stack web applications using React, Next.js, Node.js, Express, and PostgreSQL. I enjoy designing clean RESTful APIs, securing applications with JWT and validation layers, and crafting responsive, accessible user experiences.
              </p>

              <div className="pt-4 border-t border-line">
                <h3 className="text-lg font-bold text-fg mb-3">
                  What I Bring to a Team:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-fg-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Strong fundamental grounding in CS & Algorithms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Hands-on React, Node.js & Next.js full-stack development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Continuous learner with an eagerness to absorb feedback</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Career Goals & Focus */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-line/80 bg-card/70 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-fg">
                  Career Goals
                </h3>
                <p className="text-sm text-fg-muted leading-relaxed">
                  To secure a role as a MERN Stack or Junior Full-Stack Developer where I can deliver high-quality code, architect scalable features, and contribute to production-grade systems.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-line/80 bg-card/70 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-600 dark:text-violet-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-fg">
                  Current Learning
                </h3>
                <p className="text-sm text-fg-muted leading-relaxed">
                  Deepening knowledge in advanced distributed computing, microservices patterns, and cloud deployment pipelines.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <Education />
      </div>
    </div>
  );
}
