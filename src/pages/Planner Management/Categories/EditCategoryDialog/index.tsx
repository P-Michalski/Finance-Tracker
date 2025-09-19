// src/pages/Planner Management/Categories/EditCategoryDialog/index.tsx
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"
import { updateCategoryRequest } from "@/store/slices/categoriesSlice"
import { type Category } from "@/store/slices/categoriesSlice"

interface EditCategoryDialogProps {
    category: Category | null
    open: boolean
    onOpenChange: (open: boolean) => void
}

export const EditCategoryDialog = ({
    category,
    open,
    onOpenChange
}: EditCategoryDialogProps) => {
    const [categoryName, setCategoryName] = useState('')
    const [categoryColor, setCategoryColor] = useState('#3B82F6')
    const dispatch = useDispatch()

    // ✅ Populate form when category changes
    useEffect(() => {
        if (category) {
            setCategoryName(category.name)
            setCategoryColor(category.color)
        }
    }, [category])

    const handleUpdateCategory = (e: React.FormEvent) => {
        e.preventDefault()

        if (!categoryName.trim() || !category) return

        // ✅ Check if anything changed
        if (categoryName.trim() === category.name && categoryColor === category.color) {
            toast.info("No changes made", {
                description: "The category information remains the same",
            })
            onOpenChange(false)
            return
        }

        dispatch(updateCategoryRequest({
            categoryId: category.id,
            name: categoryName.trim(),
            color: categoryColor,
        }))

        onOpenChange(false)

        toast.success("Category updated", {
            description: `Category "${categoryName}" was updated successfully`,
            action: {
                label: "Ok",
                onClick: () => console.log("Ok"),
            },
        })
    }

    const handleCancel = () => {
        if (category) {
            // ✅ Reset to original values
            setCategoryName(category.name)
            setCategoryColor(category.color)
        }
        onOpenChange(false)
    }

    // ✅ Validation for color format
    const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        // Allow hex colors only
        if (value === '' || /^#[0-9A-Fa-f]{0,6}$/.test(value)) {
            setCategoryColor(value)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && categoryName.trim()) {
            handleUpdateCategory(e as any)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleUpdateCategory}>
                    <DialogHeader>
                        <DialogTitle>Edit Category</DialogTitle>
                        <DialogDescription className="mb-4">
                            Update the name and color for your category.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="edit-category-name">Category Name</Label>
                            <Input
                                id="edit-category-name"
                                name="edit-category-name"
                                value={categoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                onKeyDown={handleKeyDown}
                                type="text"
                                placeholder="e.g., Food & Dining"
                                required
                                autoFocus
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="edit-category-color">Color</Label>
                            <div className="flex items-center gap-3">
                                <Input
                                    id="edit-category-color"
                                    name="edit-category-color"
                                    value={categoryColor}
                                    onChange={(e) => setCategoryColor(e.target.value)}
                                    type="color"
                                    className="w-16 h-10"
                                />
                                <Input
                                    value={categoryColor}
                                    onChange={handleColorChange}
                                    onKeyDown={handleKeyDown}
                                    type="text"
                                    placeholder="#3B82F6"
                                    className="flex-1"
                                />
                            </div>
                            {/* ✅ Color preview */}
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <div
                                    className="w-4 h-4 rounded-full border"
                                    style={{ backgroundColor: categoryColor }}
                                />
                                <span>Preview</span>
                            </div>
                        </div>
                    </div>
                    <DialogFooter className="mt-6">
                        <Button
                            variant="outline"
                            onClick={handleCancel}
                            type="button"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={!categoryName.trim() || !categoryColor}
                        >
                            Update Category
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}