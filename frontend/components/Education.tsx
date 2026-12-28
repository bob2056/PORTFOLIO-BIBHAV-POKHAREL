import React from 'react';
import { GraduationCap, MapPin, BookOpen, CheckCircle } from 'lucide-react';

export const Education: React.FC<{ compact?: boolean; isPageTitle?: boolean }> = ({ compact = false, isPageTitle = false }) => {
  const Title = isPageTitle ? 'h1' : 'h2';
  const ItemTitle = isPageTitle ? 'h2' : 'h3';
  const educationItems = [
    {
      degree: 'MSc Advanced Computer Science',
      institution: 'Keele University / British International College',
      period: '2026 · Distinction',
      location: 'Kathmandu, Nepal / Keele, UK',
      status: 'Completed with Distinction',
      description:
        'Advanced postgraduate program emphasizing cutting-edge software engineering, distributed cloud systems, modern web architectures, machine learning algorithms, and intelligent computing.',
      highlights: [
        'Advanced Software Engineering & Distributed Systems',
        'Machine Learning & Artificial Intelligence Applications',
        'Cloud Computing Architectures & Data Engineering',
        'Research methodologies and advanced problem solving',
      ],
    },
    {
      degree: 'BSc Computer Science and Information Technology (CSIT)',
      institution: 'Tribhuvan University',
      period: '2019 – 2024',
      location: 'Kathmandu, Nepal',
      status: 'Graduated / Degree Conferred',
      description:
        'Comprehensive 4-year undergraduate degree establishing core foundations in data structures, algorithms, operating systems, database management, computer networks, and full-stack software development.',
      highlights: [
        'Data Structures & Algorithms (C / C++ / Python)',
        'Database Management Systems (RDBMS & SQL)',
        'Object-Oriented Programming (Java, C++, Python)',
        'Web Technology, Software Engineering & Project Capstone',
      ],
    },
  ];

  if (compact) {
    return (
      <div id="education" className="min-w-0">
        <h2 className="mb-6 heading-section text-fg">Education</h2>
        <div className="space-y-7">
          {educationItems.map((item) => (
            <div key={item.degree} className="border-l-2 border-accent pl-4">
              <p className="font-mono text-xs text-fg-muted">{item.period}</p>
              <h3 className="mt-1 text-lg font-bold text-fg">{item.degree}</h3>
              <p className="text-sm text-accent">{item.institution}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section id="education" className="py-20 md:py-28 bg-subtle/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono font-medium tracking-wider uppercase">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <Title className={`${isPageTitle ? 'heading-page' : 'heading-section'} text-fg`}>
            Education & Qualifications
          </Title>
          <p className="text-fg-muted text-base sm:text-lg">
            Rigorous computing education spanning undergraduate fundamentals to advanced computing studies.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educationItems.map((item, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl border border-line/80 bg-card/80 transition-all duration-300 hover:border-accent/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent text-accent-contrast flex items-center justify-center">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent/10 text-accent border border-accent">
                    {item.period}
                  </span>
                </div>

                <ItemTitle className="text-xl font-bold text-fg mb-1">
                  {item.degree}
                </ItemTitle>
                <div className="text-sm font-medium text-accent mb-2">
                  {item.institution}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-fg-muted mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </div>

                <p className="text-sm text-fg-muted leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-semibold text-fg uppercase tracking-wider mb-3 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-accent" />
                  <span>Key Subject Areas</span>
                </h4>
                <ul className="space-y-2">
                  {item.highlights.map((h, i) => (
                    <li
                      key={(i)}
                      className="text-xs sm:text-sm text-fg-muted flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
