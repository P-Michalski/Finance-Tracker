import type { RootState } from '../index'

export const selectCategories = (state: RootState) => state.categories
export const selectCategoriesData = (state: RootState) => state.categories.categories
export const selectCategoriesLoading = (state: RootState) => state.categories.loading
export const selectCategoriesCreating = (state: RootState) => state.categories.creating
export const selectCategoriesDeleting = (state: RootState) => state.categories.deleting
export const selectCategoriesError = (state: RootState) => state.categories.error
