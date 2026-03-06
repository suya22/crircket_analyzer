const express = require('express');
const router = express.Router();
const { addMatch, getMatches, getMatch, deleteMatch, getAIAnalysis } = require('../controllers/matchController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addMatch);
router.get('/', protect, getMatches);
router.get('/:id', protect, getMatch);
router.delete('/:id', protect, deleteMatch);
router.get('/analysis/ai', protect, getAIAnalysis);

module.exports = router;