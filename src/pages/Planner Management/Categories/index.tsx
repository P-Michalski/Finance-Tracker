// src/pages/Planner Management/Categories/index.tsx
import { useSelector } from 'react-redux'
import { selectCategoriesData } from '@/store/selectors/categoriesSelectors'
import { selectTransactionsData } from '@/store/selectors/transactionsSelectors'
import { selectCurrentPlannerData } from '@/store/selectors/currentPlannerSelectors'
import { useMemo } from 'react'
import { DataTable } from './CategoriesTable/data-table'
import { createColumns } from './CategoriesTable/columns'

export const Categories = () => {
    const categories = useSelector(selectCategoriesData)
    const transactions = useSelector(selectTransactionsData)
    const currentPlanner = useSelector(selectCurrentPlannerData)

    // ✅ Dodaj liczbę transakcji do każdej kategorii
    const categoriesWithTransactionCount = useMemo(() => {
        return categories.map(category => {
            const transactionCount = transactions.filter(
                transaction => transaction.category_id === category.id
            ).length

            return {
                ...category,
                transactionCount
            }
        })
    }, [categories, transactions])

    const columns = useMemo(() => createColumns(), [])

    return currentPlanner ? (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Categories</h1>
                    <p className="text-muted-foreground">
                        Manage categories for {currentPlanner.name}
                    </p>
                </div>
            </div>

            {/* Categories Table */}
            <div className="container mx-auto">
                <DataTable columns={columns} data={categoriesWithTransactionCount} />
            </div>
        </div>
    ) : (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Loading</h1>
        </div>
    )
}