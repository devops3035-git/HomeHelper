import {Platform} from 'react-native';


/**
 * Local development endpoints.
 * The Android emulator cannot see "localhost" — 10.0.2.2 is the host machine.
 * On a physical device, replace these with your machine's LAN IP,
 * e.g. http://192.168.1.7:8000/api/v1
 */
export const API_BASE_URL = Platform.select({
  android: 'http://10.0.2.2:8000/api/v1',
  ios: 'http://localhost:8000/api/v1',
  default: 'http://localhost:8000/api/v1',
});


export const REQUEST_TIMEOUT_MS = 15000;
export const CURRENCY_SYMBOL = '₹';
export const CURRENCY_LOCALE = 'en-IN';
