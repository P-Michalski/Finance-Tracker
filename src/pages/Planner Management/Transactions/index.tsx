// src/pages/Transactions.tsx
import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createTransactionRequest, deleteTransactionRequest } from '@/store/slices/transactionsSlice'
import { selectTransactionsData, selectTransactionsLoading, selectTransactionsError } from '@/store/selectors/transactionsSelectors'
import { selectCategoriesData } from '@/store/selectors/categoriesSelectors'
import { selectCurrentPlannerData } from '@/store/selectors/currentPlannerSelectors'
import { DataTable } from './TransactionsList/data-table'
import { createColumns } from './TransactionsList/columns'

export const Transactions = () => {
    const [transactionAmount, setTransactionAmount] = useState('')
    const [transactionDescription, setTransactionDescription] = useState('')
    const [transactionType, setTransactionType] = useState<'income' | 'expense'>('expense')
    const [selectedCategoryId, setSelectedCategoryId] = useState('')

    const dispatch = useDispatch()
    const transactions = useSelector(selectTransactionsData)
    const allCategories = useSelector(selectCategoriesData)

    const loading = useSelector(selectTransactionsLoading)
    const error = useSelector(selectTransactionsError)
    const categories = useSelector(selectCategoriesData)
    const currentPlanner = useSelector(selectCurrentPlannerData)

    const transactionsWithCategories = useMemo(() => {
        return transactions.map(transaction => ({
            ...transaction,
            category: categories.find(cat => cat.id === transaction.category_id)
        }))
    }, [transactions, categories])

    const availableCategories = useMemo(() => {
        const usedCategoryIds = new Set(
            transactions
                .map(t => t.category_id)
                .filter(Boolean) // Usuń null/undefined
        )

        return allCategories.filter(category =>
            usedCategoryIds.has(category.id)
        )
    }, [transactions, allCategories])

    const columns = useMemo(() =>
        createColumns(availableCategories),
        [availableCategories]
    )

    const handleCreateTransaction = (e: React.FormEvent) => {
        e.preventDefault()
        if (!transactionAmount || !transactionDescription.trim() || !selectedCategoryId || !currentPlanner) return

        dispatch(createTransactionRequest({
            amount: parseFloat(transactionAmount),
            description: transactionDescription.trim(),
            type: transactionType,
            categoryId: selectedCategoryId,
            plannerId: currentPlanner.id
        }))

        setTransactionAmount('')
        setTransactionDescription('')
        setSelectedCategoryId('')
    }

    if (!currentPlanner) {
        return (
            <div className="p-6">
                <p>Loading...</p>
            </div>
        )
    }

    return (
        <>
            <div className="p-6 space-y-6">
                <div>
                    <h1 className="text-2xl font-bold">Transactions</h1>
                    <p className="text-muted-foreground">Manage transactions for {currentPlanner.name}</p>
                </div>

                {/* Transactions List */}
                <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">Your Transactions</h3>

                    {loading && <p className="text-center py-4">⏳ Loading transactions...</p>}
                    {error && <p className="text-red-600 py-2">❌ {error}</p>}

                    {!loading && transactions.length > 0 && (
                        <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                            {transactions.map((transaction) => (
                                <div
                                    key={transaction.id}
                                    className={`flex items-center gap-3 p-3 border border-gray-200 rounded-lg ${transaction.type === 'income' ? 'bg-green-50' : 'bg-red-50'
                                        }`}
                                >
                                    <span className="text-2xl">{transaction.type === 'income' ? '📈' : '📉'}</span>
                                    <div className="flex-1">
                                        <div className="font-medium">{transaction.description}</div>
                                        <div className="text-xs text-gray-500">
                                            {new Date(transaction.created_at).toLocaleString()}
                                        </div>
                                    </div>
                                    <div className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                        {transaction.type === 'income' ? '+' : '-'}{transaction.amount} zł
                                    </div>
                                    <button
                                        onClick={() => dispatch(deleteTransactionRequest({ transactionId: transaction.id }))}
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {!loading && transactions.length === 0 && (
                        <p className="text-gray-500 text-center py-8">No transactions yet. Add your first one!</p>
                    )}

                    {/* Add Transaction Form */}
                    {categories.length > 0 ? (
                        <form onSubmit={handleCreateTransaction} className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    type="number"
                                    step="0.01"
                                    placeholder="Amount (zł)"
                                    value={transactionAmount}
                                    onChange={(e) => setTransactionAmount(e.target.value)}
                                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <select
                                    value={transactionType}
                                    onChange={(e) => setTransactionType(e.target.value as 'income' | 'expense')}
                                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="expense">Expense</option>
                                    <option value="income">Income</option>
                                </select>
                            </div>
                            <input
                                type="text"
                                placeholder="Transaction description"
                                value={transactionDescription}
                                onChange={(e) => setTransactionDescription(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <select
                                value={selectedCategoryId}
                                onChange={(e) => setSelectedCategoryId(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">-- Select category --</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            <button
                                type="submit"
                                disabled={!transactionAmount || !transactionDescription.trim() || !selectedCategoryId}
                                className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded-lg transition-colors"
                            >
                                Add Transaction
                            </button>
                        </form>
                    ) : (
                        <p className="text-gray-500 text-center py-4">Add a category first to create transactions.</p>
                    )}
                </div>
            </div>
            <div className="container mx-auto py-10">
                <DataTable columns={columns} data={transactionsWithCategories} />
            </div>
        </>
    )
}