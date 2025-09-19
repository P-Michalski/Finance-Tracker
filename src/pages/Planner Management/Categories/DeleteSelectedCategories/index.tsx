// src/pages/Planner Management/Categories/DeleteSelectedButton/index.tsx
import { Button } from "@/components/ui/button"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Trash2 } from "lucide-react"
import { useDispatch } from "react-redux"
import { deleteCategoryRequest } from "@/store/slices/categoriesSlice"
import { toast } from "sonner"


interface DeleteSelectedButtonProps {
    selectedRows: any[]
    onDeleteComplete: () => void
}

export const DeleteSelectedButton = ({
    selectedRows,
    onDeleteComplete
}: DeleteSelectedButtonProps) => {
    const dispatch = useDispatch()

    const handleDeleteSelected = () => {
        const categoriesWithTransactions = selectedRows.filter(
            row => row.original.transactionCount > 0
        )

        if (categoriesWithTransactions.length > 0) {
            toast.error("Cannot delete categories", {
                description: `${categoriesWithTransactions.length} categories have transactions. Delete transactions first.`,
            })
            return
        }

        selectedRows.forEach(row => {
            dispatch(deleteCategoryRequest({ categoryId: row.original.id }))
        })

        toast.success("Categories deleted", {
            description: `${selectedRows.length} categories were deleted successfully`,
        })

        onDeleteComplete()
    }

    const hasCategoriesToDelete = selectedRows.length > 0
    const categoriesWithTransactions = selectedRows.filter(
        row => row.original.transactionCount > 0
    )

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    variant="destructive"
                    size="sm"
                    disabled={!hasCategoriesToDelete}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Selected ({selectedRows.length})
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete{" "}
                        <strong>{selectedRows.length}</strong> {selectedRows.length === 1 ? 'category' : 'categories'}.

                        {categoriesWithTransactions.length > 0 && (
                            <div className="mt-2 p-2 bg-destructive/10 border border-destructive/20 rounded">
                                <strong className="text-destructive">Warning:</strong>{" "}
                                {categoriesWithTransactions.length} {categoriesWithTransactions.length === 1 ? 'category has' : 'categories have'} existing transactions and cannot be deleted.
                            </div>
                        )}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDeleteSelected}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        disabled={categoriesWithTransactions.length === selectedRows.length}
                    >
                        Delete Categories
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}