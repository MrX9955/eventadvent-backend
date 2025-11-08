import express from 'express';
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  sendEventUpdate,
  sendEventReminders
} from '../controllers/notificationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getNotifications);
router.put('/:id/read', protect, markAsRead);
router.put('/read-all', protect, markAllAsRead);
router.post('/event-update', protect, authorize('organizer', 'admin'), sendEventUpdate);
router.post('/send-reminders', protect, authorize('admin'), sendEventReminders);

export default router;
