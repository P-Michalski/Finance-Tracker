import type { RootState } from '../index'

export const selectAuth = (state: RootState) => state.auth
export const selectUser = (state: RootState) => state.auth.user
export const selectSession = (state: RootState) => state.auth.session
export const selectSupabaseClient = (state: RootState) => state.auth.supabaseClient
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated
export const selectAuthLoading = (state: RootState) => state.auth.loading
