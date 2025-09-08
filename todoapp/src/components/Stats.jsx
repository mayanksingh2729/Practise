// components/Stats.jsx
import React from 'react';
import { useSelector } from 'react-redux';

const Stats = () => {
  const todos = useSelector(state => state.todos.todos);
  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  const pendingCount = totalCount - completedCount;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h3 className="text-lg font-medium text-gray-800 mb-3">Task Statistics</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-500">{totalCount}</p>
          <p className="text-sm text-gray-500">Total</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-500">{completedCount}</p>
          <p className="text-sm text-gray-500">Completed</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-orange-500">{pendingCount}</p>
          <p className="text-sm text-gray-500">Pending</p>
        </div>
      </div>
      {totalCount > 0 && (
        <div className="mt-3">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}% complete
          </p>
        </div>
      )}
    </div>
  );
};

export default Stats;