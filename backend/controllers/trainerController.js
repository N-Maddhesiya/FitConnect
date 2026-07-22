const path = require('path');
const TrainerProfile = require('../models/TrainerProfile');
const Certificate = require('../models/Certificate');
const User = require('../models/User');

const normalizeSkills = (skills) => {
  if (!skills) return [];
  if (Array.isArray(skills)) return skills.map((item) => item.trim()).filter(Boolean);
  return skills
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

const shapeProfile = (profile) => ({
  _id: profile._id,
  name: profile.name,
  photoUrl: profile.photoUrl,
  bio: profile.bio,
  skills: profile.skills,
  experience: profile.experience,
  location: profile.location,
  availability: profile.availability,
  certificateUrl: profile.certificateUrl,
  certificateName: profile.certificateName,
  certificateType: profile.certificateType,
  certificateVerified: profile.certificateVerified,
  isVerified: profile.isVerified,
  user: profile.user
});

const getPublicTrainers = async (req, res) => {
  try {
    const profiles = await TrainerProfile.find()
      .populate('user', 'name email role')
      .sort({ isVerified: -1, createdAt: -1 });

    res.json(profiles.map(shapeProfile));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const searchTrainers = async (req, res) => {
  try {
    const { skill = '', location = '', verified = '' } = req.query;

    const profiles = await TrainerProfile.find()
      .populate('user', 'name email role')
      .sort({ isVerified: -1, createdAt: -1 });

    const filtered = profiles.filter((profile) => {
      const skillMatch =
        !skill ||
        (profile.skills || []).some((item) => item.toLowerCase().includes(skill.toLowerCase()));
      const locationMatch =
        !location || (profile.location || '').toLowerCase().includes(location.toLowerCase());
      const verifiedMatch =
        verified === '' ||
        (verified === 'true' ? profile.isVerified === true : profile.isVerified === false);

      return skillMatch && locationMatch && verifiedMatch;
    });

    res.json(filtered.map(shapeProfile));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTrainerById = async (req, res) => {
  try {
    const profile = await TrainerProfile.findById(req.params.id).populate('user', 'name email role');
    if (!profile) {
      return res.status(404).json({ message: 'Trainer not found' });
    }
    res.json(shapeProfile(profile));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyProfile = async (req, res) => {
  try {
    const profile = await TrainerProfile.findOne({ user: req.user.id }).populate('user', 'name email role');
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(shapeProfile(profile));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMyProfile = async (req, res) => {
  try {
    const profile = await TrainerProfile.findOne({ user: req.user.id });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const { name, photoUrl, bio, skills, experience, location, availability } = req.body;

    if (name !== undefined) {
      profile.name = name;
      await User.findByIdAndUpdate(req.user.id, { name });
    }
    if (photoUrl !== undefined) profile.photoUrl = photoUrl;
    if (bio !== undefined) profile.bio = bio;
    if (skills !== undefined) profile.skills = normalizeSkills(skills);
    if (experience !== undefined) profile.experience = experience;
    if (location !== undefined) profile.location = location;
    if (availability !== undefined) profile.availability = availability;

    await profile.save();
    const populated = await TrainerProfile.findById(profile._id).populate('user', 'name email role');
    res.json({ message: 'Profile updated', profile: shapeProfile(populated) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const uploadCertificate = async (req, res) => {
  try {
    const profile = await TrainerProfile.findOne({ user: req.user.id });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Certificate file is required' });
    }

    const cert = await Certificate.create({
      trainer: req.user.id,
      trainerProfile: profile._id,
      fileName: req.file.filename,
      filePath: `/uploads/${req.file.filename}`,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      status: 'pending'
    });

    profile.certificateUrl = cert.filePath;
    profile.certificateName = req.file.originalname;
    profile.certificateType = req.file.mimetype;
    profile.certificateVerified = false;
    await profile.save();

    res.status(201).json({
      message: 'Certificate uploaded successfully',
      certificate: cert,
      profile: shapeProfile(await TrainerProfile.findById(profile._id).populate('user', 'name email role'))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPublicTrainers,
  searchTrainers,
  getTrainerById,
  getMyProfile,
  updateMyProfile,
  uploadCertificate
};
