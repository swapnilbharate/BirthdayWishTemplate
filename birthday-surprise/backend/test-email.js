require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'swapnilbharate9696@gmail.com',
    pass: process.env.EMAIL_PASS
  }
});

const mailOptions = {
  from: process.env.EMAIL_USER || 'swapnilbharate9696@gmail.com',
  to: 'swapnilbharate9696@gmail.com',
  subject: 'TEST: Aishwarya Birthday App Integration',
  text: 'If you receive this, the email credentials are correct and working!'
};

console.log('Attempting to send email with pass:', process.env.EMAIL_PASS ? '***' + process.env.EMAIL_PASS.slice(-4) : 'UNDEFINED');

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Email sending failed:', error.message);
  } else {
    console.log('Email sent successfully:', info.response);
  }
});
