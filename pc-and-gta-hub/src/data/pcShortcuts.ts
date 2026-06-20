import { PCShortcut } from '../types';

export const pcShortcuts: PCShortcut[] = [
  // Windows Shortcuts
  {
    id: 'win-copy',
    category: 'Windows',
    action: 'Copy Selected Elements',
    keys: ['Ctrl', 'C'],
    description: 'Copies the highlighted text, items, or folders to the clipboard.',
    popular: true
  },
  {
    id: 'win-paste',
    category: 'Windows',
    action: 'Paste Copied Elements',
    keys: ['Ctrl', 'V'],
    description: 'Pastes contents previously stored on the clipboard.',
    popular: true
  },
  {
    id: 'win-cut',
    category: 'Windows',
    action: 'Cut Selected Elements',
    keys: ['Ctrl', 'X'],
    description: 'Cuts highlighted elements to the clipboard, removing them from source.',
    popular: false
  },
  {
    id: 'win-undo',
    category: 'Windows',
    action: 'Undo Last Action',
    keys: ['Ctrl', 'Z'],
    description: 'Reverts the most recent operation, text alteration, or movement.',
    popular: true
  },
  {
    id: 'win-redo',
    category: 'Windows',
    action: 'Redo Last Action',
    keys: ['Ctrl', 'Y'],
    description: 'Re-applies the action that was undone.',
    popular: false
  },
  {
    id: 'win-lock',
    category: 'Windows',
    action: 'Lock Your Computer',
    keys: ['Win', 'L'],
    description: 'Locks the desktop immediately and requires authentication to re-enter.',
    popular: true
  },
  {
    id: 'win-settings',
    category: 'Windows',
    action: 'Open Windows Settings Panel',
    keys: ['Win', 'I'],
    description: 'Brings up the primary Windows OS Settings interface directly.',
    popular: false
  },
  {
    id: 'win-screenshot',
    category: 'Windows',
    action: 'Snippet & Area Screenshot',
    keys: ['Win', 'Shift', 'S'],
    description: 'Launches the Snip & Sketch crop utility for customized screen captures.',
    popular: true
  },
  {
    id: 'win-taskmgr',
    category: 'Windows',
    action: 'Open Windows Task Manager',
    keys: ['Ctrl', 'Shift', 'Esc'],
    description: 'Immediately opens Task Manager to check processes and force-close apps.',
    popular: true
  },
  {
    id: 'win-desktop',
    category: 'Windows',
    action: 'Show/Hide Desktop Toggle',
    keys: ['Win', 'D'],
    description: 'Instantly minimizes all active windows or restores them.',
    popular: false
  },
  {
    id: 'win-alt4',
    category: 'Windows',
    action: 'Force Close Active Window',
    keys: ['Alt', 'F4'],
    description: 'Closes the current active application or program instantly.',
    popular: true
  },
  {
    id: 'win-switch',
    category: 'Windows',
    action: 'Switch Between Active Apps',
    keys: ['Alt', 'Tab'],
    description: 'Cycles sequentially through open application windows.',
    popular: true
  },

  // File Explorer Shortcuts
  {
    id: 'fe-open',
    category: 'File Explorer',
    action: 'Open File Explorer Directory',
    keys: ['Win', 'E'],
    description: 'Immediately opens the default File Explorer window showing Quick Access.',
    popular: true
  },
  {
    id: 'fe-new',
    category: 'File Explorer',
    action: 'Create New Empty Folder',
    keys: ['Ctrl', 'Shift', 'N'],
    description: 'Quickly creates a new folder in the active open window.',
    popular: false
  },
  {
    id: 'fe-search',
    category: 'File Explorer',
    action: 'Focus Explorer Search Field',
    keys: ['Ctrl', 'F'],
    description: 'Selects and activates the search input inside a folder.',
    popular: false
  },
  {
    id: 'fe-refresh',
    category: 'File Explorer',
    action: 'Refresh File Viewport',
    keys: ['F5'],
    description: 'Refreshes and reloads files and directory information mapping.',
    popular: false
  },
  {
    id: 'fe-perm',
    category: 'File Explorer',
    action: 'Perm-Delete (Bypass Recycle)',
    keys: ['Shift', 'Delete'],
    description: 'Permanently deletes selected files without moving them to the Recycle Bin.',
    popular: true
  },
  {
    id: 'fe-rename',
    category: 'File Explorer',
    action: 'Rename Selected Element',
    keys: ['F2'],
    description: 'Enters inline edit-mode for renaming selected file or folders.',
    popular: false
  },
  {
    id: 'fe-all',
    category: 'File Explorer',
    action: 'Select All Items in Viewport',
    keys: ['Ctrl', 'A'],
    description: 'Selects every file, folder, and item in the current directory.',
    popular: false
  },

  // Browser Shortcuts
  {
    id: 'br-newtab',
    category: 'Browser',
    action: 'Open New Blank Tab',
    keys: ['Ctrl', 'T'],
    description: 'Creates a clean, active tab inside your internet browser.',
    popular: true
  },
  {
    id: 'br-close',
    category: 'Browser',
    action: 'Close Selected Tab',
    keys: ['Ctrl', 'W'],
    description: 'Closes the current operational tab instantly.',
    popular: false
  },
  {
    id: 'br-reopen',
    category: 'Browser',
    action: 'Restore Recently Closed Tab',
    keys: ['Ctrl', 'Shift', 'T'],
    description: 'Opens the most recently closed tab, remembering prior scroll history.',
    popular: true
  },
  {
    id: 'br-hist',
    category: 'Browser',
    action: 'Open Browsing History Page',
    keys: ['Ctrl', 'H'],
    description: 'Opens a list page detailing your historical browser activity streams.',
    popular: false
  },
  {
    id: 'br-incog',
    category: 'Browser',
    action: 'Launch Incognito Window',
    keys: ['Ctrl', 'Shift', 'N'],
    description: 'Opens a new private browsing workspace (Chrome, Edge, Opera, Vivaldi).',
    popular: true
  },
  {
    id: 'br-zoomin',
    category: 'Browser',
    action: 'Zoom In Viewport',
    keys: ['Ctrl', '+'],
    description: 'Increases text and visual element scaling in the browser tab.',
    popular: false
  },
  {
    id: 'br-zoomout',
    category: 'Browser',
    action: 'Zoom Out Viewport',
    keys: ['Ctrl', '-'],
    description: 'Decreases scaling to view more website layout on the screen.',
    popular: false
  },
  {
    id: 'br-focus',
    category: 'Browser',
    action: 'Focus Address/URL Bar',
    keys: ['Ctrl', 'L'],
    description: 'Selects URL text and moves cursor focus onto the browsers address entry.',
    popular: false
  },

  // MS Word Shortcuts
  {
    id: 'wd-save',
    category: 'Microsoft Word',
    action: 'Save Active Document',
    keys: ['Ctrl', 'S'],
    description: 'Saves current modifications made to your text document.',
    popular: true
  },
  {
    id: 'wd-bold',
    category: 'Microsoft Word',
    action: 'Apply Bold Styling',
    keys: ['Ctrl', 'B'],
    description: 'Toggles thick bold font styling on the selected characters.',
    popular: false
  },
  {
    id: 'wd-italic',
    category: 'Microsoft Word',
    action: 'Apply Italicize Styling',
    keys: ['Ctrl', 'I'],
    description: 'Italicizes highlight selections or next insertions.',
    popular: false
  },
  {
    id: 'wd-under',
    category: 'Microsoft Word',
    action: 'Underline Highlighted Text',
    keys: ['Ctrl', 'U'],
    description: 'Adds an underline stroke below selection blocks.',
    popular: false
  },
  {
    id: 'wd-link',
    category: 'Microsoft Word',
    action: 'Insert Hyperlink Embed',
    keys: ['Ctrl', 'K'],
    description: 'Opens the insert anchor prompt to stitch web links over text.',
    popular: false
  },
  {
    id: 'wd-print',
    category: 'Microsoft Word',
    action: 'Open Print Blueprint Menu',
    keys: ['Ctrl', 'P'],
    description: 'Brings up pagination options and print settings dashboard directly.',
    popular: false
  },
  {
    id: 'wd-replace',
    category: 'Microsoft Word',
    action: 'Find & Replace Engine',
    keys: ['Ctrl', 'H'],
    description: 'Launches lookup search with fields to replace matched characters.',
    popular: false
  },

  // Gaming Shortcuts
  {
    id: 'gm-gamebar',
    category: 'Gaming',
    action: 'Trigger Xbox Game Bar',
    keys: ['Win', 'G'],
    description: 'Pulls down the system dashboard overlay for overlays, widget adjustments, and performance checkups.',
    popular: true
  },
  {
    id: 'gm-record',
    category: 'Gaming',
    action: 'Toggle Screen Record Capture',
    keys: ['Win', 'Alt', 'R'],
    description: 'Directly starts/stops active recording of current gaming software.',
    popular: true
  },
  {
    id: 'gm-steamss',
    category: 'Gaming',
    action: 'Steam System Screenshot',
    keys: ['F12'],
    description: 'Captures and saves a picture of the running game inside Steam container client.',
    popular: false
  },
  {
    id: 'gm-discord',
    category: 'Gaming',
    action: 'Discord Overlay Toggle',
    keys: ['Shift', '`'],
    description: 'Brings up Discord overlay in compatible gaming canvases to text/voice chat.',
    popular: false
  },
  {
    id: 'gm-fps',
    category: 'Gaming',
    action: 'NVIDIA Performance Overlay',
    keys: ['Alt', 'R'],
    description: 'Toggles GeForce Experience metric layouts detailing active frames-per-second and GPU/CPU thermals.',
    popular: true
  }
];
