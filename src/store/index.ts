import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import authReducer from './slices/authSlice'
import plannersReducer from './slices/plannersSlice'
import currentPlannerReducer from './slices/currentPlannerSlice'
import categoriesReducer from './slices/categoriesSlice'
import transactionsReducer from './slices/transactionsSlice'
import rootSaga from './rootSaga'

// Utwórz saga middleware
const sagaMiddleware = createSagaMiddleware()

// Konfiguruj store
export const store = configureStore({
  reducer: {
    auth: authReducer,
    planners: plannersReducer,
    currentPlanner: currentPlannerReducer,
    categories: categoriesReducer,
    transactions: transactionsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Wyłącz serializability check dla Supabase client
      serializableCheck: {
        ignoredActions: ['auth/setSupabaseClient'],
        ignoredPaths: ['auth.supabaseClient', 'auth.session'],
      },
    }).concat(sagaMiddleware),
})

// Uruchom saga
sagaMiddleware.run(rootSaga)

// Typy dla TypeScript
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
