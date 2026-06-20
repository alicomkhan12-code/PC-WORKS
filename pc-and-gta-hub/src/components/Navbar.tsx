import { useState } from 'react';
import { PageName } from '../types';
import { Menu, X, Sun, Moon, Star, Keyboard, Gamepad2, Info } from 'lucide-react';

interface NavbarProps {
  currentPage: PageName;
  onPageChange: (page: PageName) => void;
  favoritesCount: number;
}

export default function Navbar({ currentPage, onPageChange, favoritesCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Sync with HTML class state if already loaded, otherwise default to dark mode for gaming theme
    if (typeof window !== 'undefined') {
      const isDark = document.documentElement.classList.contains('dark');
      if (!isDark && localStorage.getItem('theme') !== 'light') {
        document.documentElement.classList.add('dark');
        return true;
      }
      return isDark;
    }
    return true;
  });

  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const navLinks: Array<{ label: string; page: PageName; icon: any }> = [
    { label: 'PC Shortcuts', page: 'pc-shortcuts', icon: Keyboard },
    { label: 'GTA 5 Cheats', page: 'gta-5-cheats', icon: Gamepad2 },
    { label: 'GTA Vice City', page: 'gta-vice-city-cheats', icon: Gamepad2 },
    { label: 'GTA 4 Cheats', page: 'gta-4-cheats', icon: Gamepad2 },
    { label: 'Saved Vault', page: 'favorites', icon: Star },
  ];

  const handleNavClick = (page: PageName) => {
    onPageChange(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Brand Logo & Name */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 cursor-pointer group select-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-md shadow-indigo-500/10 group-hover:scale-105 transition-transform duration-300">
              <Gamepad2 className="h-5.5 w-5.5 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black tracking-widest text-slate-800 dark:text-slate-100 uppercase">
                PC & GTA HUB
              </span>
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                Shorcuts & Cheats Central
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 select-none ${
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/40 hover:text-indigo-500 dark:hover:text-indigo-400'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{link.label}</span>
                  {link.page === 'favorites' && favoritesCount > 0 && (
                    <span className="ml-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white leading-none">
                      {favoritesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Tools (Theme Toggle, Bookmarks Tally, Mobile Menu Button) */}
          <div className="flex items-center space-x-3">
            {/* Dark Mode Icon Button */}
            <button
              onClick={toggleDarkMode}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60 hover:text-indigo-500 dark:hover:text-indigo-400 transition-all duration-200"
              aria-label="Toggle Theme Scheme"
              title="Toggle Dark/Light Mode"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Micro Favorites quick badge for desktop link */}
            <button
              onClick={() => handleNavClick('favorites')}
              className="relative rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60 hover:text-indigo-500 dark:hover:text-indigo-400 md:hidden flex items-center justify-center transition-all duration-200"
              aria-label="View saved vault items"
              title="My saved codes"
            >
              <Star className="h-4 w-4" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Drawer Trigger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60 md:hidden flex items-center justify-center transition-all duration-200"
              aria-label="Main navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-900/80 bg-white dark:bg-slate-950 p-4 transition-all duration-300">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/40 hover:text-indigo-500'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon className="h-4 w-4 text-slate-400" />
                    <span>{link.label}</span>
                  </div>
                  {link.page === 'favorites' && favoritesCount > 0 && (
                    <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                      {favoritesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
