import { Trash2 } from 'lucide-react';
import { format } from 'date-fns';

export default function ExpenseItem({ expense, onDelete }) {
  const categoryColors = {
    Food: 'bg-green-100 text-green-800',
    Transport: 'bg-blue-100 text-blue-800',
    Entertainment: 'bg-purple-100 text-purple-800',
    Bills: 'bg-red-100 text-red-800',
    Shopping: 'bg-yellow-100 text-yellow-800',
    Health: 'bg-pink-100 text-pink-800',
    Other: 'bg-gray-100 text-gray-800'
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between hover:shadow-md transition-shadow">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[expense.category]}`}>
            {expense.category}
          </span>
          <span className="text-sm text-gray-500">
            {format(new Date(expense.date), 'MMM dd, yyyy')}
          </span>
        </div>
        <p className="text-gray-800 font-medium">{expense.description}</p>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xl font-bold text-gray-900">
          ${expense.amount.toFixed(2)}
        </span>
        <button
          onClick={() => onDelete(expense.id)}
          className="text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
}