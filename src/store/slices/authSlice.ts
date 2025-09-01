import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type SupabaseClient } from "@supabase/supabase-js";

interface ClerkUser {
  id: string;
  emailAddresses: Array<{ emailAddress: string }>;
}

interface ClerkSession {
  getToken: (options?: { template?: string }) => Promise<string | null>;
  user?: {
    id: string;
  };
  id?: string;
  createdAt?: Date;
}

interface AuthState {
  user: ClerkUser | null;
  session: ClerkSession | null;
  supabaseClient: SupabaseClient | null;
  isAuthenticated: boolean;
  loading: boolean;
}

const initialState: AuthState = {
  user: null,
  session: null,
  supabaseClient: null,
  isAuthenticated: false,
  loading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<ClerkUser | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    setSession: (state, action: PayloadAction<ClerkSession | null>) => {
      state.session = action.payload;
    },
    setSupabaseClient: (
      state,
      action: PayloadAction<SupabaseClient | null>
    ) => {
      state.supabaseClient = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    initializeSupabaseClient: (
      _state,
      _action: PayloadAction<{ session: ClerkSession }>
    ) => {
      // To będzie obsłużone w saga
    },
    logout: (state) => {
      state.user = null;
      state.session = null;
      state.supabaseClient = null;
      state.isAuthenticated = false;
    },
  },
});

export const {
  setUser,
  setSession,
  setSupabaseClient,
  setLoading,
  initializeSupabaseClient,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
