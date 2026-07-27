import {MMKV} from 'react-native-mmkv';


import {STORAGE_KEYS} from '../constants/storageKeys';

const mmkv = new MMKV({id: 'home-helper'});


/** redux-persist expects an async storage interface. MMKV is sync — wrap it. */
export const reduxPersistStorage = {
  setItem: (key : string, value :string) => {
    mmkv.set(key, value);
    return Promise.resolve(true);
  },
  getItem:(key:string)  => Promise.resolve(mmkv.getString(key) ?? null),
  removeItem: (key : string) => {
    mmkv.delete(key);
    return Promise.resolve();
  },
};

export interface SaveTokensParams {
  accessToken?: string | null;
  refreshToken?: string | null;
}
export const tokenStorage = {
  getAccessToken: () : string | null => mmkv.getString(STORAGE_KEYS.ACCESS_TOKEN) ?? null,
  getRefreshToken: () : string | null => mmkv.getString(STORAGE_KEYS.REFRESH_TOKEN) ?? null,
  save({ accessToken, refreshToken }: SaveTokensParams) : void {
    if (accessToken) {
      mmkv.set(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    }
    if (refreshToken) {
      mmkv.set(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    }
  },
  clear() {
    mmkv.delete(STORAGE_KEYS.ACCESS_TOKEN);
    mmkv.delete(STORAGE_KEYS.REFRESH_TOKEN);
  },
};


export const pushStorage = {
  getFcmToken: (): string | null => mmkv.getString(STORAGE_KEYS.FCM_TOKEN) ?? null,
  setFcmToken: (token: string): void  => mmkv.set(STORAGE_KEYS.FCM_TOKEN, token),
  clear: (): void => mmkv.delete(STORAGE_KEYS.FCM_TOKEN),
};


export function wipeLocalData() {
  mmkv.clearAll();
}


export default mmkv;
