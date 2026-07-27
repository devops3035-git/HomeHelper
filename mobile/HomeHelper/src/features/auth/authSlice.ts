import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';


import authService ,{AuthParams} from '../../services/authService';
import notificationService from '../../services/notificationService';

export interface AppUser {
  uid: string;
  email: string | null;
  displayName?: string | null;
  photoURL?: string | null;
}

type AuthStatus = 'idle' | 'loading' | 'ready' | 'error';

interface AuthState {
  user: AppUser | null;
  status: AuthStatus;
  bootstrapped: boolean;
  error: string | null;
  resetEmailSent: boolean;
}

const initialState : AuthState= {
  user: null,
  status: 'idle', // idle | loading | ready | error
  bootstrapped: false,
  error: null,
  resetEmailSent: false,
};

function toErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'Something went wrong. Try again.';
}

export const bootstrapSession = createAsyncThunk<AppUser | null, void>(
  'auth/bootstrap',
  async (_, {rejectWithValue}) => {
    try {
      const user = await authService.restoreSession();
      if (user) {
        notificationService.register().catch(() => {});
      }
      return user;
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);


export const login = createAsyncThunk<AppUser, AuthParams>('auth/login', async (form, {rejectWithValue}) => {
  try {
    const user = await authService.login(form);
    notificationService.register().catch(() => {});
    return user;
  } catch (error) {
    return rejectWithValue(toErrorMessage(error));
  }
});


export const signup = createAsyncThunk<AppUser, AuthParams>('auth/signup', async (form, {rejectWithValue}) => {
  try {
    const user = await authService.signup(form);
    notificationService.register().catch(() => {});
    return user;
  } catch (error) {
    return rejectWithValue(toErrorMessage(error));
  }
});


export const sendPasswordReset = createAsyncThunk<boolean, string>(
  'auth/reset',
  async (email, {rejectWithValue}) => {
    try {
      await authService.sendPasswordReset(email);
      return true;
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);


export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (changes : AuthParams, {rejectWithValue}) => {
    try {
      return await authService.updateProfile(changes);
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);


export const logout = createAsyncThunk('auth/logout', async () => {
  await notificationService.unregister();
  await authService.logout();
});


const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
      state.resetEmailSent = false;
    },
    sessionExpired(state) {
      state.user = null;
      state.status = 'idle';
      state.error = 'Your session has expired. Sign in again.';
    },
  },
  extraReducers: builder => {
    const pending = (state: AuthState) => {
      state.status = 'loading';
      state.error = null;
    };
    const rejected = (state: AuthState, action: PayloadAction<unknown>) => {
      state.status = 'error';
      state.error = (action.payload as string) || 'Something went wrong. Try again.';
    };


    builder
      .addCase(bootstrapSession.pending, pending)
      .addCase(bootstrapSession.fulfilled, (state, action) => {
        state.user = action.payload ?? null;
        state.status = 'ready';
        state.bootstrapped = true;
      })
      .addCase(bootstrapSession.rejected, state => {
        state.user = null;
        state.status = 'idle';
        state.bootstrapped = true;
      })
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = 'ready';
      })
      .addCase(login.rejected, rejected)
      .addCase(signup.pending, pending)
      .addCase(signup.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = 'ready';
      })
      .addCase(signup.rejected, rejected)
      .addCase(sendPasswordReset.pending, pending)
      .addCase(sendPasswordReset.fulfilled, state => {
        state.status = 'ready';
        state.resetEmailSent = true;
      })
      .addCase(sendPasswordReset.rejected, rejected)
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = 'ready';
      })
      .addCase(updateProfile.rejected, rejected)
      .addCase(logout.fulfilled, state => {
        state.user = null;
        state.status = 'idle';
        state.error = null;
      });
  },
});


export const {clearAuthError, sessionExpired} = authSlice.actions;


export const selectUser = (state: {auth: AuthState}) => state.auth.user;
export const selectIsSignedIn = (state: {auth: AuthState}) => Boolean(state.auth.user);
export const selectAuthStatus = (state: {auth: AuthState}) => state.auth.status;
export const selectAuthError = (state: {auth: AuthState}) => state.auth.error;
export const selectBootstrapped = (state: {auth: AuthState}) => state.auth.bootstrapped;
export const selectResetEmailSent = (state: {auth: AuthState}) => state.auth.resetEmailSent;


export default authSlice.reducer;
