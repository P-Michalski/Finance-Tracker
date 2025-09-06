import { call, put, takeEvery, delay, fork } from "redux-saga/effects";
import { createClient } from "@supabase/supabase-js";
import {
  setSupabaseClient,
  initializeSupabaseClient,
} from "../slices/authSlice";
import { fetchPlannersRequest } from "../slices/plannersSlice";
import type { PayloadAction } from "@reduxjs/toolkit";

function* createSupabaseClientSaga(action: PayloadAction<{ session: any }>) {
  try {
    const { session } = action.payload;

    // Pobierz token z sesji
    const token: string = yield call([session, session.getToken]);

    // Utwórz Supabase client z tokenem
    const supabaseClient = createClient(
      import.meta.env.VITE_SUPABASE_URL!,
      import.meta.env.VITE_SUPABASE_ANON_KEY!,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      }
    );

    // Zapisz client w store
    yield put(setSupabaseClient(supabaseClient));

    yield fork(tokenRefreshWatcher, session);

    // Automatycznie pobierz plannery po zalogowaniu
    yield put(fetchPlannersRequest());
  } catch (error) {
    console.error("Error creating Supabase client:", error);
    yield put(setSupabaseClient(null));
  }
}

function* tokenRefreshWatcher(session: any) {
  try {
    while (true) {
      // Czekaj 1 minutę (JWT zwykle wygasa po 1min)
      yield delay(60 * 1000); // 1 minuta

      console.log("Odświeżam token...");

      // Pobierz nowy token
      const newToken: string = yield call([session, session.getToken]);

      // Stwórz nowy client z nowym tokenem
      const newSupabaseClient = createClient(
        import.meta.env.VITE_SUPABASE_URL!,
        import.meta.env.VITE_SUPABASE_ANON_KEY!,
        {
          global: {
            headers: {
              Authorization: `Bearer ${newToken}`,
            },
          },
        }
      );

      // Zaktualizuj client w store
      yield put(setSupabaseClient(newSupabaseClient));

      console.log("Token odświeżony!");
    }
  } catch (error) {
    console.error("Error refreshing token:", error);
  }
}

export function* authSaga() {
  yield takeEvery(initializeSupabaseClient.type, createSupabaseClientSaga);
}
