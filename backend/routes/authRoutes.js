const express = require('express');
const { currentUser, logout, signin, signup } = require('../controllers/authController');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();

router.post('/signup', signup);
router.post('/signin', signin);
router.post('/logout', logout);
router.get('/me', requireAuth, currentUser);

module.exports = router;
