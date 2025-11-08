import Notification from '../models/Notification.js';
import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import User from '../models/User.js';
import { sendEventUpdateEmail, sendEventReminderEmail } from '../utils/emailService.js';

// @desc    Get user notifications
// @route   GET /api/notifications
// @access  Private
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: req.user._id })
      .populate('event', 'title startDate')
      .sort({ createdAt: -1 })
      .limit(50);

    const unreadCount = await Notification.countDocuments({ 
      recipient: req.user._id, 
      isRead: false 
    });

    res.json({ 
      success: true, 
      count: notifications.length, 
      unreadCount,
      data: notifications 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
export const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipient: req.user._id },
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    res.json({ success: true, data: notification });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark all notifications as read
// @route   PUT /api/notifications/read-all
// @access  Private
export const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: req.user._id, isRead: false },
      { isRead: true }
    );

    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Send event update to all participants
// @route   POST /api/notifications/event-update
// @access  Private (Organizer)
export const sendEventUpdate = async (req, res) => {
  try {
    const { eventId, message } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Check ownership
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Get all registered participants
    const registrations = await Registration.find({ 
      event: eventId, 
      status: { $in: ['registered', 'confirmed'] }
    }).populate('participant');

    // Send notifications and emails
    const notificationPromises = registrations.map(async (reg) => {
      // Create in-app notification
      await Notification.create({
        recipient: reg.participant._id,
        event: eventId,
        type: 'event_update',
        title: `Update: ${event.title}`,
        message
      });

      // Send email if user has email notifications enabled
      if (reg.participant.preferences?.emailNotifications) {
        await sendEventUpdateEmail(reg.participant, event, message);
      }
    });

    await Promise.all(notificationPromises);

    res.json({ 
      success: true, 
      message: `Update sent to ${registrations.length} participants` 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Send event reminders (automated - can be called by cron job)
// @route   POST /api/notifications/send-reminders
// @access  Private (Admin)
export const sendEventReminders = async (req, res) => {
  try {
    // Find events starting tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const dayAfterTomorrow = new Date(tomorrow);
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);

    const upcomingEvents = await Event.find({
      startDate: { $gte: tomorrow, $lt: dayAfterTomorrow },
      status: { $in: ['published', 'ongoing'] }
    });

    let totalReminders = 0;

    for (const event of upcomingEvents) {
      const registrations = await Registration.find({ 
        event: event._id, 
        status: { $in: ['registered', 'confirmed'] }
      }).populate('participant');

      for (const reg of registrations) {
        // Create notification
        await Notification.create({
          recipient: reg.participant._id,
          event: event._id,
          type: 'reminder',
          title: `Reminder: ${event.title} Tomorrow`,
          message: `Don't forget! ${event.title} is scheduled for tomorrow at ${new Date(event.startDate).toLocaleTimeString()}`
        });

        // Send email
        if (reg.participant.preferences?.emailNotifications) {
          await sendEventReminderEmail(reg.participant, event);
        }

        totalReminders++;
      }
    }

    res.json({ 
      success: true, 
      message: `Sent ${totalReminders} reminders for ${upcomingEvents.length} events` 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
