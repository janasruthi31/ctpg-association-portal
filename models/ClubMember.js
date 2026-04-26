const mongoose = require('mongoose');

const clubMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  department: { type: String },
  year: { type: String },
  email: { type: String },
  photo: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ClubMember', clubMemberSchema);