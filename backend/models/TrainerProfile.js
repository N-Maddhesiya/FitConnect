const mongoose = require('mongoose');

const trainerProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    name: { type: String, required: true, trim: true },
    photoUrl: { type: String, default: '' },
    bio: { type: String, default: '' },
    skills: [{ type: String, trim: true }],
    experience: { type: String, default: '' },
    location: { type: String, default: '' },
    availability: { type: String, default: '' },
    certificateUrl: { type: String, default: '' },
    certificateName: { type: String, default: '' },
    certificateType: { type: String, default: '' },
    certificateVerified: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('TrainerProfile', trainerProfileSchema);
