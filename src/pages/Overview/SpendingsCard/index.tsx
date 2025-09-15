import { useSelector } from "react-redux";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "../../../components/ui/card"
import { useMemo } from "react";
import { selectTotalExpensesForDateRange, selectTotalExpensesForPeriod } from "@/store/selectors/transactionsSelectors";
import { useIsMobile } from "@/hooks/use-mobile";

interface SpendingsCardProps {
    timeRange: string;
    dateMode: 'relative' | 'absolute';
    customDateRange: {
        startDate: Date | null;
        endDate: Date | null;
    };
}

export const SpendingsCard = ({ dateMode, timeRange, customDateRange }: SpendingsCardProps) => {
    const isMobile = useIsMobile();

    const totalExpenses = useSelector(
        useMemo(() => {
            if (dateMode === 'relative') {
                const getDaysFromRange = (range: string) => {
                    switch (range) {
                        case "7d": return 7
                        case "30d": return 30
                        case "90d": return 90
                        default: return 30
                    }
                }
                return selectTotalExpensesForPeriod(getDaysFromRange(timeRange))
            } else {
                if (customDateRange.startDate && customDateRange.endDate) {
                    return selectTotalExpensesForDateRange(
                        customDateRange.startDate,
                        customDateRange.endDate
                    )
                }
                return selectTotalExpensesForPeriod(30)
            }
        }, [timeRange, dateMode, customDateRange])
    );

    return (
        <Card className={`${!isMobile ? "min-w-3xs" : ""} flex-grow`}>
            <CardHeader>
                <CardTitle>Spendings</CardTitle>
                <CardDescription>Your total spendings</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold text-center">${totalExpenses.toFixed(2)}</p>
            </CardContent>
        </Card>
    );
};