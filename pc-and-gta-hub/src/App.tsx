import { useState, useEffect } from 'react';
import { PageName } from './types';
import Navbar from './components/Navbar';
import SEOContent from './components/SEOContent';
import Home from './pages/Home';
import PCShortcutsPage from './pages/PCShortcutsPage';
import GTAPage from './pages/GTAPage';
import FavoritesPage from './pages/FavoritesPage';
import { AboutPage, ContactPage, PrivacyPage, DisclaimerPage, TermsPage } from './pages/InfoPages';
import AdSenseUnit from './components/AdSenseUnit';
import { Gamepad2, Heart, Scale, Lock, Keyboard } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageName>('home');
  const [favorites, setFavorites] = useState<string[]>([]);

  // Hydrate favorites from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('hub-favorites');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse favorites from storage', e);
    }
  }, []);

  // Sync favorites with local storage
  const handleToggleFavorite = (id: string, type: 'shortcut' | 'cheat') => {
    setFavorites((prev) => {
      let nextFavorites: string[];
      if (prev.includes(id)) {
        nextFavorites = prev.filter((item) => item !== id);
      } else {
        nextFavorites = [...prev, id];
      }
      localStorage.setItem('hub-favorites', JSON.stringify(nextFavorites));
      return nextFavorites;
    });
  };

  const handlePageChange = (page: PageName) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render Page Content
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            onPageChange={handlePageChange}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'pc-shortcuts':
        return (
          <PCShortcutsPage
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'gta-5-cheats':
        return (
          <GTAPage
            gameVersion="gta5"
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'gta-vice-city-cheats':
        return (
          <GTAPage
            gameVersion="gtavc"
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'gta-4-cheats':
        return (
          <GTAPage
            gameVersion="gta4"
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'favorites':
        return (
          <FavoritesPage
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onPageChange={handlePageChange}
          />
        );
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'disclaimer':
        return <DisclaimerPage />;
      case 'terms':
        return <TermsPage />;
      default:
        return (
          <Home
            onPageChange={handlePageChange}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Search metrics, Title update, and JSON-LD schema injection */}
      <SEOContent page={currentPage} />

      {/* Primary Global Navigation */}
      <Navbar
        currentPage={currentPage}
        onPageChange={handlePageChange}
        favoritesCount={favorites.length}
      />

      {/* Main Grid Viewport */}
      <main className="flex-grow mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {renderPage()}
      </main>

      {/* Bottom Footer Ad Area */}
      <section className="border-t border-slate-200 dark:border-slate-800 py-4 max-w-7xl w-full mx-auto px-4">
        <AdSenseUnit slot="footer" />
      </section>

      {/* Global Interactive Sitemap Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 text-slate-600 dark:text-slate-400 py-12 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 pb-8 border-b border-slate-100 dark:border-slate-900">
            
            {/* Branding widget column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 select-none">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-pink-500 text-white shadow">
                  <Gamepad2 className="h-4.5 w-4.5 animate-pulse" />
                </div>
                <span className="text-xs font-black tracking-widest text-slate-800 dark:text-slate-200 uppercase">
                  PC & GTA HUB
                </span>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                The absolute collection of vetted, tested keyboard shortcuts and classic cheat inputs. Master your computer applications and unleash mayhem in Grand Theft Auto.
              </p>
            </div>

            {/* Quick content list columns */}
            <div className="space-y-3">
              <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-widest font-mono select-none">Cheats Central</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => handlePageChange('gta-5-cheats')} className="hover:text-indigo-500 transition-colors select-none">
                    GTA 5 / GTA V Cheats
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange('gta-vice-city-cheats')} className="hover:text-indigo-500 transition-colors select-none">
                    GTA Vice City Cheats
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange('gta-4-cheats')} className="hover:text-indigo-500 transition-colors select-none">
                    GTA 4 dialed numbers
                  </button>
                </li>
              </ul>
            </div>

            {/* Workplace / shortcuts columns */}
            <div className="space-y-3">
              <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-widest font-mono select-none">Keys & Vault</h3>
              <ul className="space-y-2 text-xs font-semibold">
                <li>
                  <button onClick={() => handlePageChange('pc-shortcuts')} className="hover:text-indigo-500 transition-colors select-none">
                    All PC Keyboard Keys
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange('favorites')} className="hover:text-indigo-500 transition-colors select-none">
                    My Saved Codes Bookmarks
                  </button>
                </li>
                <li>
                  <span className="text-emerald-500 dark:text-emerald-400 text-[10px] font-mono select-none">
                    ● Web Core Verified
                  </span>
                </li>
              </ul>
            </div>

            {/* Legal Sitemap / AdSense approval requirements column */}
            <div className="space-y-3">
              <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-widest font-mono select-none">Policies & Info</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => handlePageChange('about')} className="hover:text-indigo-500 transition-colors select-none">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange('contact')} className="hover:text-indigo-500 transition-colors select-none">
                    Contact Us
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange('privacy')} className="hover:text-indigo-500 transition-colors select-none">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange('terms')} className="hover:text-indigo-500 transition-colors select-none">
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange('disclaimer')} className="hover:text-indigo-500 transition-colors select-none">
                    Disclaimer Notice
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
            <p className="flex items-center space-x-1">
              <span>© {new Date().getFullYear()} PC Shortcuts & GTA Cheat Codes Hub. All rights reserved.</span>
            </p>
            <p className="mt-2 md:mt-0 font-mono tracking-tighter hover:text-red-500 transition-colors flex items-center select-none">
              <span>Made with</span>
              <Heart className="h-3 w-3 text-red-500 fill-current mx-1 animate-pulse" />
              <span>for Retro Players</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
