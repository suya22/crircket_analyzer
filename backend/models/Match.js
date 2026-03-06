const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  opponent: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  result: {
    type: String,
    enum: ['won', 'lost', 'draw'],
    required: true
  },
  batting: {
    runs: { type: Number, default: 0 },
    balls: { type: Number, default: 0 },
    fours: { type: Number, default: 0 },
    sixes: { type: Number, default: 0 },
    dismissed: { type: Boolean, default: false }
  },
  bowling: {
    overs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    runsConceded: { type: Number, default: 0 },
    maidens: { type: Number, default: 0 }
  },
  aiAnalysis: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);  