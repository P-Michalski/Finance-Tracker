import { call, put, takeEvery, select } from 'redux-saga/effects'
import {
  fetchTransactionsRequest,
  fetchTransactionsSuccess,
  fetchTransactionsFailure,
  createTransactionRequest,
  createTransactionSuccess,
  createTransactionFailure,
  deleteTransactionRequest,
  deleteTransactionSuccess,
  deleteTransactionFailure,
} from '../slices/transactionsSlice'
import { selectSupabaseClient } from '../selectors/authSelectors'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { SupabaseClient } from '@supabase/supabase-js'

function* fetchTransactionsSaga(action: PayloadAction<{ plannerId: string }>): Generator<any, void, any> {
  try {
    const { plannerId } = action.payload
    
    // Pobierz Supabase client ze store
    const supabaseClient: SupabaseClient | null = yield select(selectSupabaseClient)
    
    if (!supabaseClient) {
      throw new Error('Supabase client not available')
    }
    
    // Pobierz transakcje dla plannera
    const response = yield call(() =>
      supabaseClient
        .from('transactions')
        .select('*')
        .eq('planner_id', plannerId)
        .order('created_at', { ascending: false })
    )
    
    if (response.error) {
      throw response.error
    }
    
    yield put(fetchTransactionsSuccess(response.data || []))
    
  } catch (error: any) {
    console.error('Error fetching transactions:', error)
    yield put(fetchTransactionsFailure(error.message || 'Failed to fetch transactions'))
  }
}

function* createTransactionSaga(action: PayloadAction<{
  amount: number;
  description: string;
  categoryId: string;
  plannerId: string;
  type: 'income' | 'expense';
}>): Generator<any, void, any> {
  try {
    const { amount, description, categoryId, plannerId, type } = action.payload
    
    // Pobierz Supabase client ze store
    const supabaseClient: SupabaseClient | null = yield select(selectSupabaseClient)
    
    if (!supabaseClient) {
      throw new Error('Supabase client not available')
    }
    
    // Utwórz transakcję
    const response = yield call(() =>
      supabaseClient
        .from('transactions')
        .insert({ 
          amount, 
          description, 
          category_id: categoryId, 
          planner_id: plannerId, 
          type 
        })
        .select()
        .single()
    )
    
    if (response.error) {
      throw response.error
    }
    
    yield put(createTransactionSuccess(response.data))
    
  } catch (error: any) {
    console.error('Error creating transaction:', error)
    yield put(createTransactionFailure(error.message || 'Failed to create transaction'))
  }
}

function* deleteTransactionSaga(action: PayloadAction<{ transactionId: string }>): Generator<any, void, any> {
  try {
    const { transactionId } = action.payload
    
    // Pobierz Supabase client ze store
    const supabaseClient: SupabaseClient | null = yield select(selectSupabaseClient)
    
    if (!supabaseClient) {
      throw new Error('Supabase client not available')
    }
    
    // Usuń transakcję
    const response = yield call(() =>
      supabaseClient
        .from('transactions')
        .delete()
        .eq('id', transactionId)
    )
    
    if (response.error) {
      throw response.error
    }
    
    yield put(deleteTransactionSuccess({ transactionId }))
    
  } catch (error: any) {
    console.error('Error deleting transaction:', error)
    yield put(deleteTransactionFailure(error.message || 'Failed to delete transaction'))
  }
}

export function* transactionsSaga(): Generator<any, void, any> {
  yield takeEvery(fetchTransactionsRequest.type, fetchTransactionsSaga)
  yield takeEvery(createTransactionRequest.type, createTransactionSaga)
  yield takeEvery(deleteTransactionRequest.type, deleteTransactionSaga)
}
