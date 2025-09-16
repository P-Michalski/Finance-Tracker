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
        </div>
    )
}