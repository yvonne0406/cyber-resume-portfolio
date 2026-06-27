import { useState } from 'react';
import { hero, navItems, site } from '../data/profileData.js';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-cyber-line bg-cyber-bg/72 shadow-cyber backdrop-blur-xl">
      <nav className="page-shell relative flex min-h-16 items-center justify-between gap-4">
        <a href="#top" onClick={handleNavClick} className="font-display text-sm font-bold tracking-[0.22em] text-cyber-text">
          {site.brand}
        </a>
        <div className="hidden min-w-0 items-center gap-3 md:flex">
          <div className="flex max-w-full gap-2 py-3 sm:gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="shrink-0 rounded border border-transparent px-2 py-1 text-[0.68rem] font-semibold tracking-[0.16em] text-cyber-muted transition hover:border-cyber-cyan/40 hover:text-cyber-cyan sm:text-xs"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="hidden shrink-0 items-center gap-2 rounded border border-cyber-line bg-black/20 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-cyber-yellow md:flex">
            <span className="h-2 w-2 rounded-full bg-cyber-yellow shadow-yellow" />
            {hero.eyebrow}
          </div>
        </div>
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          className="flex items-center gap-2 rounded border border-cyber-line bg-black/20 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cyber-cyan transition hover:border-cyber-cyan md:hidden"
        >
          <span className="grid gap-1" aria-hidden="true">
            <span className="h-px w-4 bg-cyber-cyan" />
            <span className="h-px w-4 bg-cyber-cyan" />
            <span className="h-px w-4 bg-cyber-cyan" />
          </span>
          MENU
        </button>
        <div
          className={`absolute left-4 right-4 top-full mt-2 rounded-lg border border-cyber-line bg-cyber-bg/95 p-4 shadow-hover backdrop-blur-xl transition md:hidden ${
            isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
          }`}
        >
          <div className="grid gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded border border-transparent px-3 py-3 text-xs font-semibold tracking-[0.16em] text-cyber-muted transition hover:border-cyber-cyan/40 hover:text-cyber-cyan"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 rounded border border-cyber-line bg-black/20 px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-cyber-yellow">
            <span className="h-2 w-2 rounded-full bg-cyber-yellow shadow-yellow" />
            {hero.eyebrow}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
