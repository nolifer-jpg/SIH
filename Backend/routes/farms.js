const express = require('express');
const Farm = require('../models/Farm');
const BiosecurityCheck = require('../models/Biosecuritycheck'); // Fixed case
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get all farms
router.get('/', authenticateToken, async (req, res) => {
  try {
    let farms;
    
    if (req.user.role === 'admin' || req.user.role === 'inspector') {
      farms = await Farm.find().populate('ownerId', 'name email');
    } else {
      farms = await Farm.find({ ownerId: req.user.id }).populate('ownerId', 'name email');
    }
    
    res.json(farms);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch farms', error: error.message });
  }
});

// Get single farm
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const farm = await Farm.findById(req.params.id).populate('ownerId', 'name email');
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }
    
    // Check access permissions
    if (farm.ownerId._id.toString() !== req.user.id && !['admin', 'inspector'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    res.json(farm);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch farm', error: error.message });
  }
});

// Create new farm
router.post('/', authenticateToken, requireRole(['farmer', 'admin']), async (req, res) => {
  try {
    const farmData = {
      ...req.body,
      ownerId: req.user.id
    };
    
    const farm = new Farm(farmData);
    await farm.save();
    
    res.status(201).json({ message: 'Farm created successfully', farm });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create farm', error: error.message });
  }
});

// Update farm
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const farm = await Farm.findById(req.params.id);
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }
    
    // Check ownership or admin privileges
    if (farm.ownerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this farm' });
    }
    
    const updatedFarm = await Farm.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    ).populate('ownerId', 'name email');
    
    res.json({ message: 'Farm updated successfully', farm: updatedFarm });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update farm', error: error.message });
  }
});

// Get biosecurity checks for a farm
router.get('/:id/biosecurity-checks', authenticateToken, async (req, res) => {
  try {
    const farm = await Farm.findById(req.params.id);
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }
    
    // Check access permissions
    if (farm.ownerId.toString() !== req.user.id && !['admin', 'inspector'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const checks = await BiosecurityCheck.find({ farmId: req.params.id })
      .populate('inspectorId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(checks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch checks', error: error.message });
  }
});

module.exports = router;
