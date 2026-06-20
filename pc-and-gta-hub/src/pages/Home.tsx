import { useState, useMemo } from 'react';
import { PageName, PCShortcut, GTACheat } from '../types';
import { pcShortcuts } from '../data/pcShortcuts';
import { gta5Cheats } from '../data/gta5Cheats';
import { gtaViceCityCheats } from '../data/gtaViceCityCheats';
import { gta4Cheats } from '../data/gta4Cheats';
import ShortcutCard from '../components/ShortcutCard';
import CheatCard from '../components/CheatCard';
import AdSenseUnit from '../components/AdSenseUnit';
import { Search, Sparkles, BookOpen, Star, ChevronsRight, MonitorPlay, Zap, Trophy } from 'lucide-react';

interface HomeProps {
  onPageChange: (page: PageName) => void;
  favorites: string[];
  onToggleFavorite: (id: string, type: 'shortcut' | 'cheat') => void;
}

export default function Home({ onPageChange, favorites, onToggleFavorite }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Combine cheats database
  const allCheats = useMemo(() => {
    return [...gta5Cheats, ...gtaViceCityCheats, ...gta4Cheats];
  }, []);

  // Filter popular codes
  const popularShortcuts = useMemo(() => {
    return pcShortcuts.filter(s => s.popular).slice(0, 4);
  }, []);

  const popularCheats = useMemo(() => {
    return allCheats.filter(c => c.popular).slice(0, 4);
  }, [allCheats]);

  // Handle instant cross-data search
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return { shortcuts: [], cheats: [] };
    const query = searchQuery.toLowerCase().trim();

    const filteredShortcuts = pcShortcuts.filter(
      s =>
        s.action.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.keys.some(k => k.toLowerCase().includes(query))
    );

    const filteredCheats = allCheats.filter(
      c =>
        c.cheatName.toLowerCase().includes(query) ||
        c.code.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        (c.pc && c.pc.toLowerCase().includes(query)) ||
        (c.ps && c.ps.toLowerCase().includes(query)) ||
        (c.xbox && c.xbox.toLowerCase().includes(query))
    );

    return { shortcuts: filteredShortcuts, cheats: filteredCheats };
  }, [searchQuery, allCheats]);

  const totalResultsCount = searchResults.shortcuts.length + searchResults.cheats.length;

  return (
    <div id="home-page-container" className="space-y-10 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 text-white py-12 px-6 sm:px-12 text-center shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.1),transparent_30%)]" />
        
        <div className="relative max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 px-3.5 py-1 text-xs font-bold text-indigo-400 select-none">
            <Sparkles className="h-3.5 w-3.5 animate-spin text-pink-400" />
            <span>SEO Optimized & AdSense Compliant Gaming Database</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
            All PC Shortcuts & GTA Cheat Codes in One Vault
          </h1>
          
          <p className="text-sm sm:text-base text-slate-400 font-medium max-w-xl mx-auto">
            Quickly locate, interactive-copy, share, and favorite essential productivity hotkeys and verified cheat codes for GTA 5, Grand Theft Auto 4, and Vice City.
          </p>

          {/* Search bar inside hero */}
          <div className="relative mt-8 max-w-lg mx-auto">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="h-5 w-5 text-slate-500" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shortcuts (e.g., 'screenshot') or cheats (e.g., 'invincible')..."
              className="block w-full rounded-2xl border border-slate-700 bg-slate-950/80 py-4 pl-12 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all duration-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. HEADER AD PLACEMENT */}
      <section className="px-1.5">
        <AdSenseUnit slot="header" />
      </section>

      {/* 3. DYNAMIC SEARCH RESULTS AREA (conditional) */}
      {searchQuery && (
        <section className="bg-slate-50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 transition-all duration-300">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-850 pb-4 mb-6">
            <div className="flex items-center space-x-2">
              <div className="h-2.5 w-2.5 rounded-full bg-indigo-500 animate-ping"></div>
              <h2 className="text-lg font-black tracking-tight text-slate-800 dark:text-slate-100">
                Found {totalResultsCount} Matches for "{searchQuery}"
              </h2>
            </div>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              Close Search
            </button>
          </div>

          {totalResultsCount === 0 ? (
            <div className="p-8 text-center text-slate-500 font-mono">
              <p>No shortcuts or cheats match "{searchQuery}"</p>
              <span className="text-xs text-slate-400 block mt-2">Try entering simpler keywords like 'windows', 'bullet', or 'weapon'</span>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Filtered Shortcuts */}
              {searchResults.shortcuts.length > 0 && (
                <div>
                  <h3 className="text-xs font-extrabold tracking-widest text-indigo-500 uppercase mb-4 font-mono">
                    Matches in PC Shortcuts ({searchResults.shortcuts.length})
                  </h3>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {searchResults.shortcuts.map(shortcut => (
                      <ShortcutCard
                        key={shortcut.id}
                        shortcut={shortcut}
                        isFavorite={favorites.includes(shortcut.id)}
                        onToggleFavorite={onToggleFavorite}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Filtered Cheats */}
              {searchResults.cheats.length > 0 && (
                <div>
                  <h3 className="text-xs font-extrabold tracking-widest text-pink-500 uppercase mb-4 font-mono">
                    Matches in GTA Cheats ({searchResults.cheats.length})
                  </h3>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {searchResults.cheats.map(cheat => (
                      <CheatCard
                        key={cheat.id}
                        cheat={cheat}
                        isFavorite={favorites.includes(cheat.id)}
                        onToggleFavorite={onToggleFavorite}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* 4. GAME SELECTOR BENTO HUB */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 select-none">
        
        {/* PC Shortcuts Portal Card */}
        <div
          onClick={() => onPageChange('pc-shortcuts')}
          className="group cursor-pointer overflow-hidden relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 shadow-sm hover:shadow-md hover:border-indigo-500/30 dark:hover:border-indigo-500/20 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-bl-full" />
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300">
            <BookOpen className="h-5 w-5" />
          </div>
          <h3 className="text-base font-black text-slate-800 dark:text-slate-100 tracking-tight">PC Key Commands</h3>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 min-h-[48px]">
            Explore 30+ official hotkeys for Windows, Chrome browser, word documentation, directory structures & games.
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1.5 transition-transform duration-200">
            <span>Explore keys</span>
            <ChevronsRight className="h-3.5 w-3.5 ml-1" />
          </div>
        </div>

        {/* GTA 5 Portal Card */}
        <div
          onClick={() => onPageChange('gta-5-cheats')}
          className="group cursor-pointer overflow-hidden relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 shadow-sm hover:shadow-md hover:border-emerald-500/30 dark:hover:border-emerald-500/20 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-full" />
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-4 group-hover:scale-110 transition-transform duration-300">
            <MonitorPlay className="h-5 w-5" />
          </div>
          <h3 className="text-base font-black text-slate-800 dark:text-slate-100 tracking-tight">GTA 5 Cheats</h3>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 min-h-[48px]">
            Complete GTA 5 console keys, multi-console strings (PS3/PS4/PS5, Xbox, PC Keyboard) and cell dialing numbers.
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1.5 transition-transform duration-200">
            <span>Get codes</span>
            <ChevronsRight className="h-3.5 w-3.5 ml-1" />
          </div>
        </div>

        {/* GTA Vice City Portal Card */}
        <div
          onClick={() => onPageChange('gta-vice-city-cheats')}
          className="group cursor-pointer overflow-hidden relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 shadow-sm hover:shadow-md hover:border-pink-500/30 dark:hover:border-pink-500/20 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-pink-500/10 to-transparent rounded-bl-full" />
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 mb-4 group-hover:scale-110 transition-transform duration-300">
            <Zap className="h-5 w-5" />
          </div>
          <h3 className="text-base font-black text-slate-800 dark:text-slate-100 tracking-tight">GTA Vice City</h3>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 min-h-[48px]">
            Play classic Tommy Vercetti stories with beloved physical PC codes (ASPIRINE, NUTTERTOOLS, PANZER).
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-pink-600 dark:text-pink-400 group-hover:translate-x-1.5 transition-transform duration-200">
            <span>Unlock cheats</span>
            <ChevronsRight className="h-3.5 w-3.5 ml-1" />
          </div>
        </div>

        {/* GTA 4 Portal Card */}
        <div
          onClick={() => onPageChange('gta-4-cheats')}
          className="group cursor-pointer overflow-hidden relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 shadow-sm hover:shadow-md hover:border-amber-500/30 dark:hover:border-amber-500/20 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-bl-full" />
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 mb-4 group-hover:scale-110 transition-transform duration-300">
            <Trophy className="h-5 w-5" />
          </div>
          <h3 className="text-base font-black text-slate-800 dark:text-slate-100 tracking-tight">GTA 4 dialed numbers</h3>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 min-h-[48px]">
            Browse all numerical mobile layouts Niko Bellic dials up to drop active police chases, summon Annihilators or sports vehicles.
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:translate-x-1.5 transition-transform duration-200">
            <span>View list</span>
            <ChevronsRight className="h-3.5 w-3.5 ml-1" />
          </div>
        </div>
      </section>

      {/* 5. POPULAR CODES GRID */}
      <section className="space-y-6">
        <div className="flex items-center space-x-2 border-l-4 border-indigo-500 pl-3">
          <h2 className="text-xl font-black tracking-tight text-slate-800 dark:text-slate-100">
            Trending Shortcuts & Player Commands
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          
          {/* Main List Left */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-100/50 dark:bg-slate-900/30 rounded-2xl p-4 border border-slate-200/50 dark:border-slate-800/80 mb-2">
              <span className="text-[10px] font-mono tracking-widest text-indigo-500 uppercase font-extrabold block mb-2">PRODUCTIVITY FAVORITES</span>
              <div className="grid gap-6 sm:grid-cols-2">
                {popularShortcuts.map(s => (
                  <ShortcutCard
                    key={s.id}
                    shortcut={s}
                    isFavorite={favorites.includes(s.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>

            <div className="bg-slate-100/50 dark:bg-slate-900/30 rounded-2xl p-4 border border-slate-200/50 dark:border-slate-800/80">
              <span className="text-[10px] font-mono tracking-widest text-pink-500 uppercase font-extrabold block mb-2">GAMING RUNS CODES</span>
              <div className="grid gap-6 sm:grid-cols-2">
                {popularCheats.map(c => (
                  <CheatCard
                    key={c.id}
                    cheat={c}
                    isFavorite={favorites.includes(c.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column Sidebar with Ad */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/30 p-5 space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">Quick Stats</h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-805">
                <div className="py-2.5 flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Total PC Hotkeys</span>
                  <span className="text-indigo-500 dark:text-indigo-400 font-mono">35 items</span>
                </div>
                <div className="py-2.5 flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">GTA V cheats</span>
                  <span className="text-emerald-500 dark:text-emerald-400 font-mono">14 items</span>
                </div>
                <div className="py-2.5 flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">GTA VC Classic cheats</span>
                  <span className="text-pink-500 dark:text-pink-400 font-mono">13 items</span>
                </div>
                <div className="py-2.5 flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">GTA IV dial inputs</span>
                  <span className="text-amber-500 dark:text-amber-400 font-mono font-bold">12 items</span>
                </div>
              </div>
            </div>

            <AdSenseUnit slot="sidebar" />
          </div>
          
        </div>
      </section>

      {/* 6. IN-CONTENT MOCK ARTICLE SECTION */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/20 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
          How to Activate GTA Cheats Safely: Best Practices & Troubleshooting
        </h2>
        <div className="text-sm text-slate-500 dark:text-slate-400 space-y-4 leading-relaxed">
          <p>
            Grand Theft Auto codes have remained a historic gaming core since the early days of console releases. However, cheating in newer engines like GTA V and GTA IV alters game registers. If you intend to gather 100% completion achievements or gold medals, triggering inputs is highly discouraged during live missions.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Always Save Before Cheating:</strong> Using cheat codes generally disables Achievements, trophies, and milestones in gaming records for the duration of the current save state session. Save your file first!</li>
            <li><strong>PC Console Keys:</strong> On personal computers, hit the <strong>Tilde key (~)</strong> to summon the primary developer cheat console. Type the keyword uppercase or lowercase and press Enter.</li>
            <li><strong>Phone Numbers (GTA 4 / V):</strong> Open Nico Bellic or Michael/Franklin/Trevor’s mobile, tap dialer, dial numbers listed in our cards, and hit Call. Once successfully triggered, the dialed numbers store inside automated phone shortcut folders!</li>
          </ul>
        </div>
        
        <div className="pt-4">
          <AdSenseUnit slot="in-content" />
        </div>
      </section>

    </div>
  );
}
