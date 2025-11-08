import express from 'express';
import {
  getPendingEvents,
  approveEvent,
  rejectEvent,
  getPlatformAnalytics,
  getAllUsers,
  updateUserRole
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes are admin only
router.use(protect);
router.use(authorize('admin'));

router.get('/events/pending', getPendingEvents);
router.put('/events/:id/approve', approveEvent);
router.put('/events/:id/reject', rejectEvent);
router.get('/analytics', getPlatformAnalytics);
router.get('/users', getAllUsers);
router.put('/users/:id/role', updateUserRole);

export default router;
