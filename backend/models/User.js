const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  dob: { type: Date, required: true },
  profilePic: { type: String, required: true },
  video: { type: String, required: true },
  resume: { type: String, required: true },
  socialMedia: { type: String },
});

module.exports = mongoose.model('User', userSchema);