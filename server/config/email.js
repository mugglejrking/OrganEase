const nodemailer = require("nodemailer");

/**
 * PRODUCTION EMAIL CONFIGURATION
 * This utility uses environment variables from the .env file.
 */

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE, // e.g., 'gmail'
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sendEmail = async (to, subject, html) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || '"OrganEase Support" <support@organease.com>',
      to: to,
      subject: subject,
      html: html,
    };

    let info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully: %s", info.messageId);
    return true;
  } catch (err) {
    console.error("Production email sending failed:", err);
    return false;
  }
};
