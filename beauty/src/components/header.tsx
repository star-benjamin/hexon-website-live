import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Brand from './brand';
import { company } from './data/company';
import ThemeToggle from './themeToggle';
import { ButtonLink } from './ui';

interface HeaderProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Team', path: '/teams' },
  { name: 'Contact', path: '/contactUs' },
];

const Header = ({ darkMode, toggleTheme }: HeaderProps) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    // The menu button is hidden on wide screens, so don't leave the menu open there.
    const wide = window.matchMedia('(min-width: 64rem)');
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-lg">
      <div className="container-page flex h-19 items-center justify-between gap-4 lg:h-23">
        <Brand onClick={close} />

        <nav aria-label="Main" className="hidden h-full lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center border-y-2 border-t-transparent px-3 text-sm transition-colors ${
                  isActive ? 'border-b-brand font-semibold' : 'border-b-transparent hover:border-b-line-strong'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
          <div className="hidden sm:block">
            <ButtonLink to="/contactUs">Get a quote</ButtonLink>
          </div>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded hover:bg-subtle lg:hidden"
          >
            {open ? <X size={24} strokeWidth={1.5} aria-hidden /> : <Menu size={24} strokeWidth={1.5} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-canvas lg:hidden"
        >
          <div className="container-page flex flex-col py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={close}
                className={({ isActive }) =>
                  `flex min-h-14 items-center border-b border-line text-lg ${isActive ? 'font-semibold text-accent' : ''}`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="mt-6 flex flex-col gap-3" onClick={close}>
              <ButtonLink to="/contactUs">Get a quote</ButtonLink>
              <ButtonLink to={company.whatsapp} variant="secondary">Chat on WhatsApp</ButtonLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
