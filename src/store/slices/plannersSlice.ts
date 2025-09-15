import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Planner {
  id: string;
  name: string;
  owner_id: string;
  created_at: string;
}

interface PlannersState {
  planners: Planner[];
  loading: boolean;
  creating: boolean;
  error: string | null;
  initialized: boolean;
}

const initialState: PlannersState = {
  planners: [],
  loading: false,
  creating: false,
  error: null,
  initialized: false,
};

const plannersSlice = createSlice({
  name: "planners",
  initialState,
  reducers: {
    // Fetch planners actions
    fetchPlannersRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchPlannersSuccess: (state, action: PayloadAction<Planner[]>) => {
      state.planners = action.payload;
      state.loading = false;
      state.initialized = true;
      state.error = null;
    },
    fetchPlannersFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create planner actions
    createPlannerRequest: (
      state,
      _action: PayloadAction<{
        name: string;
        budget?: number | null;
      }>
    ) => {
      state.creating = true;
      state.error = null;
    },
    createPlannerSuccess: (state, action: PayloadAction<Planner>) => {
      state.planners.push(action.payload); // Add to end
      state.creating = false;
      state.error = null;
    },
    createPlannerFailure: (state, action: PayloadAction<string>) => {
      state.creating = false;
      state.error = action.payload;
    },

    // Utility actions
    clearError: (state) => {
      state.error = null;
    },
    resetPlanners: () => {
      return initialState;
    },
  },
});

export const {
  fetchPlannersRequest,
  fetchPlannersSuccess,
  fetchPlannersFailure,
  createPlannerRequest,
  createPlannerSuccess,
  createPlannerFailure,
  clearError,
  resetPlanners,
} = plannersSlice.actions;

export default plannersSlice.reducer;
