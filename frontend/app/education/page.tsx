import React from 'react';
import type { Metadata } from 'next';
import { Education } from '@/components/Education';

export const metadata: Metadata = {
  title: 'Education | Bibhav Pokharel',
  description: 'MSc in Advanced Computer Science (Distinction, Keele University) and BSc CSIT (Tribhuvan University).',
};

export default function EducationPage() {
  return <Education isPageTitle />;
}
