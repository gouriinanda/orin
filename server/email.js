import nodemailer from 'nodemailer';

function isEmailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function sendEnquiryNotification(enquiry) {
  if (!isEmailConfigured()) {
    console.log(
      `[Email] SMTP not configured. Enquiry ${enquiry.reference_id} saved to database; skipping email notification.`
    );
    return { sent: false, reason: 'SMTP not configured' };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  const to = process.env.NOTIFICATION_TO || 'orinstudioin@gmail.com';

  const lines = [
    `New Project Enquiry: ${enquiry.reference_id}`,
    '',
    `Name: ${enquiry.customer_name}`,
    `Business: ${enquiry.business_name || 'Not specified'}`,
    `WhatsApp: ${enquiry.whatsapp_number}`,
    `Email: ${enquiry.email || 'Not provided'}`,
    `Service: ${enquiry.interested_service}`,
    `Package: ${enquiry.selected_package || 'Not selected'} (${enquiry.pricing_type})`,
    `Custom Modules: ${enquiry.custom_modules_count}`,
    `Estimated Total: ₹${Number(enquiry.estimated_price).toLocaleString('en-IN')}`,
    '',
    'Requirements:',
    enquiry.requirements,
  ];

  await transporter.sendMail({
    from,
    to,
    subject: `[Orin Studio] New Enquiry ${enquiry.reference_id} — ${enquiry.customer_name}`,
    text: lines.join('\n'),
  });

  return { sent: true };
}
