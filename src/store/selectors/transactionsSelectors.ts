import type { RootState } from "../index";
import { createSelector } from "reselect";

export const selectTransactions = (state: RootState) => state.transactions;
export const selectTransactionsData = (state: RootState) =>
  state.transactions.transactions;
export const selectTransactionsLoading = (state: RootState) =>
  state.transactions.loading;
export const selectTransactionsCreating = (state: RootState) =>
  state.transactions.creating;
export const selectTransactionsDeleting = (state: RootState) =>
  state.transactions.deleting;
export const selectTransactionsError = (state: RootState) =>
  state.transactions.error;

// ✅ Nowy selector dla danych wykresu
export const selectChartData = createSelector(
  [selectTransactionsData],
  (transactions) => {
    // Grupuj transakcje po dacie
    const groupedByDate = transactions.reduce((acc, transaction) => {
      // Formatuj datę do YYYY-MM-DD
      const date = new Date(transaction.created_at).toISOString().split("T")[0];

      if (!acc[date]) {
        acc[date] = {
          date,
          income: 0,
          expense: 0,
        };
      }

      // Dodaj kwotę do odpowiedniego typu
      if (transaction.type === "income") {
        acc[date].income += Number(transaction.amount);
      } else if (transaction.type === "expense") {
        acc[date].expense += Number(transaction.amount);
      }

      return acc;
    }, {} as Record<string, { date: string; income: number; expense: number }>);

    // Konwertuj do array i sortuj po dacie
    return Object.values(groupedByDate).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }
);

// ✅ Selector dla określonego zakresu dat (np. ostatnie 30 dni)
export type DateRangeParams =
  | { type: "relative"; days: number } // "Last 30 days"
  | { type: "absolute"; startDate: Date; endDate: Date }; // Konkretny zakres

// ✅ Uniwersalny selector dla danych wykresu
export const selectChartDataForRange = (params: DateRangeParams) =>
  createSelector([selectTransactionsData], (transactions) => {
    let startDate: Date;
    let endDate: Date;
    let fillMissingDays = false;

    // Określ zakres dat na podstawie parametrów
    if (params.type === "relative") {
      const today = new Date();
      endDate = today;
      startDate = new Date(today.getTime() - params.days * 24 * 60 * 60 * 1000);
      fillMissingDays = true; // Wypełnij brakujące dni dla względnych okresów
    } else {
      startDate = params.startDate;
      endDate = params.endDate;
      fillMissingDays = false; // Nie wypełniaj dla konkretnych zakresów
    }

    // Filtruj transakcje w zakresie dat
    const filteredTransactions = transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.created_at);
      return transactionDate >= startDate && transactionDate <= endDate;
    });

    // Grupuj po dacie
    const groupedByDate = filteredTransactions.reduce((acc, transaction) => {
      const date = new Date(transaction.created_at).toISOString().split("T")[0];

      if (!acc[date]) {
        acc[date] = {
          date,
          income: 0,
          expense: 0,
        };
      }

      if (transaction.type === "income") {
        acc[date].income += Number(transaction.amount);
      } else if (transaction.type === "expense") {
        acc[date].expense += Number(transaction.amount);
      }

      return acc;
    }, {} as Record<string, { date: string; income: number; expense: number }>);

    // Jeśli to względny okres, wypełnij brakujące dni
    if (fillMissingDays && params.type === "relative") {
      const result = [];
      for (let i = 0; i < params.days; i++) {
        const currentDate = new Date(
          endDate.getTime() - i * 24 * 60 * 60 * 1000
        );
        const dateStr = currentDate.toISOString().split("T")[0];

        result.unshift({
          date: dateStr,
          income: groupedByDate[dateStr]?.income || 0,
          expense: groupedByDate[dateStr]?.expense || 0,
        });
      }
      return result;
    }

    // Dla konkretnych zakresów, zwróć tylko dni z danymi
    return Object.values(groupedByDate).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  });

// ✅ Backward compatibility - stary selector dla względnych okresów
export const selectChartDataForPeriod = (days: number = 30) =>
  selectChartDataForRange({ type: "relative", days });

// ✅ Nowy selector dla konkretnych zakresów dat
export const selectChartDataForDateRange = (startDate: Date, endDate: Date) =>
  selectChartDataForRange({ type: "absolute", startDate, endDate });
