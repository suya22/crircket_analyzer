const Match = require('../models/Match');
const { analyzePerformance } = require('../config/gemini');

// Add new match
const addMatch = async (req, res) => {
  try {
    const { opponent, date, result, batting, bowling } = req.body;

    const match = await Match.create({
      user: req.user.id,
      opponent,
      date,
      result,
      batting,
      bowling
    });

    res.status(201).json(match);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all matches for logged in user
const getMatches = async (req, res) => {
  try {
    const matches = await Match.find({ user: req.user.id })
      .sort({ date: -1 });

    res.json(matches);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single match
const getMatch = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);

    if (!match) {
      return res.status(404).json({ message: 'Match not found' });
    }

    // Make sure user owns this match
    if (match.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    res.json(match);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete match
const deleteMatch = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);

    if (!match) {
      return res.status(404).json({ message: 'Match not found' });
    }

    if (match.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await match.deleteOne();
    res.json({ message: 'Match removed' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get AI analysis of last 5 matches
const getAIAnalysis = async (req, res) => {
  try {
    // Get last 5 matches
    const matches = await Match.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(5);

    if (matches.length === 0) {
      return res.status(400).json({ 
        message: 'No matches found. Add some matches first.' 
      });
    }

    const analysis = await analyzePerformance(matches);

    res.json({ analysis });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addMatch, getMatches, getMatch, deleteMatch, getAIAnalysis };