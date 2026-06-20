import { useState } from 'react';
import { PCShortcut } from '../types';
import { Copy, Share2, Star, Check } from 'lucide-react';

interface ShortcutCardProps {
  shortcut: PCShortcut;
  isFavorite: boolean;
  onToggleFavorite: (id: string, type: 'shortcut' | 'cheat') => void;
}

export default function ShortcutCard({ shortcut, isFavorite, onToggleFavorite }: ShortcutCardProps) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const getCategoryColor = () => {
    switch (shortcut.category) {
      case 'Windows':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'File Explorer':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
      case 'Browser':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      case 'Microsoft Word':
        return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
      case 'Gaming':
        return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20';
      default:
        return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20';
    }
  };

  const handleCopy = async () => {
    const textToCopy = `${shortcut.action}: ${shortcut.keys.join(' + ')}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleShare = async () => {
    const shareText = `Check out this PC hotkey! ${shortcut.action} ➔ ${shortcut.keys.join(' + ')}. Discover more at PC Shortcuts & GTA Cheats Hub!`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: shortcut.action,
          text: shareText,
          url: window.location.origin
        });
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    } else {
      // Fallback copy to clipboard
      try {
        await navigator.clipboard.writeText(shareText);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } catch (err) {
        console.error('Share fallback copy error: ', err);
      }
    }
  };

  return (
    <div
      id={`shortcut-card-${shortcut.id}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 shadow-sm hover:shadow-md hover:border-indigo-500/30 dark:hover:border-indigo-500/20 transition-all duration-300"
    >
      {shortcut.popular && (
        <span className="absolute -top-[1px] -right-[1px] rounded-bl-xl bg-orange-500 px-2.5 py-0.5 text-[10px] font-bold text-white tracking-wider">
          TRENDING
        </span>
      )}

      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold border ${getCategoryColor()}`}>
            {shortcut.category}
          </span>
          <button
            onClick={() => onToggleFavorite(shortcut.id, 'shortcut')}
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

        {/* Action Title */}
        <h4 className="mt-4 text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
          {shortcut.action}
        </h4>

        {/* Description */}
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[32px]">
          {shortcut.description}
        </p>
      </div>

      {/* Keys Visual Display Container */}
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center gap-1 min-h-[44px]">
          {shortcut.keys.map((key, index) => (
            <span key={index} className="flex items-center">
              <kbd className="kbd-key">{key}</kbd>
              {index < shortcut.keys.length - 1 && (
                <span className="mx-1 text-slate-400 dark:text-slate-600 font-mono text-sm">+</span>
              )}
            </span>
          ))}
        </div>

        {/* Action button bar */}
        <div className="mt-4 flex items-center justify-end space-x-2">
          <button
            onClick={handleCopy}
            className={`flex items-center space-x-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 border ${
              copied
                ? 'bg-emerald-500 text-white border-emerald-500'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-indigo-500 dark:hover:text-indigo-400 border-slate-200 dark:border-slate-700/60'
            }`}
            title="Copy shortcut trigger"
            aria-label="Copy shortcut text"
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
                ? 'bg-indigo-500 text-white border-indigo-500'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-indigo-500 dark:hover:text-indigo-400 border-slate-200 dark:border-slate-700/60'
            }`}
            title="Share shortcut formula"
            aria-label="Share shortcut info"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{shared ? 'Shared/Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
