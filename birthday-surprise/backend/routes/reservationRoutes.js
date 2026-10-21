const express = require('express');
const router = express.Router();
const {
  createReservation,
  getReservations,
  getReservationById,
  deleteReservation,
  updateReservation
} = require('../controllers/reservationController');
const { protect } = require('../middleware/auth');

router.route('/').post(createReservation).get(protect, getReservations);
router.route('/:id')
  .get(protect, getReservationById)
  .delete(protect, deleteReservation)
  .put(protect, updateReservation);

module.exports = router;
