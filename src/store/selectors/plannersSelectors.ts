import type { RootState } from '../index'

export const selectPlanners = (state: RootState) => state.planners
export const selectPlannersData = (state: RootState) => state.planners.planners
export const selectPlannersLoading = (state: RootState) => state.planners.loading
export const selectPlannersCreating = (state: RootState) => state.planners.creating
export const selectPlannersError = (state: RootState) => state.planners.error
export const selectPlannersInitialized = (state: RootState) => state.planners.initialized
