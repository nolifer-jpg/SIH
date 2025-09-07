const mongoose = require('mongoose');

const checklistItemSchema = new mongoose.Schema({
  id: Number,
  category: String,
  item: String,
  required: Boolean,
  points: Number,
  completed: Boolean
});

const biosecurityCheckSchema = new mongoose.Schema({
  farmId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farm',
    required: true
  },
  inspectorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  score: {
    type: Number,
    min: 0,
    max: 100
  },
  earnedPoints: Number,
  totalPossiblePoints: Number,
  checklistItems: [checklistItemSchema],
  notes: String,
  status: {
    type: String,
    enum: ['compliant', 'non-compliant'],
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('BiosecurityCheck', biosecurityCheckSchema);
