import type { RootState } from '../index'

export const selectTransactions = (state: RootState) => state.transactions
export const selectTransactionsData = (state: RootState) => state.transactions.transactions
export const selectTransactionsLoading = (state: RootState) => state.transactions.loading
export const selectTransactionsCreating = (state: RootState) => state.transactions.creating
export const selectTransactionsDeleting = (state: RootState) => state.transactions.deleting
export const selectTransactionsError = (state: RootState) => state.transactions.error
