export interface PCShortcut {
  id: string;
  category: 'Windows' | 'File Explorer' | 'Browser' | 'Microsoft Word' | 'Gaming';
  action: string;
  keys: string[];
  description: string;
  popular?: boolean;
}

export type GTAVersion = 'gta5' | 'gtavc' | 'gta4';

export interface GTACheat {
  id: string;
  game: GTAVersion;
  category: 'Weapons' | 'Vehicles' | 'Police/Wanted Level' | 'Health & Armor' | 'Special Abilities' | 'Weather' | 'General';
  cheatName: string;
  code: string; // Major PC input or phone number
  description: string;
  pc?: string;
  ps?: string;
  xbox?: string;
  phone?: string;
  popular?: boolean;
}

export interface FavoriteItem {
  id: string;
  type: 'shortcut' | 'cheat';
}

export type PageName =
  | 'home'
  | 'pc-shortcuts'
  | 'gta-5-cheats'
  | 'gta-vice-city-cheats'
  | 'gta-4-cheats'
  | 'favorites'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'disclaimer'
  | 'terms';

export interface BreadcrumbItem {
  label: string;
  page?: PageName;
}
