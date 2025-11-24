// models/Candidate.js
const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  votes: { type: Number, default: 0 },
  approved: { type: Boolean, default: false }
});

module.exports = mongoose.model('Candidate', candidateSchema);
