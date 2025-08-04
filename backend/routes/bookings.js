import express from 'express';
import { body, validationResult } from 'express-validator';
import Booking from '../models/Booking.js';
import { protect, admin, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Public (can be used without login)
router.post('/', [
  optionalAuth,
  body('customerInfo.name').notEmpty().withMessage('Name is required'),
  body('customerInfo.phone').notEmpty().withMessage('Phone number is required'),
  body('customerInfo.email').isEmail().withMessage('Valid email is required'),
  body('customerInfo.address').notEmpty().withMessage('Address is required'),
  body('appointmentDetails.date').isISO8601().withMessage('Valid date is required'),
  body('appointmentDetails.timeSlot').notEmpty().withMessage('Time slot is required')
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

    const { customerInfo, appointmentDetails, specialRequests } = req.body;

    // Check if appointment date is not in the past
    const appointmentDate = new Date(appointmentDetails.date);
    if (appointmentDate < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Appointment date cannot be in the past'
      });
    }

    // Check availability for the selected date and time slot
    const existingBooking = await Booking.findOne({
      'appointmentDetails.date': {
        $gte: new Date(appointmentDate.setHours(0, 0, 0, 0)),
        $lt: new Date(appointmentDate.setHours(23, 59, 59, 999))
      },
      'appointmentDetails.timeSlot': appointmentDetails.timeSlot,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Selected time slot is not available'
      });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user ? req.user.id : undefined,
      customerInfo,
      appointmentDetails,
      specialRequests,
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: {
        id: booking._id,
        confirmationNumber: booking.confirmationNumber,
        customerInfo: booking.customerInfo,
        appointmentDetails: booking.appointmentDetails,
        status: booking.status
      }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating booking'
    });
  }
});

// @desc    Get user's bookings
// @route   GET /api/bookings
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ 
      $or: [
        { user: req.user.id },
        { 'customerInfo.email': req.user.email }
      ]
    })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching bookings'
    });
  }
});

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Public (with confirmation number) / Private (for user's bookings)
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check access permissions
    const hasAccess = 
      !req.user || // Public access with booking ID
      req.user.role === 'admin' || // Admin access
      booking.user?.toString() === req.user.id || // User's own booking
      booking.customerInfo.email === req.user.email; // Booking made with user's email

    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    console.error('Get booking error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while fetching booking'
    });
  }
});

// @desc    Get booking by confirmation number
// @route   GET /api/bookings/confirmation/:confirmationNumber
// @access  Public
router.get('/confirmation/:confirmationNumber', async (req, res) => {
  try {
    const booking = await Booking.findOne({ 
      confirmationNumber: req.params.confirmationNumber 
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    console.error('Get booking by confirmation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching booking'
    });
  }
});

// @desc    Update booking (reschedule)
// @route   PUT /api/bookings/:id/reschedule
// @access  Private
router.put('/:id/reschedule', [
  protect,
  body('appointmentDetails.date').isISO8601().withMessage('Valid date is required'),
  body('appointmentDetails.timeSlot').notEmpty().withMessage('Time slot is required')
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

    const { appointmentDetails } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check access permissions
    const hasAccess = 
      req.user.role === 'admin' ||
      booking.user?.toString() === req.user.id ||
      booking.customerInfo.email === req.user.email;

    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Check if booking can be rescheduled
    if (!['pending', 'confirmed'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'Booking cannot be rescheduled at this stage'
      });
    }

    // Check if new appointment date is not in the past
    const appointmentDate = new Date(appointmentDetails.date);
    if (appointmentDate < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Appointment date cannot be in the past'
      });
    }

    // Check availability for the new date and time slot
    const existingBooking = await Booking.findOne({
      _id: { $ne: booking._id },
      'appointmentDetails.date': {
        $gte: new Date(appointmentDate.setHours(0, 0, 0, 0)),
        $lt: new Date(appointmentDate.setHours(23, 59, 59, 999))
      },
      'appointmentDetails.timeSlot': appointmentDetails.timeSlot,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Selected time slot is not available'
      });
    }

    // Update booking
    booking.rescheduledFrom = booking.appointmentDetails.date;
    booking.appointmentDetails = appointmentDetails;
    booking.status = 'rescheduled';

    await booking.save();

    res.json({
      success: true,
      message: 'Booking rescheduled successfully',
      booking
    });
  } catch (error) {
    console.error('Reschedule booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while rescheduling booking'
    });
  }
});

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check access permissions
    const hasAccess = 
      req.user.role === 'admin' ||
      booking.user?.toString() === req.user.id ||
      booking.customerInfo.email === req.user.email;

    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Check if booking can be cancelled
    if (!['pending', 'confirmed', 'rescheduled'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'Booking cannot be cancelled at this stage'
      });
    }

    booking.status = 'cancelled';
    booking.cancelledAt = new Date();

    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      booking
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while cancelling booking'
    });
  }
});

// @desc    Get available time slots for a date
// @route   GET /api/bookings/availability/:date
// @access  Public
router.get('/availability/:date', async (req, res) => {
  try {
    const date = new Date(req.params.date);
    
    if (isNaN(date.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date format'
      });
    }

    // Get all time slots
    const allTimeSlots = [
      '9:00 AM - 10:00 AM',
      '10:00 AM - 11:00 AM', 
      '11:00 AM - 12:00 PM',
      '2:00 PM - 3:00 PM',
      '3:00 PM - 4:00 PM',
      '4:00 PM - 5:00 PM',
      '5:00 PM - 6:00 PM'
    ];

    // Get booked slots for the date
    const bookedSlots = await Booking.find({
      'appointmentDetails.date': {
        $gte: new Date(date.setHours(0, 0, 0, 0)),
        $lt: new Date(date.setHours(23, 59, 59, 999))
      },
      status: { $in: ['pending', 'confirmed'] }
    }).select('appointmentDetails.timeSlot');

    const bookedTimeSlots = bookedSlots.map(booking => booking.appointmentDetails.timeSlot);
    const availableTimeSlots = allTimeSlots.filter(slot => !bookedTimeSlots.includes(slot));

    res.json({
      success: true,
      date: req.params.date,
      availableTimeSlots,
      bookedTimeSlots
    });
  } catch (error) {
    console.error('Get availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while checking availability'
    });
  }
});

// @desc    Get all bookings (Admin only)
// @route   GET /api/bookings/admin/all
// @access  Private/Admin
router.get('/admin/all', [protect, admin], async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Build filter
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.date) {
      const date = new Date(req.query.date);
      filter['appointmentDetails.date'] = {
        $gte: new Date(date.setHours(0, 0, 0, 0)),
        $lt: new Date(date.setHours(23, 59, 59, 999))
      };
    }

    const bookings = await Booking.find(filter)
      .populate('user', 'name email phone')
      .sort({ 'appointmentDetails.date': 1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Booking.countDocuments(filter);

    // Get booking statistics
    const stats = await Booking.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      count: bookings.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      bookings,
      stats
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching bookings'
    });
  }
});

// @desc    Update booking status (Admin only)
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
router.put('/:id/status', [
  protect,
  admin,
  body('status').isIn(['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled']).withMessage('Invalid status')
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

    const { status, assignedOptometrist, testResults, notes } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    booking.status = status;
    
    if (status === 'completed') {
      booking.completedAt = new Date();
      if (testResults) booking.testResults = testResults;
    }
    
    if (assignedOptometrist) {
      booking.assignedOptometrist = assignedOptometrist;
    }

    await booking.save();

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      booking
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating booking status'
    });
  }
});

export default router;