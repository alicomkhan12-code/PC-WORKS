import { useState, useMemo } from 'react';
import { GTAVersion, GTACheat } from '../types';
import { gta5Cheats } from '../data/gta5Cheats';
import { gtaViceCityCheats } from '../data/gtaViceCityCheats';
import { gta4Cheats } from '../data/gta4Cheats';
import CheatCard from '../components/CheatCard';
import AdSenseUnit from '../components/AdSenseUnit';
import { Search, Gamepad2, Info, Check, Sparkles } from 'lucide-react';

interface GTAPageProps {
  gameVersion: GTAVersion;
  favorites: string[];
  onToggleFavorite: (id: string, type: 'shortcut' | 'cheat') => void;
}

export default function GTAPage({ gameVersion, favorites, onToggleFavorite }: GTAPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch target data
  const currentCheats: GTACheat[] = useMemo(() => {
    switch (gameVersion) {
      case 'gta5':
        return gta5Cheats;
      case 'gtavc':
        return gtaViceCityCheats;
      case 'gta4':
        return gta4Cheats;
    }
  }, [gameVersion]);

  // Game Meta
  const gameMeta = useMemo(() => {
    switch (gameVersion) {
      case 'gta5':
        return {
          title: 'GTA 5 / GTA V Cheat Codes List',
          subtitle: 'Tested & working codes for GTA 5. Filter through PC commands, Xbox sequences, PlayStation inputs, or dial them directly on Michael, Franklin, or Trevor’s cell phones.',
          accentClass: 'text-emerald-500 border-emerald-500/20 bg-emerald-50/40 dark:bg-emerald-950/20',
          badgeText: 'GTA V (Next-Gen)',
        };
      case 'gtavc':
        return {
          title: 'GTA Vice City Cheat Codes Database',
          subtitle: 'Experience classic 1980s Miami vibes once again with iconic Tommy Vercetti keyboards (ASPIRINE, NUTTERTOOLS, PANZER). Highly compatible across Steam, Definitive Edition, and original releases.',
          accentClass: 'text-pink-500 border-pink-500/20 bg-pink-50/40 dark:bg-pink-950/20',
          badgeText: 'GTA Vice City Classic',
        };
      case 'gta4':
        return {
          title: 'GTA 4 Phone Codes - Liberty City Hub',
          subtitle: 'All digital cell phone numbers Niko Bellic calls to invoke special operations inside Liberty City. Dial numbers listed in cards and hit call in the in-game phone interface.',
          accentClass: 'text-amber-500 border-amber-500/20 bg-amber-50/40 dark:bg-amber-950/20',
          badgeText: 'GTA IV Liberty City',
        };
    }
  }, [gameVersion]);

  // Aggregate available unique categories from actual database
  const categories = useMemo(() => {
    const list = new Set<string>();
    currentCheats.forEach((c) => list.add(c.category));
    return ['All', ...Array.from(list)];
  }, [currentCheats]);

  // Process filters
  const filteredCheats = useMemo(() => {
    return currentCheats.filter((c) => {
      const matchCategory = activeCategory === 'All' || c.category === activeCategory;
      const matchQuery =
        searchQuery === '' ||
        c.cheatName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.pc && c.pc.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (c.ps && c.ps.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (c.xbox && c.xbox.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCategory && matchQuery;
    });
  }, [currentCheats, activeCategory, searchQuery]);

  return (
    <div id={`${gameVersion}-cheats-page-container`} className="space-y-8 pb-16">
      
      {/* Intro section banner */}
      <section className="space-y-4">
        <div className="flex items-center space-x-2">
          <span className={`px-2.5 py-0.5 rounded text-[11px] font-extrabold tracking-widest border uppercase ${gameMeta.accentClass}`}>
            {gameMeta.badgeText}
          </span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-100 italic">
          {gameMeta.title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
          {gameMeta.subtitle}
        </p>
      </section>

      {/* Ad slot header placement */}
      <AdSenseUnit slot="header" />

      {/* Controls: Search & Category tabs */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Quick Search */}
          <div className="relative flex-1 max-w-sm">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4.5 w-4.5 text-slate-400" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Filter cheats (e.g., 'weapons' or 'comet')...`}
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-10 pr-4 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-pink-500 transition-all duration-200"
            />
          </div>

          {/* Quick counter */}
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 font-mono">
            Showing {filteredCheats.length} of {currentCheats.length} active cheats
          </span>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2 pb-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  window.scrollTo({ top: 120, behavior: 'smooth' });
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold border transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-905 border-slate-905 dark:bg-white dark:border-white text-white dark:text-slate-950 font-black shadow-md'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-pink-500'
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Cheats display area */}
      {filteredCheats.length === 0 ? (
        <div className="rounded-2xl border border-slate-250 dark:border-slate-800 bg-white dark:bg-slate-900/10 p-12 text-center text-slate-500">
          <p className="font-mono text-sm">No cheat inputs match search guidelines.</p>
          <button
            onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
            className="mt-4 text-xs font-bold text-pink-500 hover:underline"
          >
            Reset filter queries
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCheats.map((cheat) => (
            <CheatCard
              key={cheat.id}
              cheat={cheat}
              isFavorite={favorites.includes(cheat.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}

      {/* Dynamic inline warning / info area */}
      <section className="grid gap-6 lg:grid-cols-3 pt-4">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/10 p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 uppercase font-mono tracking-wider flex items-center space-x-1">
            <Info className="h-4.5 w-4.5 text-rose-500 shrink-0" />
            <span>Achievement Warning Notice</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
            Activating cheat codes will <strong>disable achievements / trophies</strong> for your current game instance session. To guarantee you keep earn rates, save your progress continuously on independent save slots before testing cheats. Restart your game software to safely restart achievement status trackers if needed.
          </p>
        </div>
        <AdSenseUnit slot="sidebar" />
      </section>

    </div>
  );
}
