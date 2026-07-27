import apiClient from '../api/client';
import {ENDPOINTS} from '../api/endpoints';
import {firebaseAuth, readableAuthError} from '../config/firebase';
import {tokenStorage} from './storage';

export interface AuthParams {
  name?: string;
  email?: string;
password?: string;
  currency?: string;
  [key: string]: unknown;
}

/** Trade the Firebase ID token for our own API session. */
async function openApiSession() {
  const user = firebaseAuth().currentUser;
  if (!user) {
    throw new Error('Not signed in.');
  }
  const idToken = await user.getIdToken(true);
  const {data} = await apiClient.post(ENDPOINTS.session, {id_token: idToken});
  tokenStorage.save({
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
  });
  return data.user;
}


export const authService = {
  async login({email="", password=""} : AuthParams) {
    try {
      await firebaseAuth().signInWithEmailAndPassword(email.trim(), password);
      return await openApiSession();
    } catch (error) {
      throw new Error(readableAuthError(error));
    }
  },


  async signup({name = "", email ="", password=""} :AuthParams) {
    try {
      const credential = await firebaseAuth().createUserWithEmailAndPassword(
        email ? email.trim() : "",
        password,
      );
      await credential.user.updateProfile({displayName: name.trim()});
      await credential.user.reload();
      return await openApiSession();
    } catch (error) {
      throw new Error(readableAuthError(error));
    }
  },


  async sendPasswordReset(email : string) {
    try {
      await firebaseAuth().sendPasswordResetEmail(email.trim());
    } catch (error) {
      throw new Error(readableAuthError(error));
    }
  },


  async restoreSession() {
    // A Firebase user survives restarts; our API tokens may not.
    if (!firebaseAuth().currentUser) {
      return null;
    }
    if (tokenStorage.getAccessToken()) {
      const {data} = await apiClient.get(ENDPOINTS.me);
      return data;
    }
    return openApiSession();
  },


  async getProfile() {
    const {data} = await apiClient.get(ENDPOINTS.me);
    return data;
  },


  async updateProfile(changes : AuthParams) {
    const {data} = await apiClient.patch(ENDPOINTS.me, changes);
    return data;
  },


  async logout() {
    try {
      await firebaseAuth().signOut();
    } finally {
      tokenStorage.clear();
    }
  },
};


export default authService;
