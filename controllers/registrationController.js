import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import { generateQRCode, generateTicketNumber } from '../utils/qrCodeGenerator.js';
import { sendRegistrationEmail } from '../utils/emailService.js';
import Notification from '../models/Notification.js';

// @desc    Register for event
// @route   POST /api/registrations
// @access  Private (Participant)
export const registerForEvent = async (req, res) => {
  try {
    const { eventId, additionalInfo } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Check if event is published
    if (event.status !== 'published') {
      return res.status(400).json({ success: false, message: 'Event is not open for registration' });
    }

    // Check registration deadline
    if (new Date() > new Date(event.registrationDeadline)) {
      return res.status(400).json({ success: false, message: 'Registration deadline has passed' });
    }

    // Check capacity
    if (event.capacity > 0 && event.registrationCount >= event.capacity) {
      return res.status(400).json({ success: false, message: 'Event is full' });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({
      event: eventId,
      participant: req.user._id
    });

    if (existingRegistration) {
      return res.status(400).json({ success: false, message: 'Already registered for this event' });
    }

    // Generate ticket number and QR code
    const ticketNumber = generateTicketNumber();
    const qrData = {
      ticketNumber,
      eventId,
      participantId: req.user._id.toString(),
      eventTitle: event.title
    };
    const qrCode = await generateQRCode(qrData);

    // Create registration
    const registration = await Registration.create({
      event: eventId,
      participant: req.user._id,
      qrCode,
      ticketNumber,
      paymentStatus: event.isPaid ? 'pending' : 'not_required',
      amount: event.price || 0,
      additionalInfo,
      status: 'confirmed'
    });

    // Update event registration count
    event.registrationCount += 1;
    await event.save();

    // Send confirmation email
    await sendRegistrationEmail(req.user, event, registration);

    // Create notification
    await Notification.create({
      recipient: req.user._id,
      event: eventId,
      type: 'registration_confirmed',
      title: 'Registration Confirmed',
      message: `You have successfully registered for ${event.title}`
    });

    const populatedRegistration = await Registration.findById(registration._id)
      .populate('event', 'title startDate endDate venue')
      .populate('participant', 'name email');

    res.status(201).json({ success: true, data: populatedRegistration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's registrations
// @route   GET /api/registrations/my-registrations
// @access  Private (Participant)
export const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ participant: req.user._id })
      .populate('event')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get event registrations
// @route   GET /api/registrations/event/:eventId
// @access  Private (Organizer - own events, Admin)
export const getEventRegistrations = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const registrations = await Registration.find({ event: req.params.eventId })
      .populate('participant', 'name email phone organization')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel registration
// @route   PUT /api/registrations/:id/cancel
// @access  Private (Participant - own registration)
export const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }

    if (registration.participant.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    registration.status = 'cancelled';
    await registration.save();

    // Update event registration count
    const event = await Event.findById(registration.event);
    if (event) {
      event.registrationCount = Math.max(0, event.registrationCount - 1);
      await event.save();
    }

    res.json({ success: true, data: registration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Check-in participant (QR scan)
// @route   POST /api/registrations/check-in
// @access  Private (Organizer, Admin)
export const checkInParticipant = async (req, res) => {
  try {
    const { ticketNumber } = req.body;

    const registration = await Registration.findOne({ ticketNumber })
      .populate('event')
      .populate('participant', 'name email');

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Invalid ticket' });
    }

    // Verify organizer
    if (registration.event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (registration.isAttended) {
      return res.status(400).json({ 
        success: false, 
        message: 'Participant already checked in',
        data: registration
      });
    }

    registration.isAttended = true;
    registration.checkInTime = new Date();
    await registration.save();

    // Update event attendance count
    const event = await Event.findById(registration.event._id);
    if (event) {
      event.attendanceCount += 1;
      await event.save();
    }

    res.json({ 
      success: true, 
      message: 'Check-in successful',
      data: registration 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get registration by ticket number
// @route   GET /api/registrations/ticket/:ticketNumber
// @access  Private
export const getRegistrationByTicket = async (req, res) => {
  try {
    const registration = await Registration.findOne({ ticketNumber: req.params.ticketNumber })
      .populate('event')
      .populate('participant', 'name email phone');

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }

    res.json({ success: true, data: registration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
