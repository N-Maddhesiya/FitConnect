const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    trainerProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'TrainerProfile', required: true },
    fileName: { type: String, required: true },
    filePath: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Certificate', certificateSchema);
