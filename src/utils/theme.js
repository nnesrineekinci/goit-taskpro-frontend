import { DEFAULT_THEME, THEMES } from './constants.js';

const KEY = 'taskpro-theme';

export const getSavedTheme = () => {
  try {
    const saved = localStorage.getItem(KEY);
    return THEMES.includes(saved) ? saved : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
};

export const applyTheme = (theme) => {
  const value = THEMES.includes(theme) ? theme : DEFAULT_THEME;
  document.documentElement.dataset.theme = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // storage can be blocked, the theme still works for this visit
  }
};
