import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  participant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['registered', 'confirmed', 'cancelled', 'waitlist'],
    default: 'registered'
  },
  qrCode: {
    type: String,
    required: true
  },
  ticketNumber: {
    type: String,
    required: true,
    unique: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded', 'not_required'],
    default: 'not_required'
  },
  paymentId: String,
  amount: {
    type: Number,
    default: 0
  },
  additionalInfo: {
    dietaryRestrictions: String,
    specialRequirements: String,
    tshirtSize: String,
    emergencyContact: String
  },
  checkInTime: Date,
  isAttended: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate registrations
registrationSchema.index({ event: 1, participant: 1 }, { unique: true });

export default mongoose.model('Registration', registrationSchema);
