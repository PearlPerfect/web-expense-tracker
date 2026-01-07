import { TrendingUp, Calendar, Coins } from 'lucide-react';

export default function Summary({ expenses }) {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const thisMonth = expenses.filter(exp => {
    const expDate = new Date(exp.date);
    const now = new Date();
    return expDate.getMonth() === now.getMonth() && 
           expDate.getFullYear() === now.getFullYear();
  });
  
  const monthlyTotal = thisMonth.reduce((sum, exp) => sum + exp.amount, 0);
  
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});
  
  const topCategory = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-blue-100">Total Expenses</span>
          <Coins size={24} />
        </div>
        <p className="text-3xl font-bold">₦{total.toFixed(2)}</p>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-green-100">This Month</span>
          <Calendar size={24} />
        </div>
        <p className="text-3xl font-bold">₦{monthlyTotal.toFixed(2)}</p>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-purple-100">Top Category</span>
          <TrendingUp size={24} />
        </div>
        <p className="text-3xl font-bold">
          {topCategory ? topCategory[0] : 'N/A'}
        </p>
        {topCategory && (
          <p className="text-sm text-purple-100 mt-1">
            ₦{topCategory[1].toFixed(2)}
          </p>
        )}
      </div>
    </div>
  );
}