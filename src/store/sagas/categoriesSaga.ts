import { call, put, takeEvery, select } from "redux-saga/effects";
import {
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
  createCategoryRequest,
  createCategorySuccess,
  createCategoryFailure,
  deleteCategoryRequest,
  deleteCategorySuccess,
  deleteCategoryFailure,
} from "../slices/categoriesSlice";
import { selectSupabaseClient } from "../selectors/authSelectors";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  updateCategoryRequest,
  updateCategorySuccess,
  updateCategoryFailure,
} from "../slices/categoriesSlice";

function* fetchCategoriesSaga(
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

    // Pobierz kategorie dla plannera
    const response = yield call(() =>
      supabaseClient
        .from("categories")
        .select("*")
        .eq("planner_id", plannerId)
        .order("name", { ascending: true })
    );

    if (response.error) {
      throw response.error;
    }

    yield put(fetchCategoriesSuccess(response.data || []));
  } catch (error: any) {
    console.error("Error fetching categories:", error);
    yield put(
      fetchCategoriesFailure(error.message || "Failed to fetch categories")
    );
  }
}

function* createCategorySaga(
  action: PayloadAction<{ name: string; color: string; plannerId: string }>
): Generator<any, void, any> {
  try {
    const { name, color, plannerId } = action.payload;

    // Pobierz Supabase client ze store
    const supabaseClient: SupabaseClient | null = yield select(
      selectSupabaseClient
    );

    if (!supabaseClient) {
      throw new Error("Supabase client not available");
    }

    // Utwórz kategorię
    const response = yield call(() =>
      supabaseClient
        .from("categories")
        .insert({ name, color, planner_id: plannerId })
        .select()
        .single()
    );

    if (response.error) {
      throw response.error;
    }

    yield put(createCategorySuccess(response.data));
  } catch (error: any) {
    console.error("Error creating category:", error);
    yield put(
      createCategoryFailure(error.message || "Failed to create category")
    );
  }
}

function* deleteCategorySaga(
  action: PayloadAction<{ categoryId: string }>
): Generator<any, void, any> {
  try {
    const { categoryId } = action.payload;

    // Pobierz Supabase client ze store
    const supabaseClient: SupabaseClient | null = yield select(
      selectSupabaseClient
    );

    if (!supabaseClient) {
      throw new Error("Supabase client not available");
    }

    // Usuń kategorię
    const response = yield call(() =>
      supabaseClient.from("categories").delete().eq("id", categoryId)
    );

    if (response.error) {
      throw response.error;
    }

    yield put(deleteCategorySuccess({ categoryId }));
  } catch (error: any) {
    console.error("Error deleting category:", error);
    yield put(
      deleteCategoryFailure(error.message || "Failed to delete category")
    );
  }
}

function* updateCategorySaga(
  action: PayloadAction<{
    categoryId: string;
    name: string;
    color: string;
  }>
): Generator<any, void, any> {
  try {
    const { categoryId, name, color } = action.payload;

    const supabaseClient: SupabaseClient | null = yield select(
      selectSupabaseClient
    );

    if (!supabaseClient) {
      throw new Error("Supabase client not available");
    }

    const response = yield call(() =>
      supabaseClient
        .from("categories")
        .update({ name, color })
        .eq("id", categoryId)
        .select()
        .single()
    );

    if (response.error) {
      throw response.error;
    }

    yield put(updateCategorySuccess(response.data));
  } catch (error: any) {
    yield put(
      updateCategoryFailure({
        error: error.message || "Failed to update category",
      })
    );
  }
}

export function* categoriesSaga(): Generator<any, void, any> {
  yield takeEvery(fetchCategoriesRequest.type, fetchCategoriesSaga);
  yield takeEvery(createCategoryRequest.type, createCategorySaga);
  yield takeEvery(deleteCategoryRequest.type, deleteCategorySaga);
  yield takeEvery(updateCategoryRequest.type, updateCategorySaga);
}
