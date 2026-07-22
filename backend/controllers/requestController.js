const Request = require('../models/Request');
const TrainerProfile = require('../models/TrainerProfile');

const sendRequest = async (req, res) => {
  try {
    const { trainerProfileId, message } = req.body;

    if (!trainerProfileId) {
      return res.status(400).json({ message: 'Trainer profile id is required' });
    }

    const profile = await TrainerProfile.findById(trainerProfileId);
    if (!profile) {
      return res.status(404).json({ message: 'Trainer not found' });
    }

    const request = await Request.create({
      gymOwner: req.user.id,
      trainerProfile: trainerProfileId,
      message: message || ''
    });

    res.status(201).json({
      message: 'Request sent successfully',
      request
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendRequest };
