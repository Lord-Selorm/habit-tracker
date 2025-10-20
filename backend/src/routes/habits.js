const express = require('express');
const {
  getHabits,
  createHabit,
  updateHabit,
  deleteHabit,
  toggleHabitCompletion,
} = require('../controllers/habitController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/').get(protect, getHabits).post(protect, createHabit);
router.route('/:id').put(protect, updateHabit).delete(protect, deleteHabit);
router.post('/:id/toggle', protect, toggleHabitCompletion);

module.exports = router;
