import express from 'express';
import {
  submitFeedback,
  getEventFeedback,
  getMyFeedback
} from '../controllers/feedbackController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, submitFeedback);
router.get('/my-feedback', protect, getMyFeedback);
router.get('/event/:eventId', protect, authorize('organizer', 'admin'), getEventFeedback);

export default router;
