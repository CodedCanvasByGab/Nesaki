import dotenv from "dotenv";
import nodemailer from "nodemailer";
dotenv.config({ path: "./.env" });

/**
 * Sends an email using Nodemailer.
 * * @param {object} options - Email options.
 * @param {string} options.email - Recipient email address.
 * @param {string} options.subject - Email subject line.
 * @param {string} options.html - Email body in HTML format.
 */
const sendEmail = async (options) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || "smtp.gmail.com",
      port: process.env.EMAIL_PORT || 587,
      secure: process.env.EMAIL_PORT == 465,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `Nesaki Commissions <${process.env.EMAIL_USER}>`,
      to: options.email,
      subject: options.subject,
      html: options.html,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("Message sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("!!! NODEMAILER ERROR: FAILED TO SEND EMAIL !!!");
    console.error("Check .env credentials (especially Gmail App Password).");
    console.error(error);
    throw new Error(
      "Email sending failed due to configuration or connection error."
    );
  }
};

export default sendEmail;
