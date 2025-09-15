import { TrendingUp, TrendingDown } from "lucide-react";

import { Pie, PieChart } from "recharts";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import {
    type ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent
} from "@/components/ui/chart";

import {
    selectPieChartDataForPeriod,
    selectPieChartDataForDateRange
} from "@/store/selectors/transactionsSelectors";

import { useMemo } from "react";
import { useSelector } from "react-redux";

interface OverviewPieChartProps {
    timeRange: string;
    dateMode: 'relative' | 'absolute';
    customDateRange: {
        startDate: Date | null;
        endDate: Date | null;
    };
}

export const OverviewPieChart = ({
    timeRange,
    dateMode,
    customDateRange
}: OverviewPieChartProps) => {

    const chartData = useSelector(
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
                return selectPieChartDataForPeriod(getDaysFromRange(timeRange))
            } else {
                if (customDateRange.startDate && customDateRange.endDate) {
                    return selectPieChartDataForDateRange(
                        customDateRange.startDate,
                        customDateRange.endDate
                    )
                }
                return selectPieChartDataForPeriod(30)
            }
        }, [timeRange, dateMode, customDateRange])
    );

    const previousPeriodData = useSelector(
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
                const days = getDaysFromRange(timeRange);

                // Oblicz poprzedni okres
                const today = new Date();
                const currentStartDate = new Date(today.getTime() - (days * 24 * 60 * 60 * 1000));
                const previousEndDate = new Date(currentStartDate.getTime() - (24 * 60 * 60 * 1000)); // Dzień przed obecnym okresem
                const previousStartDate = new Date(previousEndDate.getTime() - (days * 24 * 60 * 60 * 1000));

                return selectPieChartDataForDateRange(previousStartDate, previousEndDate);
            } else {
                if (customDateRange.startDate && customDateRange.endDate) {
                    // Oblicz długość obecnego okresu
                    const currentPeriodDays = Math.ceil(
                        (customDateRange.endDate.getTime() - customDateRange.startDate.getTime()) / (24 * 60 * 60 * 1000)
                    );

                    // Poprzedni okres o tej samej długości
                    const previousEndDate = new Date(customDateRange.startDate.getTime() - (24 * 60 * 60 * 1000));
                    const previousStartDate = new Date(previousEndDate.getTime() - (currentPeriodDays * 24 * 60 * 60 * 1000));

                    return selectPieChartDataForDateRange(previousStartDate, previousEndDate);
                }
                return selectPieChartDataForPeriod(30)
            }
        }, [timeRange, dateMode, customDateRange])
    );

    // ✅ Oblicz trend (różnicę procentową)
    const trendData = useMemo(() => {
        const currentTotal = chartData.reduce((sum, item) => sum + item.amount, 0);
        const previousTotal = previousPeriodData.reduce((sum, item) => sum + item.amount, 0);

        if (previousTotal === 0) {
            return {
                percentage: 0,
                isPositive: false,
                hasData: false,
                showTrend: false
            };
        }

        const percentageChange = ((currentTotal - previousTotal) / previousTotal) * 100;

        return {
            percentage: Math.abs(percentageChange),
            isPositive: percentageChange > 0,
            hasData: true,
            showTrend: true
        };
    }, [chartData, previousPeriodData]);

    const chartConfig = useMemo(() => {
        const config: ChartConfig = {};

        chartData.forEach((item, index) => {
            config[`category-${index + 1}`] = {
                label: item.category,
                color: `var(--color-category-${index + 1})`,
            };
        });

        return config;
    }, [chartData]) satisfies ChartConfig;

    const totalAmount = chartData.reduce((sum, item) => sum + item.amount, 0);

    const getPeriodDescription = () => {
        if (dateMode === 'relative') {
            const days = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : 90;
            return `last ${days} days`;
        } else {
            if (customDateRange.startDate && customDateRange.endDate) {
                const start = customDateRange.startDate.toLocaleDateString();
                const end = customDateRange.endDate.toLocaleDateString();
                return `${start} - ${end}`;
            }
            return 'custom range';
        }
    };

    return (
        <Card className="flex flex-col flex-grow">
            <CardHeader className="items-center pb-0">
                <CardTitle>Breakdown by category</CardTitle>
                <CardDescription>
                    {dateMode === 'relative'
                        ? `Last ${timeRange === "7d" ? "7 days" : timeRange === "30d" ? "30 days" : "90 days"}`
                        : `Custom range`
                    }
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0">
                <ChartContainer
                    config={chartConfig}
                    className="[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-square max-h-[250px] pb-0"
                >
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                        <Pie data={chartData} dataKey="amount" label nameKey="category" />
                    </PieChart>
                </ChartContainer>
            </CardContent>
            <CardFooter className="flex-col gap-2 text-sm">
                <div className="flex items-center gap-2 leading-none font-medium">
                    {trendData.showTrend ? (
                        <>
                            <div className="flex items-center gap-2 leading-none font-medium">
                                Trending {trendData.isPositive ? 'up' : 'down'} by {trendData.percentage.toFixed(1)}%
                                {trendData.isPositive ? (
                                    <TrendingUp className="h-4 w-4" />
                                ) : (
                                    <TrendingDown className="h-4 w-4" />
                                )}
                            </div>
                            <div className="text-muted-foreground leading-none">
                                Compared to previous {getPeriodDescription()}
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex items-center gap-2 leading-none font-medium">
                                Total expenses: ${totalAmount.toFixed(2)}
                            </div>
                            <div className="text-muted-foreground leading-none">
                                {chartData.length === 0
                                    ? "No expenses in this period"
                                    : `${chartData.length} ${chartData.length === 1 ? 'category' : 'categories'}`
                                }
                            </div>
                        </>
                    )}
                </div>
            </CardFooter>
        </Card>
    )
}