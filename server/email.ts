import nodemailer from 'nodemailer';
import type { ContactFormData } from '@shared/schema';

// Gmail SMTP configuration
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD, // Use App Password, not regular password
    },
  });
};

export async function sendContactEmail(data: ContactFormData) {
  try {
    const transporter = createTransporter();
    
    // Email to you (the site owner)
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.CONTACT_EMAIL || process.env.GMAIL_USER,
      subject: `Contact Form: ${data.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2c1810; border-bottom: 2px solid #0a8288; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="background: #f8f4f0; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Subject:</strong> ${data.subject}</p>
          </div>
          
          <div style="background: white; padding: 20px; border-left: 4px solid #0a8288; margin: 20px 0;">
            <h3 style="color: #2c1810; margin-top: 0;">Message:</h3>
            <p style="line-height: 1.6; color: #4a4a4a;">${data.message}</p>
          </div>
          
          <div style="margin-top: 30px; padding: 15px; background: #f0f9ff; border-radius: 8px;">
            <p style="margin: 0; color: #6b7280; font-size: 14px;">
              This message was sent from the skara-js website contact form.
            </p>
          </div>
        </div>
      `,
    };

    // Auto-reply to the sender
    const autoReplyOptions = {
      from: process.env.GMAIL_USER,
      to: data.email,
      subject: "Thanks for contacting skara-js!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2c1810; border-bottom: 2px solid #0a8288; padding-bottom: 10px;">
            Thanks for reaching out! 🏛️
          </h2>
          
          <p>Hi ${data.name},</p>
          
          <p>Thanks for your interest in skara-js! I've received your message about "${data.subject}" and will get back to you soon.</p>
          
          <div style="background: #f8f4f0; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; font-style: italic; color: #6b7280;">
              "Just like Skara Brae emerged perfectly preserved after 5,000 years, 
              great conversations take time to develop properly."
            </p>
          </div>
          
          <p>Best regards,<br/>
          <strong>Prime</strong> (Creator of skara-js)</p>
          
          <div style="margin-top: 30px; padding: 15px; background: #f0f9ff; border-radius: 8px;">
            <p style="margin: 0; color: #6b7280; font-size: 14px;">
              Meanwhile, check out the source code: <a href="https://github.com/skara-js/skara" style="color: #0a8288;">github.com/skara-js/skara</a>
            </p>
          </div>
        </div>
      `,
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(mailOptions),
      transporter.sendMail(autoReplyOptions)
    ]);

    return { success: true };
  } catch (error) {
    console.error('Email sending failed:', error);
    throw new Error('Failed to send email');
  }
}