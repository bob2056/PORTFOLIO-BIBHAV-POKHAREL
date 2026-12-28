import React from 'react';
import { ArrowRight, Cpu, ExternalLink, FolderGit2, Mail } from 'lucide-react';
import { ContactMessage, Project, Skill } from '@/types';

export type AdminTab = 'profile' | 'projects' | 'skills' | 'messages';

const SECTION_HELP: Record<AdminTab, { title: string; text: string }> = {
  profile: {
    title: 'Your public profile',
    text: 'Name, title, introduction, photo and links. The home and about pages read these. The footer, contact and experience pages are still edited in code.',
  },
  projects: {
    title: 'Your work',
    text: 'Add, edit or delete projects. Featured ones appear on the home page. A clear problem and trade-off on each shows how you think.',
  },
  skills: {
    title: 'What you can do',
    text: 'Skills are grouped by category on the home and skills pages. The level (0 to 100) sets the length of each bar.',
  },
  messages: {
    title: 'People who contacted you',
    text: 'Messages sent through your contact form. Reply from your email, then mark them as read or delete them.',
  },
};

interface AdminOverviewProps {
  projects: Project[];
  skills: Skill[];
  messages: ContactMessage[];
  activeTab: AdminTab;
  onSelect: (tab: AdminTab) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ projects, skills, messages, activeTab, onSelect }) => {
  const unread = messages.filter((m) => m.status === 'unread').length;
  const featured = projects.filter((p) => p.featured).length;
  const categories = new Set(skills.map((s) => s.category)).size;
  const stats = [
    { tab: 'projects' as const, label: 'Projects', icon: FolderGit2, value: projects.length, detail: `${featured} on the home page`, action: 'Manage projects' },
    { tab: 'skills' as const, label: 'Skills', icon: Cpu, value: skills.length, detail: `in ${categories} categories`, action: 'Edit skills' },
    { tab: 'messages' as const, label: 'Messages', icon: Mail, value: messages.length, detail: unread ? `${unread} waiting for you` : 'all read', action: 'Open inbox' },
  ];
  const help = SECTION_HELP[activeTab];

  return (
    <div className="mb-8 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {stats.map(({ tab, label, icon: Icon, value, detail, action }) => (
          <button
            key={tab}
            type="button"
            onClick={() => onSelect(tab)}
            aria-pressed={activeTab === tab}
            className={`group text-left p-4 rounded-2xl border bg-white dark:bg-slate-900 transition-colors cursor-pointer hover:border-indigo-500 dark:hover:border-cyan-500 ${
              activeTab === tab ? 'border-indigo-500 dark:border-cyan-500' : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <span className="flex items-center justify-between text-sm font-semibold text-slate-600 dark:text-slate-300">
              {label}
              <Icon className="w-4 h-4 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
            </span>
            <span className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{value}</span>
              <span className={`text-xs ${tab === 'messages' && unread ? 'font-semibold text-amber-700 dark:text-amber-300' : 'text-slate-500 dark:text-slate-400'}`}>
                {detail}
              </span>
            </span>
            <span className="mt-3 flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-cyan-400">
              {action}
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-2xl" aria-live="polite">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">{help.title}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">{help.text}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Saved changes reach your site within about a minute.</p>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 min-h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-500 dark:hover:border-cyan-500"
        >
          View your site <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
