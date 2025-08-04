import express from 'express';
import { body, query, validationResult } from 'express-validator';
import Store from '../models/Store.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get all stores
// @route   GET /api/stores
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  query('lat').optional().isFloat().withMessage('Latitude must be a valid number'),
  query('lng').optional().isFloat().withMessage('Longitude must be a valid number'),
  query('radius').optional().isFloat({ min: 0 }).withMessage('Radius must be a positive number')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    let query = { isActive: true };
    let sort = { name: 1 };

    // Location-based search
    if (req.query.lat && req.query.lng) {
      const lat = parseFloat(req.query.lat);
      const lng = parseFloat(req.query.lng);
      const radius = parseFloat(req.query.radius) || 50; // Default 50km radius

      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat]
          },
          $maxDistance: radius * 1000 // Convert km to meters
        }
      };
      
      // Sort by distance when location is provided
      sort = {};
    }

    // City filter
    if (req.query.city) {
      query['address.city'] = new RegExp(req.query.city, 'i');
    }

    // State filter
    if (req.query.state) {
      query['address.state'] = new RegExp(req.query.state, 'i');
    }

    // Services filter
    if (req.query.services) {
      const services = Array.isArray(req.query.services) ? req.query.services : [req.query.services];
      query.services = { $in: services };
    }

    const stores = await Store.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .select('-__v');

    const total = await Store.countDocuments({ isActive: true });

    // If location provided, calculate distances
    if (req.query.lat && req.query.lng) {
      const lat = parseFloat(req.query.lat);
      const lng = parseFloat(req.query.lng);
      
      stores.forEach(store => {
        store._doc.distance = store.getDistance(lat, lng);
      });
    }

    res.json({
      success: true,
      count: stores.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      stores
    });
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching stores'
    });
  }
});

// @desc    Get single store
// @route   GET /api/stores/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const store = await Store.findById(req.params.id).select('-__v');

    if (!store || !store.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    res.json({
      success: true,
      store
    });
  } catch (error) {
    console.error('Get store error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while fetching store'
    });
  }
});

// @desc    Find nearby stores
// @route   GET /api/stores/nearby/:lat/:lng
// @access  Public
router.get('/nearby/:lat/:lng', [
  query('radius').optional().isFloat({ min: 0 }).withMessage('Radius must be a positive number'),
  query('limit').optional().isInt({ min: 1, max: 20 }).withMessage('Limit must be between 1 and 20')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const lat = parseFloat(req.params.lat);
    const lng = parseFloat(req.params.lng);
    const radius = parseFloat(req.query.radius) || 25; // Default 25km radius
    const limit = parseInt(req.query.limit) || 10;

    if (isNaN(lat) || isNaN(lng)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid latitude or longitude'
      });
    }

    const stores = await Store.find({
      isActive: true,
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat]
          },
          $maxDistance: radius * 1000 // Convert km to meters
        }
      }
    })
      .limit(limit)
      .select('-__v');

    // Calculate distances
    stores.forEach(store => {
      store._doc.distance = store.getDistance(lat, lng);
    });

    res.json({
      success: true,
      count: stores.length,
      searchRadius: radius,
      location: { lat, lng },
      stores
    });
  } catch (error) {
    console.error('Find nearby stores error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while finding nearby stores'
    });
  }
});

// @desc    Get store by code
// @route   GET /api/stores/code/:code
// @access  Public
router.get('/code/:code', async (req, res) => {
  try {
    const store = await Store.findOne({ 
      code: req.params.code.toUpperCase(),
      isActive: true 
    }).select('-__v');

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    res.json({
      success: true,
      store
    });
  } catch (error) {
    console.error('Get store by code error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching store'
    });
  }
});

// @desc    Get stores by city
// @route   GET /api/stores/city/:city
// @access  Public
router.get('/city/:city', async (req, res) => {
  try {
    const stores = await Store.find({
      'address.city': new RegExp(req.params.city, 'i'),
      isActive: true
    })
      .sort({ name: 1 })
      .select('-__v');

    res.json({
      success: true,
      count: stores.length,
      city: req.params.city,
      stores
    });
  } catch (error) {
    console.error('Get stores by city error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching stores'
    });
  }
});

// @desc    Get unique cities with stores
// @route   GET /api/stores/cities/list
// @access  Public
router.get('/cities/list', async (req, res) => {
  try {
    const cities = await Store.distinct('address.city', { isActive: true });
    
    res.json({
      success: true,
      count: cities.length,
      cities: cities.sort()
    });
  } catch (error) {
    console.error('Get cities error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching cities'
    });
  }
});

// @desc    Create new store (Admin only)
// @route   POST /api/stores
// @access  Private/Admin
router.post('/', [
  protect,
  admin,
  body('name').notEmpty().withMessage('Store name is required'),
  body('code').notEmpty().withMessage('Store code is required'),
  body('address.street').notEmpty().withMessage('Street address is required'),
  body('address.city').notEmpty().withMessage('City is required'),
  body('address.state').notEmpty().withMessage('State is required'),
  body('address.zipCode').notEmpty().withMessage('Zip code is required'),
  body('location.coordinates').isArray({ min: 2, max: 2 }).withMessage('Coordinates must be [longitude, latitude]'),
  body('contact.phone').notEmpty().withMessage('Phone number is required'),
  body('contact.email').isEmail().withMessage('Valid email is required')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Check if store code already exists
    const existingStore = await Store.findOne({ code: req.body.code.toUpperCase() });
    if (existingStore) {
      return res.status(400).json({
        success: false,
        message: 'Store code already exists'
      });
    }

    const store = await Store.create({
      ...req.body,
      code: req.body.code.toUpperCase()
    });

    res.status(201).json({
      success: true,
      message: 'Store created successfully',
      store
    });
  } catch (error) {
    console.error('Create store error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating store'
    });
  }
});

// @desc    Update store (Admin only)
// @route   PUT /api/stores/:id
// @access  Private/Admin
router.put('/:id', [protect, admin], async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    // If updating code, check for duplicates
    if (req.body.code && req.body.code.toUpperCase() !== store.code) {
      const existingStore = await Store.findOne({ 
        code: req.body.code.toUpperCase(),
        _id: { $ne: store._id }
      });
      
      if (existingStore) {
        return res.status(400).json({
          success: false,
          message: 'Store code already exists'
        });
      }
      
      req.body.code = req.body.code.toUpperCase();
    }

    const updatedStore = await Store.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Store updated successfully',
      store: updatedStore
    });
  } catch (error) {
    console.error('Update store error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating store'
    });
  }
});

// @desc    Delete store (Admin only)
// @route   DELETE /api/stores/:id
// @access  Private/Admin
router.delete('/:id', [protect, admin], async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    // Soft delete by setting isActive to false
    store.isActive = false;
    await store.save();

    res.json({
      success: true,
      message: 'Store deleted successfully'
    });
  } catch (error) {
    console.error('Delete store error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting store'
    });
  }
});

export default router;