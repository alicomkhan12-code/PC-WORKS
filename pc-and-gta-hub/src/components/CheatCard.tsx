import { useState } from 'react';
import { GTACheat } from '../types';
import {
  Copy,
  Share2,
  Star,
  Check,
  Swords,
  Car,
  Shield,
  Heart,
  Zap,
  Cloud,
  HelpCircle,
  PhoneCall
} from 'lucide-react';

interface CheatCardProps {
  cheat: GTACheat;
  isFavorite: boolean;
  onToggleFavorite: (id: string, type: 'shortcut' | 'cheat') => void;
}

export default function CheatCard({ cheat, isFavorite, onToggleFavorite }: CheatCardProps) {
  // Determine available platforms to display as tabs
  const platforms: Array<'pc' | 'ps' | 'xbox' | 'phone'> = [];
  if (cheat.pc) platforms.push('pc');
  if (cheat.ps) platforms.push('ps');
  if (cheat.xbox) platforms.push('xbox');
  if (cheat.phone) platforms.push('phone');

  // Fallback if none are specifically defined, use the main 'code'
  const defaultPlatform = platforms.length > 0 ? platforms[0] : 'pc';
  const [activePlatform, setActivePlatform] = useState<'pc' | 'ps' | 'xbox' | 'phone'>(defaultPlatform);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  // Get Category Icon
  const getCategoryIcon = () => {
    switch (cheat.category) {
      case 'Weapons':
        return <Swords className="h-5 w-5 text-red-500" />;
      case 'Vehicles':
        return <Car className="h-5 w-5 text-indigo-500" />;
      case 'Police/Wanted Level':
        return <Shield className="h-5 w-5 text-blue-500" />;
      case 'Health & Armor':
        return <Heart className="h-5 w-5 text-rose-500" />;
      case 'Special Abilities':
        return <Zap className="h-5 w-5 text-yellow-500" />;
      case 'Weather':
        return <Cloud className="h-5 w-5 text-sky-500" />;
      default:
        return <HelpCircle className="h-5 w-5 text-purple-500" />;
    }
  };

  const getCategoryStyle = () => {
    switch (cheat.category) {
      case 'Weapons':
        return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
      case 'Vehicles':
        return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
      case 'Police/Wanted Level':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'Health & Armor':
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
      case 'Special Abilities':
        return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20';
      case 'Weather':
        return 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20';
      default:
        return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20';
    }
  };

  const getGameLabel = () => {
    switch (cheat.game) {
      case 'gta5':
        return { label: 'GTA V', style: 'bg-emerald-600 text-white' };
      case 'gtavc':
        return { label: 'GTA Vice City', style: 'bg-pink-600 text-white' };
      case 'gta4':
        return { label: 'GTA IV', style: 'bg-amber-600 text-white' };
    }
  };

  // Extract sequence for active platform
  const getActiveSequence = () => {
    if (platforms.length === 0) {
      return cheat.code; // Fallback
    }
    switch (activePlatform) {
      case 'pc':
        return cheat.pc || cheat.code;
      case 'ps':
        return cheat.ps || 'N/A';
      case 'xbox':
        return cheat.xbox || 'N/A';
      case 'phone':
        return cheat.phone || 'N/A';
      default:
        return cheat.code;
    }
  };

  const sequence = getActiveSequence();

  // Handle Copy of Active Code
  const handleCopy = async () => {
    const textToCopy = `${cheat.cheatName} [${activePlatform.toUpperCase()}]: ${sequence}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  // Handle Share cheat
  const handleShare = async () => {
    const shareText = `GTA Cheats: ${cheat.cheatName} (${getGameLabel().label}) ➔ Input: ${sequence} [${activePlatform.toUpperCase()}]. Find more active codes at PC Shortcuts & GTA Cheats Hub!`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: cheat.cheatName,
          text: shareText,
          url: window.location.origin
        });
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } catch (err) {
        console.log('Share aborted', err);
      }
    } else {
      // Fallback paste directly to clipboard
      try {
        await navigator.clipboard.writeText(shareText);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } catch (err) {
        console.error('Failed to execute share copy: ', err);
      }
    }
  };

  const game = getGameLabel();

  return (
    <div
      id={`cheat-card-${cheat.id}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 shadow-sm hover:shadow-md hover:border-pink-500/30 dark:hover:border-pink-500/20 transition-all duration-300"
    >
      {cheat.popular && (
        <span className="absolute -top-[1px] -right-[1px] rounded-bl-xl bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white tracking-wider">
          POPULAR CHEAT
        </span>
      )}

      {/* Header tags & favorite */}
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-0.5 rounded text-[11px] font-extrabold tracking-wider ${game.style}`}>
              {game.label}
            </span>
            <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded text-[11px] font-semibold border ${getCategoryStyle()}`}>
              {getCategoryIcon()}
              <span className="ml-1">{cheat.category}</span>
            </span>
          </div>

          <button
            onClick={() => onToggleFavorite(cheat.id, 'cheat')}
            className={`rounded-lg p-1.5 transition-colors duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 ${
              isFavorite
                ? 'text-yellow-500'
                : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
            }`}
            title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            aria-label="Toggle Favorite"
          >
            <Star className="h-5 w-5 fill-current" />
          </button>
        </div>

        {/* Cheat description */}
        <h4 className="mt-4 text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors duration-200 leading-tight">
          {cheat.cheatName}
        </h4>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[36px]">
          {cheat.description}
        </p>
      </div>

      {/* Platform & Action controls */}
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
        {/* Tab Selection */}
        {platforms.length > 1 && (
          <div className="mb-3 flex border-b border-slate-100 dark:border-slate-800/60 overflow-x-auto scroller-none">
            {platforms.map((plat) => (
              <button
                key={plat}
                onClick={() => setActivePlatform(plat)}
                className={`mr-3 pb-1.5 text-[11px] font-bold tracking-wider uppercase border-b-2 transition-all duration-200 whitespace-nowrap ${
                  activePlatform === plat
                    ? 'border-pink-500 text-pink-500 dark:text-pink-400'
                    : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                {plat === 'pc' ? 'PC Code' : plat === 'ps' ? 'PlayStation' : plat === 'xbox' ? 'Xbox' : 'Phone Call'}
              </button>
            ))}
          </div>
        )}

        {/* Dynamic code styling */}
        <div className="flex flex-col space-y-2 py-2">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase font-mono">
            INPUT TRICHARDS
          </span>
          <div className="bg-slate-50 dark:bg-slate-950/40 rounded-xl p-3 border border-slate-100 dark:border-slate-900/60 min-h-[56px] flex items-center justify-between">
            {_renderButtonsSequence(activePlatform, sequence)}
          </div>
        </div>

        {/* Action button bar */}
        <div className="mt-4 flex items-center justify-end space-x-2">
          <button
            onClick={handleCopy}
            className={`flex items-center space-x-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 border ${
              copied
                ? 'bg-emerald-500 text-white border-emerald-500'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-pink-500 dark:hover:text-pink-400 border-slate-200 dark:border-slate-700/60'
            }`}
            title="Copy selection"
            aria-label="Copy cheat input"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            onClick={handleShare}
            className={`flex items-center space-x-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 border ${
              shared
                ? 'bg-pink-500 text-white border-pink-500'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-pink-500 dark:hover:text-pink-400 border-slate-200 dark:border-slate-700/60'
            }`}
            title="Share with players"
            aria-label="Share cheat info"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{shared ? 'Shared/Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Subordinate helper function to render beautiful keypad keys or sequences
function _renderButtonsSequence(platform: 'pc' | 'ps' | 'xbox' | 'phone', sequence: string) {
  if (sequence === 'N/A') {
    return <span className="text-slate-400 text-xs italic">Not available for this setup</span>;
  }

  // If it's PS/Xbox controls, split by commas and render visually
  if (platform === 'ps' || platform === 'xbox') {
    const keys = sequence.split(',').map((k) => k.trim());
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {keys.map((key, i) => {
          // Identify styling based on key contents
          let colorStyle = 'bg-slate-100 dark:bg-slate-850 border-slate-300 dark:border-slate-700';
          if (platform === 'ps') {
            if (['CIRCLE', 'O'].includes(key)) colorStyle = 'bg-red-500/10 text-red-500 border-red-500/20';
            else if (['TRIANGLE', 'Y'].includes(key)) colorStyle = 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            else if (['SQUARE', 'X'].includes(key)) colorStyle = 'bg-purple-500/10 text-purple-500 border-purple-500/20';
            else if (['X', 'A'].includes(key)) colorStyle = 'bg-sky-500/10 text-sky-500 border-sky-500/20';
          } else if (platform === 'xbox') {
            if (key === 'B') colorStyle = 'bg-red-500/10 text-red-500 border-red-500/20';
            else if (key === 'Y') colorStyle = 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
            else if (key === 'X') colorStyle = 'bg-blue-500/10 text-blue-500 border-blue-500/20';
            else if (key === 'A') colorStyle = 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
          }
          return (
            <span key={i} className="flex items-center">
              <kbd className={`kbd-key px-2.5 py-1 text-xs rounded-lg uppercase ${colorStyle}`}>
                {key}
              </kbd>
              {i < keys.length - 1 && (
                <span className="text-[10px] text-slate-400 font-mono ml-1">→</span>
              )}
            </span>
          );
        })}
      </div>
    );
  }

  // If phone, render with inline phone dial design
  if (platform === 'phone') {
    return (
      <div className="flex items-center space-x-2">
        <div className="bg-amber-500/10 p-1.5 rounded-lg">
          <PhoneCall className="h-4 w-4 text-amber-500 animate-pulse" />
        </div>
        <span className="font-mono text-base font-bold tracking-wider text-slate-800 dark:text-slate-200">
          {sequence}
        </span>
      </div>
    );
  }

  // If PC keyword, render like text inside brackets
  return (
    <div className="flex items-center space-x-1">
      <kbd className="kbd-key px-3 py-1 text-sm font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/60">
        {sequence}
      </kbd>
    </div>
  );
}
