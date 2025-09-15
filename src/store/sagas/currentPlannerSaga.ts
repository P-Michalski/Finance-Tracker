import { call, put, takeEvery, select, all } from "redux-saga/effects";
import {
  switchPlannerRequest,
  switchPlannerSuccess,
  switchPlannerFailure,
} from "../slices/currentPlannerSlice";
import { fetchCategoriesRequest } from "../slices/categoriesSlice";
import { fetchTransactionsRequest } from "../slices/transactionsSlice";
import { selectSupabaseClient } from "../selectors/authSelectors";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { CurrentPlanner } from "../slices/currentPlannerSlice";
import {
  updateBudgetRequest,
  updateBudgetSuccess,
  updateBudgetFailure,
} from "../slices/currentPlannerSlice";

function* switchPlannerSaga(
  action: PayloadAction<{ plannerId: string }>
): Generator<any, void, any> {
  try {
    const { plannerId } = action.payload;

    // Pobierz Supabase client ze store
    const supabaseClient: SupabaseClient | null = yield select(
      selectSupabaseClient
    );

    if (!supabaseClient) {
      throw new Error("Supabase client not available");
    }

    // Pobierz dane plannera
    const response = yield call(() =>
      supabaseClient.from("planners").select("*").eq("id", plannerId).single()
    );

    if (response.error) {
      throw response.error;
    }

    const planner: CurrentPlanner = response.data;

    // Ustaw aktywny planner
    yield put(switchPlannerSuccess(planner));

    // Automatycznie pobierz kategorie i transakcje dla tego plannera
    yield all([
      put(fetchCategoriesRequest({ plannerId })),
      put(fetchTransactionsRequest({ plannerId })),
    ]);
  } catch (error: any) {
    console.error("Error switching planner:", error);
    yield put(
      switchPlannerFailure(error.message || "Failed to switch planner")
    );
  }
}

function* updateBudgetSaga(
  action: PayloadAction<{
    plannerId: string;
    budget: number;
  }>
): Generator<any, void, any> {
  try {
    const { plannerId, budget } = action.payload;

    const supabaseClient: SupabaseClient | null = yield select(
      selectSupabaseClient
    );

    if (!supabaseClient) {
      throw new Error("Supabase client not available");
    }

    // ✅ Zaktualizuj budget w bazie
    const response = yield call(() =>
      supabaseClient
        .from("planners")
        .update({ budget })
        .eq("id", plannerId)
        .select()
        .single()
    );

    if (response.error) {
      throw response.error;
    }

    yield put(updateBudgetSuccess({ budget }));
  } catch (error: any) {
    yield put(
      updateBudgetFailure({
        error: error.message || "Failed to update budget",
      })
    );
  }
}

export function* currentPlannerSaga(): Generator<any, void, any> {
  yield takeEvery(switchPlannerRequest.type, switchPlannerSaga);
  yield takeEvery(updateBudgetRequest.type, updateBudgetSaga);
}
