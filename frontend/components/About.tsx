import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Code2,
  Terminal,
  Target,
  ArrowRight,
} from 'lucide-react';
import { Profile } from '@/types';

interface AboutProps {
  profile: Profile;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-accent" />,
      title: 'Academic Foundation',
      subtitle: 'MSc Advanced Computer Science & BSc CSIT',
      description: 'Solid grounding in computer science principles, data structures, algorithms, and advanced computing paradigms.',
    },
    {
      icon: <Code2 className="w-5 h-5 text-accent" />,
      title: 'Full-Stack Engineering',
      subtitle: 'React, Next.js, Node.js & PostgreSQL',
      description: 'Proven capability to create reactive frontends, RESTful APIs, JWT authentication, and secure database interactions.',
    },
    {
      icon: <Target className="w-5 h-5 text-violet-500" />,
      title: 'Career Focus',
      subtitle: 'Junior Full-Stack Developer | MERN Stack',
      description: 'Prepared to contribute immediately to engineering teams, shipping clean TypeScript code, and robust APIs.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-subtle/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono font-medium tracking-wider uppercase">
            <span>About Me</span>
          </div>
          <h2 className="heading-section text-fg">
            Background, Education & Career Focus
          </h2>
          <p className="text-fg-muted text-base leading-relaxed">
            A developer profile grounded in rigorous computer science education and practical hands-on building.
          </p>
        </div>

        {/* Narrative & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Story (Col 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-line bg-card p-6 sm:p-8 shadow-sm space-y-5">
              <h3 className="text-xl font-bold text-fg flex items-center space-x-2">
                <Terminal className="w-5 h-5 text-accent" />
                <span>Professional Summary</span>
              </h3>

              <p className="text-fg-muted leading-relaxed text-sm sm:text-base">
                {profile.aboutDescription}
              </p>

              <div className="pt-2 border-t border-line space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-fg-muted font-semibold">
                  What I Bring to a Team:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-fg-muted">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Strong TypeScript & JavaScript foundation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Next.js App Router & React best practices</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Node.js / Express RESTful API architecture</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>PostgreSQL & relational SQL database design</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <Link
                  href="/experience"
                  className="inline-flex min-h-11 items-center space-x-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  <span>View detailed experience & education</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Feature Cards (Col 8-12) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-line bg-card shadow-sm hover:border-line-strong transition-all"
              >
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-muted shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-fg text-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-accent">
                      {item.subtitle}
                    </p>
                    <p className="text-xs text-fg-muted leading-relaxed pt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
