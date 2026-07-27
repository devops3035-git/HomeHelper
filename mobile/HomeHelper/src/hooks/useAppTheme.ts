import {useColorScheme} from 'react-native';
import {useTheme} from 'react-native-paper';
import {useSelector} from 'react-redux';


import {selectThemeMode} from '../features/settings/settingsSlice';
import {AppTheme} from '../theme';


/** The Paper theme, already extended with spacing/radius/shadow. */
export function useAppTheme() {
  return useTheme<AppTheme>();
}


/** Resolves "system" against the device setting. */
export function useResolvedThemeMode() {
  const mode = useSelector(selectThemeMode);
  const scheme = useColorScheme();
  if (mode === 'system') {
    return scheme === 'dark' ? 'dark' : 'light';
  }
  return mode;
}


export default useAppTheme;
