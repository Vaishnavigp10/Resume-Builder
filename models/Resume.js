const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
  institution: String,
  degree: String,
  from: String,
  to: String
}, { _id: false });

const ExperienceSchema = new mongoose.Schema({
  company: String,
  role: String,
  from: String,
  to: String,
  details: String
}, { _id: false });

const ResumeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: String,
  email: String,
  phone: String,
  location: String,
  summary: String,
  skills: [String],
  education: [EducationSchema],
  experience: [ExperienceSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resume', ResumeSchema);
