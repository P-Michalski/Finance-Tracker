import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";

import { toast } from "sonner";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createTransactionRequest } from "@/store/slices/transactionsSlice";
import { selectCurrentPlannerData } from "@/store/selectors/currentPlannerSelectors";
import { selectCategoriesData } from "@/store/selectors/categoriesSelectors";


export const AddTransactions = () => {
    const [transactionAmount, setTransactionAmount] = useState('')
    const [transactionDescription, setTransactionDescription] = useState('')
    const [transactionType, setTransactionType] = useState<'income' | 'expense'>('expense')
    const [selectedCategoryId, setSelectedCategoryId] = useState('')

    const dispatch = useDispatch();
    const categories = useSelector(selectCategoriesData)
    const currentPlanner = useSelector(selectCurrentPlannerData)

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

        document.getElementById('close-dialog')?.click()
    }


    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">Add Transaction...</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleCreateTransaction}>
                    <DialogHeader>
                        <DialogTitle>Add Transaction</DialogTitle>
                        <DialogDescription className="mb-4">
                            Fill in the details for the new transaction.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="description">Description</Label>
                            <Input id="description" name="description" value={transactionDescription}
                                onChange={(e) => setTransactionDescription(e.target.value)}
                                type="text" placeholder="e.g., Grocery shopping"
                            />
                        </div>
                        <div className="flex gap-4">
                            <div className="grid gap-3">
                                <Label htmlFor="amount">Amount</Label>
                                <Input required id="amount" name="amount" value={transactionAmount}
                                    onChange={(e) => setTransactionAmount(e.target.value)}
                                    type="number" step="0.01" placeholder="e.g., 100.00" />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="type">Type</Label>
                                <Select required value={transactionType} onValueChange={(value) => setTransactionType(value as 'income' | 'expense')}>
                                    <SelectTrigger id="type" name="type" className="w-[180px]">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="expense">Expense</SelectItem>
                                        <SelectItem value="income">Income</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid gap-3 mb-4">
                            <Label htmlFor="category">Category</Label>
                            <Select required value={selectedCategoryId} onValueChange={(value) => setSelectedCategoryId(value)}>
                                <SelectTrigger id="category" name="category">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((category) => (
                                        <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" id="close-dialog">Cancel</Button>
                        </DialogClose>
                        <Button type="submit"
                            disabled={!transactionAmount || !transactionDescription.trim() || !selectedCategoryId}
                            onClick={() =>
                                toast("Transaction has been created", {
                                    description: "Sunday, December 03, 2023 at 9:00 AM",
                                    action: {
                                        label: "Ok",
                                        onClick: () => console.log("Ok"),
                                    },
                                })
                            }
                        >
                            Add Transaction
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog >
    )
};