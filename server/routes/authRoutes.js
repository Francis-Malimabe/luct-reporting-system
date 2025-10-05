const express = require('express');
const router = express.Router();
const { login, register, updateProfile } = require('../controllers/authControllers');

router.post('/login', login);
router.post('/register', register);
router.put('/update-profile', updateProfile);

module.exports = router;
