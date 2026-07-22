const router = require('express').Router();
const { sendRequest } = require('../controllers/requestController');
const { protect, allowRoles } = require('../middleware/auth');

router.post('/send', protect, allowRoles('gym_owner'), sendRequest);

module.exports = router;
