import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CurrentPlanner {
  id: string;
  name: string;
  owner_id: string;
  created_at: string;
  budget: number;
}

interface CurrentPlannerState {
  currentPlanner: CurrentPlanner | null;
  loading: boolean;
  error: string | null;
}

const initialState: CurrentPlannerState = {
  currentPlanner: null,
  loading: false,
  error: null,
};

const currentPlannerSlice = createSlice({
  name: "currentPlanner",
  initialState,
  reducers: {
    // Switch planner actions
    switchPlannerRequest: (
      state,
      _action: PayloadAction<{ plannerId: string }>
    ) => {
      state.loading = true;
      state.error = null;
    },
    switchPlannerSuccess: (state, action: PayloadAction<CurrentPlanner>) => {
      state.currentPlanner = action.payload;
      state.loading = false;
      state.error = null;
    },
    switchPlannerFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Clear current planner
    clearCurrentPlanner: (state) => {
      state.currentPlanner = null;
      state.error = null;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    updateBudgetRequest: (
      state,
      action: PayloadAction<{
        plannerId: string;
        budget: number;
      }>
    ) => {
      state.loading = true;
      state.error = null;
    },

    updateBudgetSuccess: (state, action: PayloadAction<{ budget: number }>) => {
      state.loading = false;
      if (state.currentPlanner) {
        state.currentPlanner.budget = action.payload.budget;
      }
    },

    updateBudgetFailure: (state, action: PayloadAction<{ error: string }>) => {
      state.loading = false;
      state.error = action.payload.error;
    },
  },
});

export const {
  switchPlannerRequest,
  switchPlannerSuccess,
  switchPlannerFailure,
  clearCurrentPlanner,
  clearError,
  updateBudgetFailure,
  updateBudgetRequest,
  updateBudgetSuccess,
} = currentPlannerSlice.actions;

export default currentPlannerSlice.reducer;
