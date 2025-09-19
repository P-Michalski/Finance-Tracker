import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Category {
  id: string;
  name: string;
  color: string;
  planner_id: string;
}

interface CategoriesState {
  categories: Category[];
  loading: boolean;
  creating: boolean;
  deleting: string | null; // ID of category being deleted
  error: string | null;
}

const initialState: CategoriesState = {
  categories: [],
  loading: false,
  creating: false,
  deleting: null,
  error: null,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    // Fetch categories actions
    fetchCategoriesRequest: (
      state,
      _action: PayloadAction<{ plannerId: string }>
    ) => {
      state.loading = true;
      state.error = null;
    },
    fetchCategoriesSuccess: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchCategoriesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create category actions
    createCategoryRequest: (
      state,
      _action: PayloadAction<{ name: string; color: string; plannerId: string }>
    ) => {
      state.creating = true;
      state.error = null;
    },
    createCategorySuccess: (state, action: PayloadAction<Category>) => {
      state.categories.push(action.payload);
      state.creating = false;
      state.error = null;
    },
    createCategoryFailure: (state, action: PayloadAction<string>) => {
      state.creating = false;
      state.error = action.payload;
    },

    // Delete category actions
    deleteCategoryRequest: (
      state,
      action: PayloadAction<{ categoryId: string }>
    ) => {
      state.deleting = action.payload.categoryId;
      state.error = null;
    },
    deleteCategorySuccess: (
      state,
      action: PayloadAction<{ categoryId: string }>
    ) => {
      state.categories = state.categories.filter(
        (cat) => cat.id !== action.payload.categoryId
      );
      state.deleting = null;
      state.error = null;
    },
    deleteCategoryFailure: (state, action: PayloadAction<string>) => {
      state.deleting = null;
      state.error = action.payload;
    },

    // Clear categories
    clearCategories: (state) => {
      state.categories = [];
      state.error = null;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
    updateCategoryRequest: (
      state,
      action: PayloadAction<{
        categoryId: string;
        name: string;
        color: string;
      }>
    ) => {
      state.loading = true;
      state.error = null;
    },

    updateCategorySuccess: (state, action: PayloadAction<Category>) => {
      state.loading = false;
      const index = state.categories.findIndex(
        (cat) => cat.id === action.payload.id
      );
      if (index !== -1) {
        state.categories[index] = action.payload;
      }
    },

    updateCategoryFailure: (
      state,
      action: PayloadAction<{ error: string }>
    ) => {
      state.loading = false;
      state.error = action.payload.error;
    },
  },
});

export const {
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
  createCategoryRequest,
  createCategorySuccess,
  createCategoryFailure,
  deleteCategoryRequest,
  deleteCategorySuccess,
  deleteCategoryFailure,
  clearCategories,
  clearError,
  updateCategoryRequest,
  updateCategoryFailure,
  updateCategorySuccess,
} = categoriesSlice.actions;

export default categoriesSlice.reducer;
