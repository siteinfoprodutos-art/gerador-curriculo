export type ThemeMode = 'light' | 'dark' | 'system';

export interface AppSettings {
  theme: ThemeMode;
  corDestaque: string;
  autoSave: boolean;
  fontSize: 'compact' | 'standard' | 'spacious';
}
