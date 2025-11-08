import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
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
  rating: {
    overall: { type: Number, required: true, min: 1, max: 5 },
    content: { type: Number, min: 1, max: 5 },
    organization: { type: Number, min: 1, max: 5 },
    venue: { type: Number, min: 1, max: 5 },
    speakers: { type: Number, min: 1, max: 5 }
  },
  comments: {
    type: String,
    maxlength: 1000
  },
  suggestions: {
    type: String,
    maxlength: 1000
  },
  wouldRecommend: {
    type: Boolean,
    default: true
  },
  isAnonymous: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// One feedback per participant per event
feedbackSchema.index({ event: 1, participant: 1 }, { unique: true });

export default mongoose.model('Feedback', feedbackSchema);
