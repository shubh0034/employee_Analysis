const express = require('express');
const { recommendAI } = require('../controllers/aiController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/recommend', auth, recommendAI);

module.exports = router;
