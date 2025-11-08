import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

export const sendEmail = async (options) => {
  const mailOptions = {
    from: `EventAdventHub <${process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.html
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: error.message };
  }
};

export const sendRegistrationEmail = async (user, event, registration) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Registration Confirmed!</h2>
      <p>Dear ${user.name},</p>
      <p>Your registration for <strong>${event.title}</strong> has been confirmed.</p>
      
      <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="margin-top: 0;">Event Details:</h3>
        <p><strong>Date:</strong> ${new Date(event.startDate).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${new Date(event.startDate).toLocaleTimeString()}</p>
        <p><strong>Venue:</strong> ${event.venue.location || event.venue.virtualLink}</p>
        <p><strong>Ticket Number:</strong> ${registration.ticketNumber}</p>
      </div>
      
      <p>Please find your QR code ticket attached. Show this at the event entrance.</p>
      <img src="${registration.qrCode}" alt="QR Code" style="max-width: 200px; margin: 20px 0;" />
      
      <p>We look forward to seeing you at the event!</p>
      <p>Best regards,<br/>EventAdventHub Team</p>
    </div>
  `;

  return await sendEmail({
    email: user.email,
    subject: `Registration Confirmed - ${event.title}`,
    html
  });
};

export const sendEventReminderEmail = async (user, event) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Event Reminder</h2>
      <p>Dear ${user.name},</p>
      <p>This is a reminder that <strong>${event.title}</strong> is coming up soon!</p>
      
      <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Date:</strong> ${new Date(event.startDate).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${new Date(event.startDate).toLocaleTimeString()}</p>
        <p><strong>Venue:</strong> ${event.venue.location || event.venue.virtualLink}</p>
      </div>
      
      <p>Don't forget to bring your QR code ticket!</p>
      <p>See you there!</p>
      <p>Best regards,<br/>EventAdventHub Team</p>
    </div>
  `;

  return await sendEmail({
    email: user.email,
    subject: `Reminder: ${event.title} - Tomorrow!`,
    html
  });
};

export const sendEventUpdateEmail = async (user, event, updateMessage) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Event Update</h2>
      <p>Dear ${user.name},</p>
      <p>There's an important update regarding <strong>${event.title}</strong>:</p>
      
      <div style="background: #FEF3C7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #F59E0B;">
        <p>${updateMessage}</p>
      </div>
      
      <p>If you have any questions, please contact the organizer.</p>
      <p>Best regards,<br/>EventAdventHub Team</p>
    </div>
  `;

  return await sendEmail({
    email: user.email,
    subject: `Update: ${event.title}`,
    html
  });
};
