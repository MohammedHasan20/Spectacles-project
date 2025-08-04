import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  customerInfo: {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true
    }
  },
  appointmentDetails: {
    date: {
      type: Date,
      required: [true, 'Appointment date is required']
    },
    timeSlot: {
      type: String,
      required: [true, 'Time slot is required'],
      enum: ['9:00 AM - 10:00 AM', '10:00 AM - 11:00 AM', '11:00 AM - 12:00 PM', 
             '2:00 PM - 3:00 PM', '3:00 PM - 4:00 PM', '4:00 PM - 5:00 PM', '5:00 PM - 6:00 PM']
    },
    serviceType: {
      type: String,
      enum: ['Eye Test', 'Frame Fitting', 'Lens Consultation', 'Complete Package'],
      default: 'Eye Test'
    }
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled'],
    default: 'pending'
  },
  confirmationNumber: {
    type: String,
    unique: true
  },
  specialRequests: {
    type: String,
    trim: true
  },
  assignedOptometrist: {
    name: String,
    phone: String,
    id: String
  },
  testResults: {
    leftEye: {
      sphere: Number,
      cylinder: Number,
      axis: Number,
      vision: String
    },
    rightEye: {
      sphere: Number,
      cylinder: Number,
      axis: Number,
      vision: String
    },
    recommendations: String,
    notes: String
  },
  fee: {
    type: Number,
    default: 0
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  completedAt: Date,
  cancelledAt: Date,
  rescheduledFrom: Date
}, {
  timestamps: true
});

// Generate confirmation number before saving
bookingSchema.pre('save', function(next) {
  if (!this.confirmationNumber) {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.confirmationNumber = `SPH-${timestamp.slice(-6)}${random}`;
  }
  next();
});

// Index for efficient queries
bookingSchema.index({ 'appointmentDetails.date': 1, status: 1 });
bookingSchema.index({ user: 1, status: 1 });

export default mongoose.model('Booking', bookingSchema);