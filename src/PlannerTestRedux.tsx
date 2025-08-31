import { useEffect, useState } from 'react'
import { useUser, useSession } from '@clerk/clerk-react'
import { useDispatch, useSelector } from 'react-redux'
import { setUser, setSession, initializeSupabaseClient } from './store/slices/authSlice'
import { clearError } from './store/slices/plannersSlice'
import { createCategoryRequest, fetchCategoriesRequest, deleteCategoryRequest } from './store/slices/categoriesSlice'
import { createTransactionRequest, fetchTransactionsRequest, deleteTransactionRequest } from './store/slices/transactionsSlice'
import { 
  selectUser, 
  selectSession
} from './store/selectors/authSelectors'
import {
  selectPlannersData,
  selectPlannersLoading,
  selectPlannersError
} from './store/selectors/plannersSelectors'
import {
  selectCurrentPlannerData
} from './store/selectors/currentPlannerSelectors'
import {
  selectCategoriesData,
  selectCategoriesLoading,
  selectCategoriesError
} from './store/selectors/categoriesSelectors'
import {
  selectTransactionsData,
  selectTransactionsLoading,
  selectTransactionsError
} from './store/selectors/transactionsSelectors'
import { CreateFirstPlannerCard } from './app/components/CreateFirstPlannerCard'

export function PlannerTest() {
  // Local state for forms (usunięto selectedPlannerId)
  // const [name, setName] = useState('')
  const [categoryName, setCategoryName] = useState('')
  const [categoryColor, setCategoryColor] = useState('#3B82F6')
  const [transactionAmount, setTransactionAmount] = useState('')
  const [transactionDescription, setTransactionDescription] = useState('')
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>('expense')
  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  
  // Clerk hooks
  const { user } = useUser()
  const { session } = useSession()
  
  // Redux hooks
  const dispatch = useDispatch()
  const reduxUser = useSelector(selectUser)
  const reduxSession = useSelector(selectSession)
  const planners = useSelector(selectPlannersData)
  const loading = useSelector(selectPlannersLoading)
  const error = useSelector(selectPlannersError)
  
  // Current planner (wybrany w sidebar)
  const currentPlanner = useSelector(selectCurrentPlannerData)
  
  // Categories & Transactions data
  const categories = useSelector(selectCategoriesData)
  const categoriesLoading = useSelector(selectCategoriesLoading)
  const categoriesError = useSelector(selectCategoriesError)
  const transactions = useSelector(selectTransactionsData)
  const transactionsLoading = useSelector(selectTransactionsLoading)
  const transactionsError = useSelector(selectTransactionsError)

  // Synchronizuj Clerk state z Redux
  useEffect(() => {
    if (user && user !== reduxUser) {
      dispatch(setUser(user))
    }
  }, [user, reduxUser, dispatch])

  useEffect(() => {
    if (session && session !== reduxSession) {
      dispatch(setSession(session))
      // Inicjalizuj Supabase client gdy mamy sesję
      dispatch(initializeSupabaseClient({ session }))
    }
  }, [session, reduxSession, dispatch])

  // Load categories and transactions when current planner changes
  useEffect(() => {
    if (currentPlanner?.id) {
      dispatch(fetchCategoriesRequest({ plannerId: currentPlanner.id }))
      dispatch(fetchTransactionsRequest({ plannerId: currentPlanner.id }))
    }
  }, [currentPlanner?.id, dispatch])

  // Obsługa formularza planners
  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault()
  //   if (!name.trim()) return

  //   dispatch(createPlannerRequest({ name: name.trim() }))
  //   setName('')
  // }

  // Obsługa formularza categories
  const handleCreateCategory = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!categoryName.trim() || !currentPlanner?.id) return

    dispatch(createCategoryRequest({ 
      name: categoryName.trim(), 
      color: categoryColor,
      plannerId: currentPlanner.id 
    }))
    setCategoryName('')
  }

  // Obsługa formularza transactions
  const handleCreateTransaction = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!transactionAmount || !transactionDescription.trim() || !selectedCategoryId || !currentPlanner?.id) return

    dispatch(createTransactionRequest({
      amount: parseFloat(transactionAmount),
      description: transactionDescription.trim(),
      categoryId: selectedCategoryId,
      plannerId: currentPlanner.id,
      type: transactionType
    }))
    setTransactionAmount('')
    setTransactionDescription('')
    setSelectedCategoryId('')
  }

  // Wyczyść błąd po kliknięciu
  const handleClearError = () => {
    dispatch(clearError())
  }

  if (!user) {
    return <div>Ładowanie użytkownika...</div>
  }

  if (!session) {
    return <div>Ładowanie sesji...</div>
  }

  if (!loading && planners.length === 0) {
    return (
      <CreateFirstPlannerCard />
    )
  }

  return (
    <div className="w-full h-full p-6 space-y-6">
      {/* Błędy */}
      {error && (
        <div style={{ 
          background: '#fee', 
          color: '#c00', 
          padding: '10px', 
          marginBottom: '20px', 
          borderRadius: '5px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>❌ {error}</span>
          <button onClick={handleClearError} style={{ marginLeft: '10px' }}>
            ✕
          </button>
        </div>
      )}

      {/* Sekcja Categories - pokazuje tylko gdy wybrany planner */}
      {currentPlanner && (
        <div style={{ background: '#f9f9f9', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3>Kategorie</h3>
          
          {/* Lista kategorii */}
          {categoriesLoading && <p>Ładuję kategorie...</p>}
          {categoriesError && <p style={{ color: 'red' }}>❌ {categoriesError}</p>}
          
          {!categoriesLoading && categories.length > 0 && (
            <div style={{ marginBottom: '15px' }}>
              {categories.map((category) => (
                <div key={category.id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  padding: '8px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px', 
                  margin: '5px 0' 
                }}>
                  <div 
                    style={{ 
                      width: '20px', 
                      height: '20px', 
                      backgroundColor: category.color, 
                      borderRadius: '50%' 
                    }}
                  ></div>
                  <span style={{ flex: 1 }}>{category.name}</span>
                  <button 
                    onClick={() => dispatch(deleteCategoryRequest({ categoryId: category.id }))}
                    style={{ background: '#ff4444', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px' }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {!categoriesLoading && categories.length === 0 && (
            <p>Brak kategorii. Dodaj pierwszą!</p>
          )}

          {/* Formularz dodawania kategorii */}
          <form onSubmit={handleCreateCategory} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Nazwa kategorii"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              style={{ flex: 1, padding: '8px' }}
            />
            <input
              type="color"
              value={categoryColor}
              onChange={(e) => setCategoryColor(e.target.value)}
              style={{ width: '50px', height: '36px', border: 'none' }}
            />
            <button 
              type="submit" 
              style={{ padding: '8px 16px' }}
              disabled={!categoryName.trim()}
            >
              Dodaj kategorię
            </button>
          </form>
        </div>
      )}

      {/* Sekcja Transactions - pokazuje tylko gdy wybrany planner */}
      {currentPlanner && (
        <div style={{ background: '#f0f8ff', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3>Transakcje</h3>
          
          {/* Lista transakcji */}
          {transactionsLoading && <p>⏳ Ładuję transakcje...</p>}
          {transactionsError && <p style={{ color: 'red' }}>❌ {transactionsError}</p>}
          
          {!transactionsLoading && transactions.length > 0 && (
            <div style={{ marginBottom: '15px' }}>
              {transactions.map((transaction) => (
                <div key={transaction.id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  padding: '10px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px', 
                  margin: '5px 0',
                  backgroundColor: transaction.type === 'income' ? '#e8f5e8' : '#ffe8e8'
                }}>
                  <span style={{ fontSize: '20px' }}>{transaction.type === 'income' ? '📈' : '📉'}</span>
                  <div style={{ flex: 1 }}>
                    <div><strong>{transaction.description}</strong></div>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {new Date(transaction.created_at).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ fontWeight: 'bold', color: transaction.type === 'income' ? 'green' : 'red' }}>
                    {transaction.type === 'income' ? '+' : '-'}{transaction.amount} zł
                  </div>
                  <button 
                    onClick={() => dispatch(deleteTransactionRequest({ transactionId: transaction.id }))}
                    style={{ background: '#ff4444', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px' }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {!transactionsLoading && transactions.length === 0 && (
            <p>Brak transakcji. Dodaj pierwszą!</p>
          )}

          {/* Formularz dodawania transakcji */}
          {categories.length > 0 ? (
            <form onSubmit={handleCreateTransaction} style={{ display: 'grid', gap: '10px', gridTemplateColumns: '1fr 1fr' }}>
              <input
                type="number"
                step="0.01"
                placeholder="Kwota (zł)"
                value={transactionAmount}
                onChange={(e) => setTransactionAmount(e.target.value)}
                style={{ padding: '8px' }}
              />
              <select
                value={transactionType}
                onChange={(e) => setTransactionType(e.target.value as 'income' | 'expense')}
                style={{ padding: '8px' }}
              >
                <option value="expense">Wydatek</option>
                <option value="income">Przychód</option>
              </select>
              <input
                type="text"
                placeholder="Opis transakcji"
                value={transactionDescription}
                onChange={(e) => setTransactionDescription(e.target.value)}
                style={{ padding: '8px', gridColumn: '1 / -1' }}
              />
              <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                style={{ padding: '8px', gridColumn: '1 / -1' }}
              >
                <option value="">-- Wybierz kategorię --</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <button 
                type="submit" 
                style={{ padding: '8px 16px', gridColumn: '1 / -1' }}
                disabled={!transactionAmount || !transactionDescription.trim() || !selectedCategoryId}
              >
                Dodaj transakcję
              </button>
            </form>
          ) : (
            <p style={{ color: '#666' }}>Dodaj najpierw kategorię, aby móc tworzyć transakcje.</p>
          )}
        </div>
      )}
    </div>
  )
}
