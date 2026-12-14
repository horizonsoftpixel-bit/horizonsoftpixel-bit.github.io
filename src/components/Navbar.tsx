import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigateTo } from '../lib/router';
import { StudioLogo } from './StudioLogo';

interface NavbarProps {
  currentRoute: string;
}

const NAV_ITEMS = [
  { label: 'Home', key: 'home', path: '/', hash: undefined },
  { label: 'Games', key: 'games', path: '/', hash: 'games' },
  { label: 'Applications', key: 'applications', path: '/', hash: 'applications' },
  { label: 'About Us', key: 'about', path: '/', hash: 'about' },
  { label: 'Contact', key: 'contact', path: '/', hash: 'contact' },
];

export function Navbar({ currentRoute }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (path: string, hash?: string) => {
    setMobileOpen(false);
    navigateTo(path, hash);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#121316] border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Left: Official Horizon Soft Pixel Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5a93b]"
        >
          <StudioLogo size="header" />
          <span>Horizon Soft Pixel</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActiveRoute =
              currentRoute !== 'home' && item.key === currentRoute;
            return (
              <a
                key={item.label}
                href={item.hash ? `/#${item.hash}` : '/'}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path, item.hash);
                }}
                className={`py-1 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5a93b] ${
                  isActiveRoute ? 'text-[#e5a93b]' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-zinc-800 bg-[#181a1f] text-zinc-200 hover:text-white hover:border-zinc-700 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-[#16181d]">
          <div className="max-w-6xl mx-auto px-5 pt-3.5 pb-2.5 border-b border-zinc-800/70 flex items-center gap-2.5">
            <StudioLogo size="mobile" />
            <span className="text-xs font-semibold tracking-wide text-zinc-200">
              Horizon Soft Pixel
            </span>
          </div>
          <nav className="max-w-6xl mx-auto px-5 py-2 flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.hash ? `/#${item.hash}` : '/'}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path, item.hash);
                }}
                className="py-3 text-sm font-medium text-zinc-200 hover:text-[#e5a93b] border-b border-zinc-800/70 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
