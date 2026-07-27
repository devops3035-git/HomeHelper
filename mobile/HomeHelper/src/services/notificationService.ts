import {PermissionsAndroid, Platform} from 'react-native';


import apiClient from '../api/client';
import {ENDPOINTS} from '../api/endpoints';
import {firebaseMessaging} from '../config/firebase';
import {pushStorage} from './storage';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';



async function askAndroidPermission() {
  if (Platform.OS !== 'android' || Platform.Version < 33) {
    return true;
  }
  const result = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
  );
  return result === PermissionsAndroid.RESULTS.GRANTED;
}


export const notificationService = {
  /** Ask, fetch the FCM token, and hand it to the backend. Safe to call twice. */
  async register() {
    const androidOk = await askAndroidPermission();
    if (!androidOk) {
      return null;
    }


    const status = await firebaseMessaging().requestPermission();
    const granted =
      status === firebaseMessaging.AuthorizationStatus?.AUTHORIZED ||
      status === firebaseMessaging.AuthorizationStatus?.PROVISIONAL ;
    if (!granted) {
      return null;
    }


    const token = await firebaseMessaging().getToken();
    if (!token) {
      return null;
    }


    await apiClient.post(ENDPOINTS.devices, {
      fcm_token: token,
      platform: Platform.OS === 'ios' ? 'ios' : 'android',
    });
    pushStorage.setFcmToken(token);
    return token;
  },


  async unregister() {
    const token = pushStorage.getFcmToken();
    if (!token) {
      return;
    }
    try {
      await apiClient.delete(ENDPOINTS.device(token));
    } catch {
      // Signing out should never fail because of a push cleanup.
    }
    pushStorage.clear();
  },


  /** Foreground messages + token rotation. Returns an unsubscribe function. */
  listen(onMessage : (message: FirebaseMessagingTypes.RemoteMessage) => void) {
    const unsubscribeMessage = firebaseMessaging().onMessage(onMessage);
    const unsubscribeRefresh = firebaseMessaging().onTokenRefresh(async token => {
      pushStorage.setFcmToken(token);
      try {
        await apiClient.post(ENDPOINTS.devices, {
          fcm_token: token,
          platform: Platform.OS === 'ios' ? 'ios' : 'android',
        });
      } catch {
        // Retried on next app start.
      }
    });
    return () => {
      unsubscribeMessage();
      unsubscribeRefresh();
    };
  },
};


export default notificationService;
