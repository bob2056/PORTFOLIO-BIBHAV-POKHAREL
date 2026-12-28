import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, ArrowRight, Mail } from 'lucide-react';
import { Experience } from '@/components/Experience';
import { Education } from '@/components/Education';

export const metadata: Metadata = {
  title: 'Experience & Education | Bibhav Pokharel',
  description:
    'Engineering experience in full-stack web applications and academic computing qualifications (MSc Advanced Computer Science, BSc CSIT) of Bibhav Pokharel.',
};

export default function ExperiencePage() {
  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono font-medium tracking-wider uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Track Record</span>
          </div>
          <h1 className="heading-page text-fg">
            Experience & Education
          </h1>
          <p className="text-fg-muted text-lg">
            Practical development background in full-stack web systems, paired with formal computer science degrees.
          </p>
        </div>

        {/* Experience Timeline */}
        <Experience />

        {/* Education Timeline */}
        <div className="mt-12">
          <Education />
        </div>

        {/* CTA Banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl border border-line bg-card text-fg flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">
              Looking for a Junior Full-Stack Developer?
            </h3>
            <p className="text-fg-muted text-sm max-w-xl">
              I am actively interviewing for Full-Stack Developer or Software Engineering positions. Let&apos;s discuss how I can contribute to your engineering goals.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-accent text-accent-contrast hover:bg-accent-hover transition-colors shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>Get In Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
