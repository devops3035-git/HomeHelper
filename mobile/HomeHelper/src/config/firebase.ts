/**
 * Firebase is initialised natively from google-services.json (Android) and
 * GoogleService-Info.plist (iOS), so there is no JS init call. This module
 * just exposes the pieces the app uses, in one place.
 */
import auth from '@react-native-firebase/auth';
import messaging from '@react-native-firebase/messaging';
import {FirebaseAuthTypes} from '@react-native-firebase/auth';


export const firebaseAuth = auth;
export const firebaseMessaging = messaging;


export const FIREBASE_ERROR_MESSAGES: Record<string, string> = {
  'auth/invalid-email': 'That email address is not valid.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/user-not-found': 'No account found with that email.',
  'auth/wrong-password': 'Incorrect password. Try again.',
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/email-already-in-use': 'An account already exists with that email.',
  'auth/weak-password': 'Use at least 6 characters for the password.',
  'auth/network-request-failed': 'No connection. Check your network.',
  'auth/too-many-requests': 'Too many attempts. Wait a moment and try again.',
};


export function readableAuthError(
  error: FirebaseAuthTypes.NativeFirebaseAuthError | Error | unknown,
): string {
  const code = (error as {code?: string})?.code;
  const message = (error as {message?: string})?.message;

  return (
    (code && FIREBASE_ERROR_MESSAGES[code]) ||
    message ||
    'Something went wrong. Try again.'
  );
}
