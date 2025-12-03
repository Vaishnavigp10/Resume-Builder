const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');

// helper to parse multi-line education/experience text into objects
function parseEducation(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const parts = line.split('|').map(p => p.trim());
    return {
      institution: parts[0] || '',
      degree: parts[1] || '',
      from: (parts[2]||'').split('-')[0]?.trim() || '',
      to: (parts[2]||'').split('-')[1]?.trim() || ''
    };
  });
}

function parseExperience(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const parts = line.split('|').map(p => p.trim());
    return {
      company: parts[0] || '',
      role: parts[1] || '',
      from: (parts[2]||'').split('-')[0]?.trim() || '',
      to: (parts[2]||'').split('-')[1]?.trim() || '',
      details: parts[3] || ''
    };
  });
}

// Create resume
router.post('/', async (req, res) => {
  try {
    const data = req.body;

    // normalize skills
    if (typeof data.skills === 'string') {
      data.skills = data.skills.split(',').map(s => s.trim()).filter(Boolean);
    }

    // parse education & experience if provided as multi-line text
    if (typeof data.education === 'string') data.education = parseEducation(data.education);
    if (typeof data.experience === 'string') data.experience = parseExperience(data.experience);

    const r = new Resume(data);
    await r.save();
    res.status(201).json({ success: true, id: r._id, message: 'Resume saved' });
  } catch (err) {
    console.error('POST /api/resumes error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get resume by id
router.get('/:id', async (req, res) => {
  try {
    const r = await Resume.findById(req.params.id).lean();
    if (!r) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, resume: r });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
