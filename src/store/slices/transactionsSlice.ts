import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface Transaction {
  id: string
  amount: number
  description: string
  category_id: string
  planner_id: string
  type: 'income' | 'expense'
  created_at: string
}

interface TransactionsState {
  transactions: Transaction[]
  loading: boolean
  creating: boolean
  deleting: string | null // ID of transaction being deleted
  error: string | null
}

const initialState: TransactionsState = {
  transactions: [],
  loading: false,
  creating: false,
  deleting: null,
  error: null
}

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    // Fetch transactions actions
    fetchTransactionsRequest: (state, _action: PayloadAction<{ plannerId: string }>) => {
      state.loading = true
      state.error = null
    },
    fetchTransactionsSuccess: (state, action: PayloadAction<Transaction[]>) => {
      state.transactions = action.payload
      state.loading = false
      state.error = null
    },
    fetchTransactionsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.error = action.payload
    },
    
    // Create transaction actions
    createTransactionRequest: (state, _action: PayloadAction<{
      amount: number;
      description: string;
      categoryId: string;
      plannerId: string;
      type: 'income' | 'expense';
    }>) => {
      state.creating = true
      state.error = null
    },
    createTransactionSuccess: (state, action: PayloadAction<Transaction>) => {
      state.transactions.unshift(action.payload) // Add to beginning (newest first)
      state.creating = false
      state.error = null
    },
    createTransactionFailure: (state, action: PayloadAction<string>) => {
      state.creating = false
      state.error = action.payload
    },
    
    // Delete transaction actions
    deleteTransactionRequest: (state, action: PayloadAction<{ transactionId: string }>) => {
      state.deleting = action.payload.transactionId
      state.error = null
    },
    deleteTransactionSuccess: (state, action: PayloadAction<{ transactionId: string }>) => {
      state.transactions = state.transactions.filter(tx => tx.id !== action.payload.transactionId)
      state.deleting = null
      state.error = null
    },
    deleteTransactionFailure: (state, action: PayloadAction<string>) => {
      state.deleting = null
      state.error = action.payload
    },
    
    // Clear transactions
    clearTransactions: (state) => {
      state.transactions = []
      state.error = null
    },
    
    // Clear error
    clearError: (state) => {
      state.error = null
    }
  }
})

export const {
  fetchTransactionsRequest,
  fetchTransactionsSuccess,
  fetchTransactionsFailure,
  createTransactionRequest,
  createTransactionSuccess,
  createTransactionFailure,
  deleteTransactionRequest,
  deleteTransactionSuccess,
  deleteTransactionFailure,
  clearTransactions,
  clearError
} = transactionsSlice.actions

export default transactionsSlice.reducer
