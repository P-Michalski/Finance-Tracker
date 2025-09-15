import { call, put, takeEvery, select } from "redux-saga/effects";
import {
  fetchPlannersRequest,
  fetchPlannersSuccess,
  fetchPlannersFailure,
  createPlannerRequest,
  createPlannerSuccess,
  createPlannerFailure,
} from "../slices/plannersSlice";
import { selectSupabaseClient } from "../selectors/authSelectors";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SupabaseClient } from "@supabase/supabase-js";

function* fetchPlannersSaga(): Generator<any, void, any> {
  try {
    // Pobierz Supabase client ze store
    const supabaseClient: SupabaseClient | null = yield select(
      selectSupabaseClient
    );

    if (!supabaseClient) {
      throw new Error("Supabase client not available");
    }

    // Wywołaj Supabase
    const response = yield call(() => supabaseClient.from("planners").select());

    if (response.error) {
      throw response.error;
    }

    // Dispatch success
    yield put(fetchPlannersSuccess(response.data || []));
  } catch (error: any) {
    console.error("Error fetching planners:", error);
    yield put(
      fetchPlannersFailure(error.message || "Failed to fetch planners")
    );
  }
}

function* createPlannerSaga(
  action: PayloadAction<{ name: string; budget: number }>
): Generator<any, void, any> {
  try {
    const { name, budget } = action.payload;

    // Pobierz Supabase client ze store
    const supabaseClient: SupabaseClient | null = yield select(
      selectSupabaseClient
    );

    if (!supabaseClient) {
      throw new Error("Supabase client not available");
    }

    // Wywołaj Supabase insert do tabeli planners
    const plannerResponse = yield call(() =>
      supabaseClient
        .from("planners")
        .insert({ name, budget: budget || null })
        .select()
        .single()
    );

    if (plannerResponse.error) {
      throw plannerResponse.error;
    }

    // Dodaj użytkownika jako członka planera do tabeli planner_members
    const memberResponse = yield call(() =>
      supabaseClient.from("planner_members").insert({
        planner_id: plannerResponse.data.id,
      })
    );

    if (memberResponse.error) {
      // Jeśli nie udało się dodać do planner_members, usuń stworzony planner
      yield call(() =>
        supabaseClient
          .from("planners")
          .delete()
          .eq("id", plannerResponse.data.id)
      );
      throw memberResponse.error;
    }

    // Dispatch success
    yield put(createPlannerSuccess(plannerResponse.data));
  } catch (error: any) {
    console.error("Error creating planner:", error);
    yield put(
      createPlannerFailure(error.message || "Failed to create planner")
    );
  }
}

export function* plannersSaga(): Generator<any, void, any> {
  yield takeEvery(fetchPlannersRequest.type, fetchPlannersSaga);
  yield takeEvery(createPlannerRequest.type, createPlannerSaga);
}
