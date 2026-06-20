import { useMemo } from 'react';
import { PageName, PCShortcut, GTACheat } from '../types';
import { pcShortcuts } from '../data/pcShortcuts';
import { gta5Cheats } from '../data/gta5Cheats';
import { gtaViceCityCheats } from '../data/gtaViceCityCheats';
import { gta4Cheats } from '../data/gta4Cheats';
import ShortcutCard from '../components/ShortcutCard';
import CheatCard from '../components/CheatCard';
import AdSenseUnit from '../components/AdSenseUnit';
import { Star, Keyboard, Gamepad2, ArrowRight } from 'lucide-react';

interface FavoritesPageProps {
  favorites: string[];
  onToggleFavorite: (id: string, type: 'shortcut' | 'cheat') => void;
  onPageChange: (page: PageName) => void;
}

export default function FavoritesPage({ favorites, onToggleFavorite, onPageChange }: FavoritesPageProps) {
  
  // Resolve bookmarked items
  const savedShortcuts = useMemo(() => {
    return pcShortcuts.filter(shortcut => favorites.includes(shortcut.id));
  }, [favorites]);

  const savedCheats = useMemo(() => {
    const allCheats = [...gta5Cheats, ...gtaViceCityCheats, ...gta4Cheats];
    return allCheats.filter(cheat => favorites.includes(cheat.id));
  }, [favorites]);

  const totalFavorites = savedShortcuts.length + savedCheats.length;

  return (
    <div id="saved-favorites-vault" className="space-y-8 pb-16">
      
      {/* Introduction */}
      <section className="space-y-3">
        <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <Star className="h-7 w-7 text-yellow-500 fill-current animate-pulse" />
          <span>My Saved Codes Vault</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl">
          Quickly access your custom collection of PC keyboard shortcuts and Grand Theft Auto cheats. Stored securely on your local device.
        </p>
      </section>

      {/* Ad slot header */}
      <AdSenseUnit slot="header" />

      {totalFavorites === 0 ? (
        /* Empty state view */
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/10 p-12 text-center max-w-lg mx-auto space-y-6">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500">
            <Star className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Your Vault is Empty</h2>
            <p className="text-xs text-slate-500 dark:text-slate-405 leading-relaxed">
              You haven't added any keyboard combinations or chat triggers yet. Tap the <strong>Star (★)</strong> icon on any card across the site to save it here for quick offline reference!
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => onPageChange('pc-shortcuts')}
              className="flex items-center justify-center space-x-1.5 rounded-xl bg-indigo-650 hover:bg-indigo-600 text-white px-4 py-2.5 text-xs font-bold transition-all shadow-md shadow-indigo-600/10"
            >
              <Keyboard className="h-4 w-4" />
              <span>Browse PC Keys</span>
            </button>
            <button
              onClick={() => onPageChange('gta-5-cheats')}
              className="flex items-center justify-center space-x-1.5 rounded-xl bg-slate-150 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white px-4 py-2.5 text-xs font-bold transition-all"
            >
              <Gamepad2 className="h-4 w-4" />
              <span>GTA V Cheats</span>
            </button>
          </div>
        </section>
      ) : (
        /* Render Lists of items separated */
        <div className="space-y-10">
          
          {/* Saved Shortcuts section */}
          {savedShortcuts.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-extrabold text-indigo-500 uppercase tracking-widest font-mono border-b border-indigo-500/10 pb-2">
                Saved keyboard shortcuts ({savedShortcuts.length})
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {savedShortcuts.map(shortcut => (
                  <ShortcutCard
                    key={shortcut.id}
                    shortcut={shortcut}
                    isFavorite={true}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Saved Cheats section */}
          {savedCheats.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-extrabold text-pink-500 uppercase tracking-widest font-mono border-b border-pink-500/10 pb-2">
                Saved GTA Cheats ({savedCheats.length})
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {savedCheats.map(cheat => (
                  <CheatCard
                    key={cheat.id}
                    cheat={cheat}
                    isFavorite={true}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Ad slot sidebar */}
          <section className="pt-6">
            <AdSenseUnit slot="in-content" />
          </section>

        </div>
      )}

    </div>
  );
}
