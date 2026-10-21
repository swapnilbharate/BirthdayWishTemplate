const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  name: { type: String, required: true, default: 'Aishwarya' },
  birthday: { type: String, required: true, default: '28 August' },
  selectedDate: { type: String, required: true },
  selectedTime: { type: String, required: true },
  selectedLocation: { type: String, required: true },
  selectedBranch: { type: String, required: true },
  browserInfo: { type: String },
  ipAddress: { type: String },
  status: { type: String, default: 'Pending' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Reservation', reservationSchema);
