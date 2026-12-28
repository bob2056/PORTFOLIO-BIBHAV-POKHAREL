import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Profile } from '@/types';
import { gmailComposeUrl } from '@/lib/utils';

interface HeroProps {
  profile: Profile;
}

const BUTTON = 'inline-flex min-h-12 items-center rounded-lg px-5 text-sm font-semibold transition-colors border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-500 dark:hover:border-cyan-500';

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const name = profile.fullName || 'Bibhav Pokharel';
  const uploaded = profile.profileImage?.startsWith('/uploads');
  const apiOrigin = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
  const hasCv = profile.cvUrl && profile.cvUrl !== '[ADD YOUR CV]';

  return (
    <section className="relative isolate py-14 md:py-20">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-60 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center gap-12">
        <div className="flex-1 min-w-0 space-y-5">
          <p className="font-mono text-xs sm:text-sm text-emerald-700 dark:text-emerald-400">
            <span aria-hidden="true">● </span>Open to Full-Stack PERN &amp; AI/ML Roles
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-slate-900 dark:text-white">
            Hi, I&apos;m <span className="text-indigo-600 dark:text-cyan-400">{name}</span>
          </h1>
          <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
            Advanced Computing Student | Full-Stack PERN &amp; AI/ML Developer
          </h2>
          <p className="max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            MSc Advanced Computing student at Keele University / British College and BSc CSIT graduate.
            Specializing in scalable full-stack PERN applications (React, Next.js, Node.js, Express, PostgreSQL, TypeScript) and applied AI / Machine Learning solutions in Python.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/projects" className="inline-flex min-h-12 items-center rounded-lg px-5 text-sm font-semibold transition-colors bg-indigo-600 dark:bg-cyan-500 text-white dark:text-slate-950 hover:bg-indigo-700 dark:hover:bg-cyan-400">
              View Projects
            </Link>
            <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer" className={BUTTON}>
              Email me in Gmail
            </a>
            <a href={profile.githubUrl || 'https://github.com/bob2056'} target="_blank" rel="noopener noreferrer" className={BUTTON}>
              GitHub
            </a>
            {hasCv && (
              <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className={BUTTON}>
                Download CV
              </a>
            )}
          </div>
        </div>

        <figure className="w-full max-w-[340px] shrink-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            <Image
              src={uploaded ? `${apiOrigin}${profile.profileImage}` : profile.profileImage || '/profile.jpg'}
              alt={name}
              fill
              sizes="340px"
              preload
              unoptimized={uploaded}
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            {profile.location || 'Kathmandu, Nepal / Keele, UK'}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
