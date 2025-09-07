import { Button } from "@/components/ui/button";
import { deleteTransactionRequest } from "@/store/slices/transactionsSlice";
import { useDispatch } from "react-redux";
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
} from "@/components/ui/alert-dialog";


interface DeleteSelectedButtonProps {
    selected: any[];
    onDeleteComplete?: () => void;
}

export const DeleteSelectedButton = ({ selected, onDeleteComplete }: DeleteSelectedButtonProps) => {
    const dispatch = useDispatch();

    const handleDeleteSelected = () => {
        selected.forEach(transaction => {
            dispatch(deleteTransactionRequest({ transactionId: transaction.id }));
        });

        if (onDeleteComplete) {
            onDeleteComplete();
        }
    }


    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="destructive" className="ml-2"
                    style={{ visibility: selected.length > 0 ? 'visible' : 'hidden' }}
                >
                    Delete Selected
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your
                        transactions and remove your data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleDeleteSelected()}>Continue</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
};