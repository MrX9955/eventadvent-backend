import Feedback from '../models/Feedback.js';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

// @desc    Submit feedback
// @route   POST /api/feedback
// @access  Private (Participant)
export const submitFeedback = async (req, res) => {
  try {
    const { eventId, rating, comments, suggestions, wouldRecommend, isAnonymous } = req.body;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Check if user attended the event
    const registration = await Registration.findOne({
      event: eventId,
      participant: req.user._id,
      isAttended: true
    });

    if (!registration) {
      return res.status(400).json({ 
        success: false, 
        message: 'You must attend the event to provide feedback' 
      });
    }

    // Check if feedback already exists
    const existingFeedback = await Feedback.findOne({
      event: eventId,
      participant: req.user._id
    });

    if (existingFeedback) {
      return res.status(400).json({ 
        success: false, 
        message: 'You have already submitted feedback for this event' 
      });
    }

    const feedback = await Feedback.create({
      event: eventId,
      participant: req.user._id,
      rating,
      comments,
      suggestions,
      wouldRecommend,
      isAnonymous
    });

    res.status(201).json({ success: true, data: feedback });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get event feedback
// @route   GET /api/feedback/event/:eventId
// @access  Private (Organizer - own events, Admin)
export const getEventFeedback = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const feedbacks = await Feedback.find({ event: req.params.eventId })
      .populate('participant', 'name email')
      .sort({ createdAt: -1 });

    // Calculate average ratings
    const totalFeedbacks = feedbacks.length;
    if (totalFeedbacks === 0) {
      return res.json({ 
        success: true, 
        count: 0, 
        data: [], 
        averageRatings: null 
      });
    }

    const averageRatings = {
      overall: (feedbacks.reduce((sum, f) => sum + f.rating.overall, 0) / totalFeedbacks).toFixed(2),
      content: (feedbacks.reduce((sum, f) => sum + (f.rating.content || 0), 0) / totalFeedbacks).toFixed(2),
      organization: (feedbacks.reduce((sum, f) => sum + (f.rating.organization || 0), 0) / totalFeedbacks).toFixed(2),
      venue: (feedbacks.reduce((sum, f) => sum + (f.rating.venue || 0), 0) / totalFeedbacks).toFixed(2),
      speakers: (feedbacks.reduce((sum, f) => sum + (f.rating.speakers || 0), 0) / totalFeedbacks).toFixed(2)
    };

    const recommendationRate = (feedbacks.filter(f => f.wouldRecommend).length / totalFeedbacks * 100).toFixed(2);

    res.json({ 
      success: true, 
      count: totalFeedbacks, 
      data: feedbacks,
      averageRatings,
      recommendationRate
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's feedback
// @route   GET /api/feedback/my-feedback
// @access  Private (Participant)
export const getMyFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ participant: req.user._id })
      .populate('event', 'title startDate')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: feedbacks.length, data: feedbacks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
