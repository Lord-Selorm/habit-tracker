import React from 'react';
import { Check, Trash2, Calendar } from 'lucide-react';

const HabitCard = ({ habit, onToggle, onDelete }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isCompletedToday = habit.completedDates.some(
    (date) => new Date(date).toDateString() === today.toDateString()
  );

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      days.push(date);
    }
    return days;
  };

  const last7Days = getLast7Days();

  const isDateCompleted = (date) => {
    return habit.completedDates.some(
      (completedDate) => new Date(completedDate).toDateString() === date.toDateString()
    );
  };

  const streak = habit.completedDates.length;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: habit.color }}
            />
            <h3 className="text-xl font-bold text-gray-800">{habit.name}</h3>
          </div>
          {habit.description && (
            <p className="text-gray-600 text-sm mb-2">{habit.description}</p>
          )}
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {habit.frequency}
          </span>
        </div>
        <button
          onClick={() => onDelete(habit._id)}
          className="text-red-500 hover:text-red-700 transition duration-200"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600 flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            Last 7 days
          </span>
          <span className="text-sm font-semibold text-blue-600">
            {streak} total completions
          </span>
        </div>
        <div className="flex space-x-2">
          {last7Days.map((date, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isDateCompleted(date)
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {isDateCompleted(date) && <Check className="w-4 h-4" />}
              </div>
              <span className="text-xs text-gray-500 mt-1">
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => onToggle(habit._id)}
        className={`w-full py-3 rounded-lg font-semibold transition duration-200 flex items-center justify-center space-x-2 ${
          isCompletedToday
            ? 'bg-green-500 text-white hover:bg-green-600'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        <Check className="w-5 h-5" />
        <span>{isCompletedToday ? 'Completed Today' : 'Mark as Complete'}</span>
      </button>
    </div>
  );
};

export default HabitCard;
