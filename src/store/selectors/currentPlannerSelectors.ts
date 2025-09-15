import type { RootState } from "../index";

export const selectCurrentPlanner = (state: RootState) => state.currentPlanner;
export const selectCurrentPlannerData = (state: RootState) =>
  state.currentPlanner.currentPlanner;
export const selectCurrentPlannerLoading = (state: RootState) =>
  state.currentPlanner.loading;
export const selectCurrentPlannerError = (state: RootState) =>
  state.currentPlanner.error;

export const selectCurrentPlannerBudget = (state: RootState) =>
  state.currentPlanner.currentPlanner?.budget || null;
