import { deleteTransactionRequest, type Transaction } from "@/store/slices/transactionsSlice";
import type { Category } from "@/store/slices/categoriesSlice";
import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuCheckboxItem
} from "@/components/ui/dropdown-menu";

import { Checkbox } from "@/components/ui/checkbox";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { useDispatch } from "react-redux";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from "@/components/ui/alert-dialog";

type TransactionWithCategory = Transaction & {
    category?: Category
}


export const createColumns = (availableCategories: Category[]): ColumnDef<TransactionWithCategory>[] => {
    const dispatch = useDispatch();

    return [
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
            accessorKey: "amount",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Amount
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
            cell: ({ row }) => {
                const amount = parseFloat(row.getValue("amount"))
                const formatted = new Intl.NumberFormat("pl-PL", {
                    style: "currency",
                    currency: "PLN",
                }).format(amount)

                return <div className="text-center font-medium">{formatted}</div>
            },
        },
        {
            accessorKey: "description",
            header: "Description",
            cell: ({ row }) => {
                const description = row.getValue("description") as string
                return (
                    <div className="max-w-[200px] break-words whitespace-normal leading-tight">
                        {description}
                    </div>
                )
            },
        },
        {
            accessorKey: "type",
            header: ({ column }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Button variant="ghost" className="h-8">
                                Type
                                <Filter className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                            <DropdownMenuLabel>Filter by Type</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem
                                checked={!column.getFilterValue()}
                                onCheckedChange={() => column.setFilterValue(undefined)}
                            >
                                All Types
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                                checked={column.getFilterValue() === "income"}
                                onCheckedChange={(checked) =>
                                    column.setFilterValue(checked ? "income" : undefined)
                                }
                            >
                                Income
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                                checked={column.getFilterValue() === "expense"}
                                onCheckedChange={(checked) =>
                                    column.setFilterValue(checked ? "expense" : undefined)
                                }
                            >
                                Expense
                            </DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            },
            cell: ({ row }) => {
                const type = row.getValue("type") as string
                return (
                    <div className={`font-medium ${type === "income" ? "text-green-600" : "text-red-600"
                        }`}>
                        {type === "income" ? "Income" : "Expense"}
                    </div>
                )
            },
            filterFn: (row, id, value) => {
                return value ? row.getValue(id) === value : true
            },
        },
        {
            accessorKey: "created_at",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Created At
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
            cell: ({ row }) => {
                const date = new Date(row.getValue("created_at"))
                return date.toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                })
            }
        },
        {
            accessorKey: "category",
            header: ({ column }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Button variant="ghost" className="h-8">
                                Category
                                <Filter className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48">
                            <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem
                                checked={!column.getFilterValue()}
                                onCheckedChange={() => column.setFilterValue(undefined)}
                            >
                                All Categories
                            </DropdownMenuCheckboxItem>
                            {availableCategories.map((category) => (
                                <DropdownMenuCheckboxItem
                                    key={category.id}
                                    checked={column.getFilterValue() === category.id}
                                    onCheckedChange={(checked) =>
                                        column.setFilterValue(checked ? category.id : undefined)
                                    }
                                >
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: category.color }}
                                        />
                                        {category.name}
                                    </div>
                                </DropdownMenuCheckboxItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            },
            cell: ({ row }) => {
                const category = row.getValue("category") as Category
                return category ? (
                    <div className="flex items-center gap-2">
                        <Badge variant="outline" className="py-1" style={{ backgroundColor: category.color }}>
                            {category.name}
                        </Badge>
                    </div>
                ) : (
                    <span className="text-gray-500">Unknown Category</span>
                )
            },
            filterFn: (row, id, value) => {
                const category = row.getValue(id) as Category
                return value ? category?.id === value : true
            },
        },
        {
            id: "actions",

            header: ({ table }) => (
                <Tooltip>
                    <TooltipTrigger>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                table.resetColumnFilters()
                                table.resetSorting()
                            }}
                            className="h-8 px-2 text-red-600 hover:text-red-700"
                        >
                            <Filter className="mr-2 !h-5 !w-5" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        Reset filters
                    </TooltipContent>
                </Tooltip>
            ),
            cell: ({ row }) => {
                const transaction = row.original
                const category = row.getValue("category") as Category
                const [dropdownOpen, setDropdownOpen] = useState(false)
                const [alertOpen, setAlertOpen] = useState(false)

                const handleDeleteClick = () => {
                    setDropdownOpen(false)

                    setTimeout(() => {
                        setAlertOpen(true)
                    }, 100)
                }

                return (
                    <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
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
                                onClick={() => navigator.clipboard.writeText(transaction.id)}
                            >
                                Copy transaction ID
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                className="text-red-600 hover:text-red-700"
                                onClick={handleDeleteClick}
                            >
                                Delete transaction
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                        <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Are you sure you want to delete transaction
                                        <Badge variant="outline" className="py-0 ml-1" style={{ backgroundColor: category.color }}>{transaction.description}</Badge> ?
                                        This action cannot be undone. This will permanently delete your
                                        transaction and its data from our servers.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={() => dispatch(deleteTransactionRequest({ transactionId: transaction.id }))}
                                    >
                                        Continue
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </DropdownMenu>
                )
            },
        },
    ]
}