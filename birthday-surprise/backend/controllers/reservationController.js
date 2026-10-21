const mongoose = require('mongoose');
const Reservation = require('../models/Reservation');
const nodemailer = require('nodemailer');

// @desc    Create a new reservation
// @route   POST /api/reservations
// @access  Public
const createReservation = async (req, res) => {
  try {
    const { selectedDate, selectedTime, selectedLocation, selectedBranch, browserInfo } = req.body;
    const ipAddress = req.ip || req.connection.remoteAddress;

    // --- EMAIL NOTIFICATION LOGIC ---
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'swapnilbharate9696@gmail.com',
        pass: process.env.EMAIL_PASS // Requires Gmail App Password
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER || 'swapnilbharate9696@gmail.com',
      to: 'swapnilbharate9696@gmail.com',
      subject: '🎉 Aishwarya Confirmed Her Birthday Celebration!',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #ff4b72;">Great News Swapnil!</h2>
          <p>Aishwarya just finalized her birthday celebration details.</p>
          <div style="background: #fdf2f4; padding: 15px; border-radius: 10px; margin: 20px 0;">
            <p><strong>📅 Date:</strong> ${selectedDate}</p>
            <p><strong>⏰ Time:</strong> ${selectedTime}</p>
            <p><strong>📍 Location:</strong> ${selectedLocation} (${selectedBranch})</p>
          </div>
          <p>Get ready for an amazing day! ❤️</p>
        </div>
      `
    };

    // Attempt to send email in the background
    if (process.env.EMAIL_PASS) {
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) console.error('Email sending failed:', error);
        else console.log('Notification Email sent successfully:', info.response);
      });
    } else {
      console.log('Notification Email skipped: No EMAIL_PASS provided in .env');
    }
    // --------------------------------

    // View-only mode bypass (skips MongoDB save)
    if (mongoose.connection.readyState === 0) {
      console.log('View-only mode: Bypassing DB save and mocking successful reservation.');
      return res.status(201).json({ message: 'Mock reservation successful' });
    }

    const reservation = await Reservation.create({
      selectedDate,
      selectedTime,
      selectedLocation,
      selectedBranch,
      browserInfo,
      ipAddress
    });

    res.status(201).json(reservation);
  } catch (error) {
    res.status(400).json({ message: 'Invalid reservation data', error: error.message });
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private (Admin)
const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({}).sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get a single reservation
// @route   GET /api/reservations/:id
// @access  Private (Admin)
const getReservationById = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (reservation) {
      res.json(reservation);
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a reservation
// @route   DELETE /api/reservations/:id
// @access  Private (Admin)
const deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);
    if (reservation) {
      res.json({ message: 'Reservation removed' });
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a reservation
// @route   PUT /api/reservations/:id
// @access  Private (Admin)
const updateReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (reservation) {
      res.json(reservation);
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createReservation,
  getReservations,
  getReservationById,
  deleteReservation,
  updateReservation
};
