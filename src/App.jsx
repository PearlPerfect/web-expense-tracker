import { useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import CategoryFilter from './components/CategoryFilter';
import { saveExpenses, loadExpenses } from './utils/storage';
import { Wallet } from 'lucide-react';

function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses());
  const [filteredCategory, setFilteredCategory] = useState('All');

  const handleAddExpense = (expense) => {
    const updatedExpenses = [expense, ...expenses];
    setExpenses(updatedExpenses);
    saveExpenses(updatedExpenses);
  };

  const handleDeleteExpense = (id) => {
    const updatedExpenses = expenses.filter(exp => exp.id !== id);
    setExpenses(updatedExpenses);
    saveExpenses(updatedExpenses);
  };

  const filteredExpenses = filteredCategory === 'All'
    ? expenses
    : expenses.filter(exp => exp.category === filteredCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Wallet size={40} className="text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">Expense Tracker</h1>
          </div>
          <p className="text-gray-600">Track your spending and stay on budget</p>
        </header>

        <Summary expenses={expenses} />
        <ExpenseForm onAddExpense={handleAddExpense} />
        <CategoryFilter 
          selectedCategory={filteredCategory}
          onFilterChange={setFilteredCategory}
        />
        <ExpenseList 
          expenses={filteredExpenses}
          onDelete={handleDeleteExpense}
        />
      </div>
    </div>
  );
}

export default App;