import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../store'; // adjust path to wherever your store is configured

export type ThemeMode = 'light' | 'dark' | 'system';
export type Language = 'en' | 'ta';

export interface SettingsState {
  themeMode: ThemeMode;
  language: Language;
  notificationsEnabled: boolean;
}

const initialState: SettingsState = {
  themeMode: 'system',
  language: 'en',
  notificationsEnabled: true,
};

export interface ProfileSettings {
  theme?: ThemeMode;
  language?: Language;
  notifications_enabled?: boolean;
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
    },
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
    },
    setNotificationsEnabled(state, action: PayloadAction<boolean>) {
      state.notificationsEnabled = action.payload;
    },
    hydrateSettingsFromProfile(state, action: PayloadAction<ProfileSettings | null | undefined>) {
      const profile = action.payload;
      if (!profile) {
        return;
      }
      state.themeMode = profile.theme ?? state.themeMode;
      state.language = profile.language ?? state.language;
      state.notificationsEnabled =
        profile.notifications_enabled ?? state.notificationsEnabled;
    },
  },
});

export const {
  setThemeMode,
  setLanguage,
  setNotificationsEnabled,
  hydrateSettingsFromProfile,
} = settingsSlice.actions;

export const selectThemeMode = (state: RootState): ThemeMode => state.settings.themeMode;
export const selectLanguage = (state: RootState): Language => state.settings.language;
export const selectNotificationsEnabled = (state: RootState): boolean =>
  state.settings.notificationsEnabled;

export default settingsSlice.reducer;