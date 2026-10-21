const express = require('express');
const router = express.Router();
const {
  authAdmin,
  registerAdmin,
  logoutAdmin,
  getAdminProfile,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/login', authAdmin);
router.post('/register', registerAdmin);
router.post('/logout', logoutAdmin);
router.route('/profile').get(protect, getAdminProfile);

module.exports = router;
