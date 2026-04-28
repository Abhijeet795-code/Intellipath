// backend/routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middleware/auth.js'); // <-- CHANGED BACK to 'auth.js'
const { getProfile, updateProfile } = require('../controllers/profileController');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'image/gif') {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type, only JPEG, PNG, and GIF is allowed!'), false);
    }
};

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 1024 * 1024 * 2 }, // 2MB limit
    fileFilter: fileFilter
});

router.get('/', auth(), getProfile); // Using 'auth' variable
router.post('/', [auth(), upload.single('avatar')], updateProfile); // Using 'auth' variable

module.exports = router;