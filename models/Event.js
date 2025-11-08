import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Event description is required']
  },
  category: {
    type: String,
    required: true,
    enum: ['seminar', 'workshop', 'hackathon', 'cultural', 'conference', 'webinar', 'other']
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  venue: {
    type: {
      type: String,
      enum: ['physical', 'virtual', 'hybrid'],
      default: 'physical'
    },
    location: String,
    address: String,
    city: String,
    state: String,
    country: String,
    virtualLink: String
  },
  capacity: {
    type: Number,
    default: 0
  },
  registrationDeadline: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'pending', 'approved', 'rejected', 'published', 'ongoing', 'completed', 'cancelled'],
    default: 'draft'
  },
  banner: {
    type: String,
    default: ''
  },
  images: [String],
  tags: [String],
  isPaid: {
    type: Boolean,
    default: false
  },
  price: {
    type: Number,
    default: 0
  },
  schedule: [{
    day: Date,
    sessions: [{
      time: String,
      title: String,
      speaker: String,
      description: String
    }]
  }],
  speakers: [{
    name: String,
    designation: String,
    bio: String,
    photo: String
  }],
  requirements: [String],
  benefits: [String],
  contactEmail: String,
  contactPhone: String,
  registrationCount: {
    type: Number,
    default: 0
  },
  attendanceCount: {
    type: Number,
    default: 0
  },
  rejectionReason: String
}, {
  timestamps: true
});

// Index for searching
eventSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default mongoose.model('Event', eventSchema);
