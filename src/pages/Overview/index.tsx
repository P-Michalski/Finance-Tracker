import { useState } from "react";
import { OverviewAreaChart } from "./AreaChart"
import { OverviewPieChart } from "./PieChart"
import { SpendingsCard } from "./SpendingsCard";
import { BudgetCard } from "./BudgetCard";
import { DataTable } from "./DataTable";

export const Overview = () => {
    const [timeRange, setTimeRange] = useState("30d");

    const [customDateRange, setCustomDateRange] = useState<{
        startDate: Date | null,
        endDate: Date | null
    }>({ startDate: null, endDate: null });

    const [dateMode, setDateMode] = useState<'relative' | 'absolute'>('relative');
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Overview</h1>
            <div className="flex flex-wrap">
                <BudgetCard
                    dateMode={dateMode}
                    timeRange={timeRange}
                    customDateRange={customDateRange}
                />

                <SpendingsCard
                    dateMode={dateMode}
                    timeRange={timeRange}
                    customDateRange={customDateRange}
                />

                <OverviewPieChart
                    timeRange={timeRange}
                    customDateRange={customDateRange}
                    dateMode={dateMode}
                />
            </div>
            <OverviewAreaChart
                timeRange={timeRange}
                setTimeRange={setTimeRange}
                customDateRange={customDateRange}
                setCustomDateRange={setCustomDateRange}
                dateMode={dateMode}
                setDateMode={setDateMode}
            />
            <DataTable />
            <p> List of things to be implemented:</p>
            <ul>
                <li> Fix UI to be fully responsive</li>
                <li>IMPLEMENT CURRENCIES</li>
                <li>Add absolute dates to selection (callendar icon)</li>
                <li>Implement ability to set budgets per category</li>
                <li>Fix budget to show correct values for current month, including transactions and charts
                    - default preview should be current month, after selection it should change appropriately</li>
                <li>Transaction list should be a preview of X latest transactions, headers should be more distinctive</li>
            </ul>
        </div>
    )
}