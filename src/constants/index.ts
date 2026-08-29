export const SCREENS = {
  HOME: 'Home',
  SLAB: 'Slab',
  FOOTING: 'Footing',
  COLUMN: 'Column',
  STAIRS: 'Stairs',
  BAGS: 'Bags',
  SETTINGS: 'Settings',
} as const;

export type ScreenName = typeof SCREENS[keyof typeof SCREENS];
