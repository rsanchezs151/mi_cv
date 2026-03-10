import { FC, useState } from 'react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LanguageToggle } from '../ui/LanguageToggle';
import { IconMenu, IconClose } from '../ui/Icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

type HeaderProps = {
  basics: {
    fullName: string;
    title: string;
  };
};

function smoothScrollTo(href: string) {
  const id = href.slice(1);
  if (!id) return;
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export const Header: FC<HeaderProps> = ({ basics }) => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [menuOpen, setMenuOpen] = useState(false);


  const [activeSection, setActiveSection] = useState('#experience');

  const navLinks = [
    { href: '#experience', label: t.nav.experience },
    { href: '#skills', label: t.nav.skills },
    { href: '#education', label: t.nav.education },
    { href: '#courses', label: t.nav.courses },
    { href: '#contact', label: t.nav.contact }
  ] as const;

  const handleNavClick = (href: string) => {
    smoothScrollTo(href);
    setActiveSection(href); // Marca el activo
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-stone-200/80 bg-stone-50/95 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-200/80 bg-primary-500/10 text-primary-600 dark:border-zinc-700/80 dark:text-primary-400">
            <span className="text-sm font-semibold">RC</span>
          </div>
          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold text-stone-800 dark:text-zinc-100">
              {basics.fullName}
            </span>
            <span className="block truncate text-xs text-stone-500 dark:text-zinc-400">
              {basics.title}
            </span>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden items-center gap-4 md:flex">
          <nav className="flex items-center gap-5">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeSection === href
                        ? 'bg-primary-500/10 text-primary-700 dark:text-primary-400'
                        : 'text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
                    }`}
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo(href);
                  handleNavClick(href);
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile: hamburger + toggles */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-600 transition-colors hover:bg-stone-200/80 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            {menuOpen ? <IconClose className="text-primary-600 dark:text-primary-400" /> : <IconMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel - smooth slide & fade */}
      <div
        className={`grid transition-all duration-300 ease-out md:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="overflow-hidden">
          <nav className="border-t border-stone-200/80 bg-stone-50/98 px-4 pb-4 pt-3 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/98">
            <ul className="flex flex-col gap-1">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeSection === href
                        ? 'bg-primary-500/10 text-primary-700 dark:text-primary-400'
                        : 'text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(href);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};
