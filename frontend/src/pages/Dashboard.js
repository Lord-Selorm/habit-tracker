import React, { useState, useEffect } from 'react';
import { habitsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import HabitCard from '../components/HabitCard';
import HabitForm from '../components/HabitForm';
import { Plus } from 'lucide-react';

const Dashboard = () => {
  const [habits, setHabits] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const response = await habitsAPI.getHabits();
      setHabits(response.data);
    } catch (error) {
      console.error('Error fetching habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateHabit = async (habitData) => {
    try {
      const response = await habitsAPI.createHabit(habitData);
      setHabits([response.data, ...habits]);
      setShowForm(false);
    } catch (error) {
      console.error('Error creating habit:', error);
    }
  };

  const handleToggleCompletion = async (habitId) => {
    try {
      const response = await habitsAPI.toggleCompletion(habitId);
      setHabits(habits.map((h) => (h._id === habitId ? response.data : h)));
    } catch (error) {
      console.error('Error toggling habit:', error);
    }
  };

  const handleDeleteHabit = async (habitId) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      try {
        await habitsAPI.deleteHabit(habitId);
        setHabits(habits.filter((h) => h._id !== habitId));
      } catch (error) {
        console.error('Error deleting habit:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">My Habits</h1>
            <p className="text-gray-600 mt-1">Track your daily progress</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200 shadow-md"
          >
            <Plus className="w-5 h-5" />
            <span>New Habit</span>
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="text-gray-600 mt-4">Loading habits...</p>
          </div>
        ) : habits.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <p className="text-gray-600 text-lg mb-4">No habits yet. Create your first habit!</p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              <Plus className="w-5 h-5" />
              <span>Create Habit</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {habits.map((habit) => (
              <HabitCard
                key={habit._id}
                habit={habit}
                onToggle={handleToggleCompletion}
                onDelete={handleDeleteHabit}
              />
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <HabitForm onSubmit={handleCreateHabit} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
};

export default Dashboard;
