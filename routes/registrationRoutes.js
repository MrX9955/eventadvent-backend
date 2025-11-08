import express from 'express';
import {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
  cancelRegistration,
  checkInParticipant,
  getRegistrationByTicket
} from '../controllers/registrationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, registerForEvent);
router.get('/my-registrations', protect, getMyRegistrations);
router.get('/event/:eventId', protect, authorize('organizer', 'admin'), getEventRegistrations);
router.get('/ticket/:ticketNumber', protect, getRegistrationByTicket);
router.put('/:id/cancel', protect, cancelRegistration);
router.post('/check-in', protect, authorize('organizer', 'admin'), checkInParticipant);

export default router;
