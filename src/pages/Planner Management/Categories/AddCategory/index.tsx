// src/pages/Planner Management/Categories/AddCategory/index.tsx
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createCategoryRequest } from "@/store/slices/categoriesSlice"
import { selectCurrentPlannerData } from "@/store/selectors/currentPlannerSelectors"

export const AddCategory = () => {
    const [categoryName, setCategoryName] = useState('')
    const [categoryColor, setCategoryColor] = useState('#3B82F6')

    const dispatch = useDispatch()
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

        document.getElementById('close-category-dialog')?.click()

        toast("Category has been created", {
            description: `Category "${categoryName}" was added successfully`,
            action: {
                label: "Ok",
                onClick: () => console.log("Ok"),
            },
        })
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">Add Category...</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleCreateCategory}>
                    <DialogHeader>
                        <DialogTitle>Add Category</DialogTitle>
                        <DialogDescription className="mb-4">
                            Create a new category for organizing your transactions.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="category-name">Category Name</Label>
                            <Input
                                id="category-name"
                                name="category-name"
                                value={categoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                type="text"
                                placeholder="e.g., Food & Dining"
                                required
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="category-color">Color</Label>
                            <div className="flex items-center gap-3">
                                <Input
                                    id="category-color"
                                    name="category-color"
                                    value={categoryColor}
                                    onChange={(e) => setCategoryColor(e.target.value)}
                                    type="color"
                                    className="w-16 h-10"
                                />
                                <Input
                                    value={categoryColor}
                                    onChange={(e) => setCategoryColor(e.target.value)}
                                    type="text"
                                    placeholder="#3B82F6"
                                    className="flex-1"
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter className="mt-6">
                        <DialogClose asChild>
                            <Button variant="outline" id="close-category-dialog">
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button
                            type="submit"
                            disabled={!categoryName.trim()}
                        >
                            Add Category
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}