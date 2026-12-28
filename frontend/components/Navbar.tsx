'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Github,
  Linkedin,
  Terminal,
  Shield,
  Search,
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { OPEN_PALETTE_EVENT } from './CommandPalette';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Education', href: '/education' },
  { label: 'Contact', href: '/contact' },
];

const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change (state adjusted during render, not in an effect)
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setIsOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-line/80 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Brand */}
          <Link
            href="/"
            className="group flex items-center space-x-2.5 text-fg font-semibold text-lg tracking-tight"
          >
            <div className="w-9 h-9 rounded-xl bg-accent text-accent-contrast flex items-center justify-center">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-fg group-hover:text-accent transition-colors">
                Bibhav Pokharel
              </span>
              <span className="text-[10px] text-fg-muted font-mono tracking-widest uppercase">
                Software Dev
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-11 items-center px-2 xl:px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-accent bg-accent/10 font-semibold'
                      : 'text-fg-muted hover:text-accent hover:bg-muted/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons: GitHub, LinkedIn, Theme, Admin */}
          <div className="hidden lg:flex items-center space-x-1">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              title="Search"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-fg-muted cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <a
              href="https://github.com/bob2056"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg-muted hover:text-fg hover:bg-muted transition-colors"
              aria-label="GitHub Profile"
              title="GitHub - bob2056"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/bibhav-pokharel-47669a31a/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg-muted hover:text-[#0077b5] dark:hover:text-[#38a3dd] hover:bg-muted transition-colors"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <div className="h-4 w-[1px] bg-muted mx-1" />

            <ThemeToggle />

            <Link
              href="/admin"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg-muted hover:text-accent hover:bg-muted transition-colors"
              title="Admin Portal"
              aria-label="Admin Portal"
            >
              <Shield className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg-muted cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-nav-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg-muted hover:bg-muted"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden border-b border-line bg-background/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-11 items-center px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'text-accent bg-accent/10 font-semibold'
                      : 'text-fg-muted hover:bg-muted'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-line flex items-center justify-between px-2">
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com/bob2056"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center space-x-1.5 text-sm font-medium text-fg-muted hover:text-fg"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/bibhav-pokharel-47669a31a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center space-x-1.5 text-sm font-medium text-fg-muted hover:text-[#0077b5]"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            <Link
              href="/admin"
              className="flex min-h-11 items-center space-x-1 text-xs text-fg-muted hover:text-accent"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
