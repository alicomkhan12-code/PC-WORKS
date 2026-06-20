import { useState, useMemo } from 'react';
import { pcShortcuts } from '../data/pcShortcuts';
import ShortcutCard from '../components/ShortcutCard';
import AdSenseUnit from '../components/AdSenseUnit';
import { Search, Keyboard, Monitor, Chrome, FolderOpen, FileText, Gamepad2 } from 'lucide-react';

interface PCShortcutsPageProps {
  favorites: string[];
  onToggleFavorite: (id: string, type: 'shortcut' | 'cheat') => void;
}

type FilterCategory = 'All' | 'Windows' | 'File Explorer' | 'Browser' | 'Microsoft Word' | 'Gaming';

export default function PCShortcutsPage({ favorites, onToggleFavorite }: PCShortcutsPageProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Category list details
  const categories: Array<{ label: FilterCategory; icon: any; count: number }> = useMemo(() => {
    return [
      { label: 'All', icon: Keyboard, count: pcShortcuts.length },
      { label: 'Windows', icon: Monitor, count: pcShortcuts.filter(s => s.category === 'Windows').length },
      { label: 'File Explorer', icon: FolderOpen, count: pcShortcuts.filter(s => s.category === 'File Explorer').length },
      { label: 'Browser', icon: Chrome, count: pcShortcuts.filter(s => s.category === 'Browser').length },
      { label: 'Microsoft Word', icon: FileText, count: pcShortcuts.filter(s => s.category === 'Microsoft Word').length },
      { label: 'Gaming', icon: Gamepad2, count: pcShortcuts.filter(s => s.category === 'Gaming').length },
    ];
  }, []);

  // Filter shortcuts
  const filteredShortcuts = useMemo(() => {
    return pcShortcuts.filter((s) => {
      const matchCategory = activeCategory === 'All' || s.category === activeCategory;
      const matchSearch =
        searchQuery === '' ||
        s.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.keys.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div id="pc-shortcuts-page" className="space-y-8 pb-16">
      
      {/* Intro Header */}
      <section className="space-y-4">
        <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <span>PC & Windows Keyboard Shortcuts</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl">
          Instantly reference verified keyboard shortcuts to boost your productivity. Use the interactive filters to find Windows, Browser, Word, or Gaming commands in seconds.
        </p>
      </section>

      {/* Ad top */}
      <AdSenseUnit slot="header" />

      {/* Control board with Search and Tabs */}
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
              placeholder="Filter shortcuts (e.g., 'copy')..."
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-10 pr-4 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:outline-none transition-all duration-200"
            />
          </div>

          {/* Quick Counter */}
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 font-mono">
            Showing {filteredShortcuts.length} of {pcShortcuts.length} entries
          </span>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2 pb-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                onClick={() => {
                  setActiveCategory(cat.label);
                  window.scrollTo({ top: 120, behavior: 'smooth' });
                }}
                className={`flex items-center space-x-1.5 rounded-full px-4 py-2 text-xs font-bold border transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-indigo-500'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{cat.label}</span>
                <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none ${
                  isActive
                    ? 'bg-indigo-700 text-indigo-100'
                    : 'bg-slate-105 dark:bg-slate-800 text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Shortcuts List Grid */}
      {filteredShortcuts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/10 p-12 text-center text-slate-500">
          <p className="font-mono text-sm">No shortcuts match filter conditions.</p>
          <button
            onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
            className="mt-4 text-xs font-bold text-indigo-550 dark:text-indigo-400 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredShortcuts.map((shortcut) => (
            <ShortcutCard
              key={shortcut.id}
              shortcut={shortcut}
              isFavorite={favorites.includes(shortcut.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}

      {/* Bottom Ad area and tips */}
      <section className="grid gap-6 lg:grid-cols-3 pt-4">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/10 p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 uppercase font-mono tracking-wider">
            Quick Tip: Windows Keyboard Snapping
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
            Did you know you can snap active windows directly to margins using the keyboard? Hold the <strong>Windows Key (Win)</strong> and press any <strong>Arrow Key (Left/Right/Up/Down)</strong> to pin the window directly to the margins. This makes multitasking and side-by-side editing incredibly slick!
          </p>
        </div>
        <AdSenseUnit slot="sidebar" />
      </section>

    </div>
  );
}
