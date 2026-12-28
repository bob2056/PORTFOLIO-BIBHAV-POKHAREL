import React from 'react';
import { Hero } from '@/components/Hero';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { Education } from '@/components/Education';
import { ContactDraft } from '@/components/ContactDraft';
import { getProfile, getProjects, getSkills } from '@/lib/content';
import { listedProjects } from '@/lib/utils';

export default async function HomePage() {
  const [profile, projects, skills] = await Promise.all([
    getProfile(),
    getProjects(),
    getSkills(),
  ]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Hero profile={profile} />

      {/* Featured Projects */}
      <Projects projects={listedProjects(projects)} showViewAllButton={true} />

      {/* Skills Matrix */}
      <Skills skills={skills} compact />

      {/* Experience and education, side by side */}
      <section className="border-t border-slate-200 dark:border-slate-800 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Experience compact />
          <Education compact />
        </div>
      </section>

      {/* Contact */}
      <ContactDraft />
    </div>
  );
}
