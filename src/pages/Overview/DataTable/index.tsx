import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"

import { selectTransactionsData } from "@/store/selectors/transactionsSelectors";

import { useSelector } from "react-redux";
import { selectCategoriesData } from "@/store/selectors/categoriesSelectors";
import { Badge } from "@/components/ui/badge";


export const DataTable = () => {
    const transactionsData = useSelector(selectTransactionsData);
    const categoriesData = useSelector(selectCategoriesData);

    const getCategory = (categoryId: string) => {
        const category = categoriesData.find(cat => cat.id === categoryId);
        return category;
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Latest transactions</CardTitle>
                <CardDescription>A list of your recent transactions</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableCaption>A list of your recent transactions.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Description</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {transactionsData.map((transaction) => (
                            <TableRow key={transaction.id}>
                                <TableCell>{transaction.description}</TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="py-1" style={{ backgroundColor: getCategory(transaction.category_id)?.color }}>
                                        {getCategory(transaction.category_id)?.name}
                                    </Badge>
                                </TableCell>
                                <TableCell>{transaction.type}</TableCell>
                                <TableCell className="font-medium text-right">{transaction.amount}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TableCell colSpan={3}>Total</TableCell>
                            <TableCell className="text-right">$2,500.00</TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </CardContent>
        </Card>

    );
}
