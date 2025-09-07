const mongoose = require('mongoose');

const farmSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    address: String,
    city: String,
    state: String,
    zipCode: String
  },
  farmType: {
    type: String,
    enum: ['poultry', 'livestock', 'mixed', 'dairy'],
    required: true
  },
  size: {
    acres: Number,
    unit: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Farm', farmSchema);
