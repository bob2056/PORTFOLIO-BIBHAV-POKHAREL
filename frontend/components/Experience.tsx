import React from "react";
import Link from "next/link";
import {
  Briefcase,
  MapPin,
  ChevronRight,
} from "lucide-react";

export const Experience: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const experiences = [
    {
      role: "Odoo ERP Developer Intern",
      company: "Shreeram Group Pvt Ltd",
      period: "Oct 2024 – Apr 2025",
      location: "Kathmandu, Nepal",
      type: "Internship",
      description:
        "Engaged in hands-on development with the Odoo ERP framework, customized Python business modules, created ORM models, and wrote automated workflow logic.",
      achievements: [
        "Developed custom Odoo modules and models in Python interacting with PostgreSQL database.",
        "Customized backend views (XML), form views, tree views, and automated action triggers.",
        "Worked with team members on debugging workflows, data mapping, and ERP business processes.",
      ],
      technologies: ["Python", "Odoo ERP", "PostgreSQL", "XML", "Git", "Linux"],
    },
    {
      role: "Full-Stack Developer & Software Project Contributor",
      company: "Independent & Academic Projects",
      period: "2023 - Present",
      location: "Kathmandu, Nepal / Remote",
      type: "Academic & Projects",
      description:
        "Architected and implemented end-to-end full-stack web applications utilizing React, Next.js, Node.js, Express, and PostgreSQL.",
      achievements: [
        "Built full-stack applications with authentication, responsive modern interfaces, and REST APIs.",
        "Maintained structured version control on GitHub and configured modular codebase architectures.",
      ],
      technologies: [
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Python",
      ],
    },
  ];

  if (compact) {
    return (
      <div id="experience" className="min-w-0">
        <h2 className="mb-6 heading-section text-fg">Experience</h2>
        <div className="space-y-7">
          {experiences.map((exp) => (
            <div key={exp.role} className="border-l-2 border-accent pl-4">
              <p className="font-mono text-xs text-fg-muted">
                {exp.period} · {exp.location}
              </p>
              <h3 className="mt-1 text-lg font-bold text-fg">{exp.role}</h3>
              <p className="text-sm text-accent">{exp.company}</p>
              <details className="group/did text-sm text-fg-muted">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-fg hover:text-accent [&::-webkit-details-marker]:hidden">
                  <ChevronRight aria-hidden="true" className="w-4 h-4 transition-transform group-open/did:rotate-90" />
                  What I did
                </summary>
                <ul className="list-disc space-y-1 pl-5">
                  {exp.achievements.map((ach) => (
                    <li key={ach}>{ach}</li>
                  ))}
                </ul>
              </details>
            </div>
          ))}
        </div>
        <Link href="/experience" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
          View full experience
        </Link>
      </div>
    );
  }

  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono font-medium tracking-wider uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </div>
          <h2 className="heading-section text-fg">
            Work Experience & Internships
          </h2>
          <p className="text-fg-muted text-base sm:text-lg">
            Practical development experience and hands-on technical
            contributions.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-line ml-4 sm:ml-8 md:ml-32 space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-6 sm:pl-8 group">
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-card border-2 border-accent group-hover:scale-125 transition-transform duration-200 shadow-sm" />

              {/* Card */}
              <div className="p-6 sm:p-8 rounded-2xl border border-line/80 bg-card/70 hover:border-accent/40 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-fg">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-fg-muted font-medium">
                      <span className="text-accent">
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-fg-muted text-xs">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-muted text-fg-muted border border-line">
                      {exp.period}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-success border border-emerald-500/20">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-fg-muted leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Bullet achievements */}
                <ul className="space-y-2 mb-5">
                  {exp.achievements.map((ach, i) => (
                    <li
                      key={i}
                      className="flex items-start text-xs sm:text-sm text-fg-muted"
                    >
                      <ChevronRight className="w-4 h-4 text-accent shrink-0 mt-0.5 mr-1.5" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-line">
                  {exp.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-muted text-fg-muted border border-line"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
