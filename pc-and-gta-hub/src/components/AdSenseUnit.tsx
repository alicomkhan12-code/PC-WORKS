import { useState, useEffect } from 'react';

interface AdSenseUnitProps {
  slot: 'header' | 'sidebar' | 'in-content' | 'footer';
  className?: string;
}

export default function AdSenseUnit({ slot, className = '' }: AdSenseUnitProps) {
  const [adLoaded, setAdLoaded] = useState(false);

  useEffect(() => {
    // Simulate natural loading delay
    const timer = setTimeout(() => {
      setAdLoaded(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Dimensions & labels depending on the slot
  const getSlotDetails = () => {
    switch (slot) {
      case 'header':
        return {
          dimensions: 'min-h-[90px] w-full max-w-[728px]',
          label: 'Leaderboard Ad Space (728x90) - Ads will render here upon approval',
          accent: 'border-emerald-500/20 bg-emerald-500/5',
        };
      case 'sidebar':
        return {
          dimensions: 'min-h-[250px] w-full',
          label: 'Sidebar Ad Space (300x250) - Optimized for high CTR clicks',
          accent: 'border-sky-500/20 bg-sky-500/5',
        };
      case 'in-content':
        return {
          dimensions: 'min-h-[120px] w-full',
          label: 'Native In-Article Ad Space - Responsive sizing matches gaming paragraphs',
          accent: 'border-indigo-500/20 bg-indigo-500/5',
        };
      case 'footer':
        return {
          dimensions: 'min-h-[90px] w-full max-w-[970px]',
          label: 'Anchored Footer Ad Space (970x90) - Matches footer layout seamlessly',
          accent: 'border-rose-500/20 bg-rose-500/5',
        };
    }
  };

  const details = getSlotDetails();

  return (
    <div
      id={`adsense-wrapper-${slot}`}
      className={`relative mx-auto flex flex-col items-center justify-center rounded-xl border border-dashed p-4 text-center transition-all duration-300 ${details.accent} ${className}`}
    >
      <span className="absolute top-1 left-3 text-[9px] font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase">
        ADVERTISEMENT
      </span>

      {!adLoaded ? (
        <div className="flex flex-col items-center space-y-2 py-4">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 dark:border-slate-600 border-t-indigo-500"></div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">Initializing AdSense slot...</p>
        </div>
      ) : (
        <div className={`flex flex-col items-center justify-center py-4 ${details.dimensions}`}>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 max-w-md px-4">
            {details.label}
          </p>
          <div className="mt-2 flex items-center space-x-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700">
            <svg className="h-3 w-3 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>Fully SEO Optimized & policy-compliant placement</span>
          </div>
        </div>
      )}
    </div>
  );
}
