import { type ColumnDef } from "@tanstack/react-table";
import { type Category } from "@/store/slices/categoriesSlice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { useDispatch } from "react-redux";
import { deleteCategoryRequest } from "@/store/slices/categoriesSlice";
import { toast } from "sonner";
import { useState } from "react";
import { EditCategoryDialog } from "../EditCategoryDialog";


type CategoryWithCount = Category & {
    transactionCount: number
}

export const createColumns = (): ColumnDef<CategoryWithCount>[] => [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "name",
        header: "Category Name",
        cell: ({ row }) => {
            const category = row.original
            return (
                <div className="flex items-center gap-3">
                    <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                    />
                    <span className="font-medium">{category.name}</span>
                </div>
            )
        },
    },
    {
        accessorKey: "transactionCount",
        header: "Transactions",
        cell: ({ row }) => {
            const count = row.getValue("transactionCount") as number
            return (
                <Badge variant={count > 0 ? "default" : "secondary"}>
                    {count} {count === 1 ? 'transaction' : 'transactions'}
                </Badge>
            )
        },
    },
    {
        accessorKey: "color",
        header: "Color",
        cell: ({ row }) => {
            const color = row.getValue("color") as string
            return (
                <div className="flex items-center gap-2">
                    <div
                        className="w-6 h-6 rounded border"
                        style={{ backgroundColor: color }}
                    />
                    <code className="text-xs bg-muted px-1 py-0.5 rounded">
                        {color}
                    </code>
                </div>
            )
        },
    },
    {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
            const category = row.original
            const dispatch = useDispatch()
            const [editDialogOpen, setEditDialogOpen] = useState(false)

            const handleDelete = () => {
                if (category.transactionCount > 0) {
                    toast.error("Cannot delete category", {
                        description: `This category has ${category.transactionCount} transactions. Delete them first.`,
                    })
                    return
                }

                dispatch(deleteCategoryRequest({ categoryId: category.id }))
                toast("Category deleted", {
                    description: `Category "${category.name}" was deleted successfully`,
                })
            }

            return (
                <>
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() => setEditDialogOpen(true)}
                            >
                                Edit category
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={handleDelete}
                                className="text-destructive"
                                disabled={category.transactionCount > 0}
                            >
                                Delete category
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <EditCategoryDialog
                        category={category}
                        open={editDialogOpen}
                        onOpenChange={setEditDialogOpen}
                    />
                </>
            )
        },
    },
]