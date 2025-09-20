const nodemailer = require("nodemailer");
const config = require("../../config/config");
// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: config.email,
    pass: config.pass_email,
  },
});

// Send Verification Code

const sendMail = async (toEmail, verificationCode) => {
  try {
    const info = await transporter.sendMail({
      from: '"URL Shortener" <code2deepak@gmail.com>',
      to: toEmail,
      subject: "Confirm Your Email to Complete Registration",
      text: `Welcome to Deepak Shortner! Your verification code is ${verificationCode}.`, // plain text fallback
      html: `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #1a73e8; text-align: center;">Welcome to Deepak Shortner!</h2>
      <p>Hi,</p>
      <p>Thank you for registering! Please verify your email to activate your account and start shortening URLs effortlessly.</p>
      <div style="text-align: center; margin: 30px 0;">
        <span style="font-size: 28px; font-weight: bold; background: #f5f5f5; padding: 15px 25px; border-radius: 6px; letter-spacing: 2px; display: inline-block;">
          ${verificationCode}
        </span>
      </div>
      <p style="text-align: center; color: #555; font-size: 14px;">This code is valid for 10 minutes. Do not share it with anyone.</p>
      <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
      <p style="text-align: center; font-size: 14px; color: #888;">If you did not create an account, please ignore this email.</p>
      <p style="text-align: center; font-size: 14px; color: #888;">Best Regards,<br/>Deepak Shortner Team</p>
    </div>
    `,
    });

    console.log("Message sent:", info.messageId);
  } catch (err) {
    console.error(`Failed To send email : ${err}`);
  }
};

// Send Welcome Mail
const sendWelcomeMail = async (toEmail, name) => {
  try {
    const info = await transporter.sendMail({
      from: '"URL Shortener" <code2deepak@gmail.com>',
      to: toEmail,
      subject: "Welcome to Deepak Shortner 🚀",
      text: `Hi ${name}, welcome to Deepak Shortner! We're excited to have you on board.`, // plain text fallback
      html: `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #1a73e8; text-align: center;">🎉 Welcome to Deepak Shortner!</h2>
      <p>Hi <strong>${name}</strong>,</p>
      <p>Thank you for joining <b>Deepak Shortner</b>! 🚀<br/>
      You can now shorten URLs effortlessly and track them with ease.</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="https://yourdomain.com/login" 
          style="background: #1a73e8; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
          Get Started
        </a>
      </div>

      <p style="text-align: center; color: #555; font-size: 14px;">We're glad to have you with us. Let's shorten some links! 🔗</p>
      
      <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
      <p style="text-align: center; font-size: 14px; color: #888;">If you did not sign up, please ignore this email.</p>
      <p style="text-align: center; font-size: 14px; color: #888;">Best Regards,<br/>Deepak Shortner Team</p>
    </div>
    `,
    });

    console.log("Welcome email sent:", info.messageId);
  } catch (err) {
    console.error(`Failed to send welcome email: ${err}`);
  }
};

module.exports = { sendMail, sendWelcomeMail };
