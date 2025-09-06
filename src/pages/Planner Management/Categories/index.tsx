// src/pages/Categories.tsx
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createCategoryRequest, deleteCategoryRequest } from '@/store/slices/categoriesSlice'
import { selectCategoriesData, selectCategoriesLoading, selectCategoriesError } from '@/store/selectors/categoriesSelectors'
import { selectCurrentPlannerData } from '@/store/selectors/currentPlannerSelectors'

export const Categories = () => {
    const [categoryName, setCategoryName] = useState('')
    const [categoryColor, setCategoryColor] = useState('#3B82F6')

    const dispatch = useDispatch()
    const categories = useSelector(selectCategoriesData)
    const loading = useSelector(selectCategoriesLoading)
    const error = useSelector(selectCategoriesError)
    const currentPlanner = useSelector(selectCurrentPlannerData)

    const handleCreateCategory = (e: React.FormEvent) => {
        e.preventDefault()
        if (!categoryName.trim() || !currentPlanner) return

        dispatch(createCategoryRequest({
            name: categoryName.trim(),
            color: categoryColor,
            plannerId: currentPlanner.id
        }))

        setCategoryName('')
        setCategoryColor('#3B82F6')
    }

    if (!currentPlanner) {
        return (
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-4">Loading</h1>
            </div>
        )
    }

    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Categories</h1>
                <p className="text-muted-foreground">Manage categories for {currentPlanner.name} planner</p>
            </div>

            {/* Categories List */}
            <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Your Categories</h3>

                {loading && <p className="text-center py-4">Loading categories...</p>}
                {error && <p className="text-red-600 py-2">❌ {error}</p>}

                {!loading && categories.length > 0 && (
                    <div className="space-y-3 mb-6">
                        {categories.map((category) => (
                            <div key={category.id} className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg">
                                <div
                                    className="w-5 h-5 rounded-full"
                                    style={{ backgroundColor: category.color }}
                                />
                                <span className="flex-1 font-medium">{category.name}</span>
                                <button
                                    onClick={() => dispatch(deleteCategoryRequest({ categoryId: category.id }))}
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && categories.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No categories yet. Add your first one!</p>
                )}

                {/* Add Category Form */}
                <form onSubmit={handleCreateCategory} className="flex gap-3">
                    <input
                        type="text"
                        placeholder="Category name"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="color"
                        value={categoryColor}
                        onChange={(e) => setCategoryColor(e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                    />
                    <button
                        type="submit"
                        disabled={!categoryName.trim()}
                        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded-lg transition-colors"
                    >
                        Add
                    </button>
                </form>
            </div>
        </div>
    )
}