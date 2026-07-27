import {MD3DarkTheme, MD3LightTheme, configureFonts} from 'react-native-paper';


import {DARK_COLORS, LIGHT_COLORS} from './colors';
import {RADIUS, SHADOW, SPACING} from './spacing';


const fontConfig = {
  displayLarge: {fontFamily: 'System', fontWeight: '700', fontSize: 34, lineHeight: 40, letterSpacing: -0.5},
  headlineMedium: {fontFamily: 'System', fontWeight: '700', fontSize: 26, lineHeight: 32, letterSpacing: -0.3},
  titleLarge: {fontFamily: 'System', fontWeight: '700', fontSize: 20, lineHeight: 26},
  titleMedium: {fontFamily: 'System', fontWeight: '600', fontSize: 16, lineHeight: 22},
  bodyLarge: {fontFamily: 'System', fontWeight: '400', fontSize: 16, lineHeight: 24},
  bodyMedium: {fontFamily: 'System', fontWeight: '400', fontSize: 14, lineHeight: 20},
  labelLarge: {fontFamily: 'System', fontWeight: '600', fontSize: 14, lineHeight: 20},
  labelSmall: {fontFamily: 'System', fontWeight: '600', fontSize: 11, lineHeight: 16, letterSpacing: 0.6},
} as const;


const fonts = configureFonts({config: fontConfig});


export const lightTheme = {
  ...MD3LightTheme,
  roundness: 4,
  fonts,
  colors: {...MD3LightTheme.colors, ...LIGHT_COLORS},
  spacing: SPACING,
  radius: RADIUS,
  shadow: SHADOW,
};


export const darkTheme = {
  ...MD3DarkTheme,
  roundness: 4,
  fonts,
  colors: {...MD3DarkTheme.colors, ...DARK_COLORS},
  spacing: SPACING,
  radius: RADIUS,
  shadow: SHADOW,
};


export function themeFor(mode : string) {
  return mode === 'dark' ? darkTheme : lightTheme;
}


export type AppTheme = typeof lightTheme;

export {SPACING, RADIUS, SHADOW};
