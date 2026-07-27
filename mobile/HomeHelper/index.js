/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';

// Reminders that arrive while the app is killed or backgrounded.
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('[FCM] background message', remoteMessage?.data);
});

AppRegistry.registerComponent(appName, () => App);