export const THEMES = ['light', 'violet', 'dark'];
export const DEFAULT_THEME = 'violet';

export const PRIORITIES = [
  { value: 'without', label: 'Without priority' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const BOARD_ICONS = [
  'icon-project',
  'icon-star',
  'icon-loading',
  'icon-puzzle',
  'icon-container',
  'icon-lightning',
  'icon-colors',
  'icon-hexagon',
];

export const BACKGROUND_COUNT = 15;
export const BACKGROUNDS = Array.from({ length: BACKGROUND_COUNT }, (_, i) => `bg-${String(i + 1).padStart(2, '0')}`);
