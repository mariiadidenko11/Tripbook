import { TripExpense } from '../types/trip';

export interface BudgetSummary {
  totalPlanned: number;
  totalActual: number;
  difference: number;
}

export function calculateTripBudget(expenses: TripExpense[]): BudgetSummary {
  const totalPlanned = expenses.reduce((sum, item) => sum + item.plannedAmount, 0);
  const totalActual = expenses.reduce((sum, item) => sum + item.actualAmount, 0);

  return {
    totalPlanned,
    totalActual,
    difference: totalPlanned - totalActual,
  };
}
