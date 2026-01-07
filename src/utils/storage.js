const STORAGE_KEY = 'expense_tracker_data';

export const saveExpenses = (expenses) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

export const loadExpenses = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const deleteExpense = (id, expenses) => {
  const updated = expenses.filter(expense => expense.id !== id);
  saveExpenses(updated);
  return updated;
};