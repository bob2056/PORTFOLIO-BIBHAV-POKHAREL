import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Profile } from '@/types';
import { gmailComposeUrl } from '@/lib/utils';
import { API_URL } from '@/lib/apiUrl';

interface HeroProps {
  profile: Profile;
}

const BUTTON = 'inline-flex min-h-12 items-center rounded-lg px-5 text-sm font-semibold transition-colors border border-line-strong text-fg hover:border-accent';

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const name = profile.fullName || 'Bibhav Pokharel';
  const uploaded = profile.profileImage?.startsWith('/uploads');
  const apiOrigin = API_URL.replace(/\/api\/?$/, '');
  const hasCv = profile.cvUrl && profile.cvUrl !== '[ADD YOUR CV]';

  return (
    <section className="relative isolate py-14 md:py-20">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-60 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center gap-12">
        <div className="flex-1 min-w-0 space-y-5">
          <p className="font-mono text-xs sm:text-sm text-success">
            <span aria-hidden="true">● </span>Open to MERN Stack &amp; Junior Full-Stack Roles
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-fg">
            Hi, I&apos;m <span className="text-accent">{name}</span>
          </h1>
          <h2 className="text-xl font-semibold text-fg">
            Junior Full-Stack Developer | MERN Stack
          </h2>
          <p className="max-w-2xl leading-relaxed text-fg-muted">
            MSc Advanced Computer Science (Distinction, Keele University) and BSc CSIT graduate with Python/Odoo internship experience.
            I build full-stack web applications with React, Next.js, Node.js, Express, PostgreSQL and TypeScript.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/projects" className="inline-flex min-h-12 items-center rounded-lg px-5 text-sm font-semibold transition-colors bg-accent text-accent-contrast hover:bg-accent-hover">
              View Projects
            </Link>
            <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer" className={BUTTON}>
              Email me in Gmail
            </a>
            <a href={profile.githubUrl || 'https://github.com/bob2056'} target="_blank" rel="noopener noreferrer" className={BUTTON}>
              GitHub
            </a>
            <a href={profile.linkedinUrl || 'https://www.linkedin.com/in/bibhav-pokharel-47669a31a/'} target="_blank" rel="noopener noreferrer" className={BUTTON}>
              LinkedIn
            </a>
            {hasCv && (
              <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className={BUTTON}>
                Download CV
              </a>
            )}
          </div>
        </div>

        <figure className="w-full max-w-[340px] shrink-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-muted">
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
          <figcaption className="mt-2 font-mono text-xs text-fg-muted">
            {profile.location || 'Kathmandu, Nepal / Keele, UK'}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
