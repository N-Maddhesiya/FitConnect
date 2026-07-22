const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    gymOwner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    trainerProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'TrainerProfile', required: true },
    message: { type: String, default: '' },
    status: { type: String, enum: ['sent', 'accepted', 'rejected'], default: 'sent' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Request', requestSchema);
