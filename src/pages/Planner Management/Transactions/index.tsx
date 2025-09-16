// src/pages/Transactions.tsx
import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { selectTransactionsData } from '@/store/selectors/transactionsSelectors'
import { selectCategoriesData } from '@/store/selectors/categoriesSelectors'
import { selectCurrentPlannerData } from '@/store/selectors/currentPlannerSelectors'
import { DataTable } from './TransactionsList/data-table'
import { createColumns } from './TransactionsList/columns'

export const Transactions = () => {
    const transactions = useSelector(selectTransactionsData)
    const allCategories = useSelector(selectCategoriesData)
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

    return currentPlanner ? (
        <>
            <div className="p-6">
                <div>
                    <h1 className="text-2xl font-bold">Transactions</h1>
                    <p className="text-muted-foreground">Manage transactions for {currentPlanner.name}</p>
                </div>

                {/* Transactions List */}

                {/* Add Transaction Form */}
                {categories.length > 0 ? (
                    <div className="container mx-auto">
                        <DataTable columns={columns} data={transactionsWithCategories} />
                    </div>
                ) : (
                    <p className="text-gray-500 text-center py-4">Add a category first to create transactions.</p>
                )}

            </div >
            {/* To be removed later */}
            <p> List of things to be implemented:</p>
            <ul>
                <li>Repair UI (remember to include currency set in planner in amount)</li>
                <li>Implement type of monthly/weekly recurring transactions</li>
                <li>Add optional date selection to creating transactions </li>
                <li>Implement editing transactions.</li>
                <li>Add shadcn.ui sonner notifications.</li>
                <li>Implement proper data validation</li>
                <li>...</li>
            </ul>
        </>
    ) : (
        <p className="text-gray-500 text-center py-4">Select a planner to manage transactions.</p>
    )
}