import React from 'react';
import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { getProfile } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Contact | Bibhav Pokharel',
  description:
    'Get in touch with Bibhav Pokharel for MERN Stack and Junior Full-Stack Developer opportunities.',
};

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <div className="py-12 md:py-20">
      <Contact isPageTitle cvUrl={profile.cvUrl} />
    </div>
  );
}
