const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const {
  getPublicTrainers,
  searchTrainers,
  getTrainerById,
  getMyProfile,
  updateMyProfile,
  uploadCertificate
} = require('../controllers/trainerController');
const { protect, allowRoles } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${unique}${path.extname(file.originalname).toLowerCase()}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPG, PNG, and PDF files are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

router.get('/', getPublicTrainers);
router.get('/search', searchTrainers);
router.get('/profile', protect, allowRoles('trainer'), getMyProfile);
router.put('/profile', protect, allowRoles('trainer'), updateMyProfile);
router.post('/upload-certificate', protect, allowRoles('trainer'), upload.single('certificate'), uploadCertificate);
router.get('/:id', getTrainerById);

module.exports = router;
