const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Import all required controller functions, including the new ones
const { 
    getAcademicDetails, 
    updateAcademicDetails,
    addGrade,
    addAttendance
} = require('../controllers/academicController');

// @route   GET api/academics
// @desc    Get current user's academic details
// @access  Private
router.get('/', auth('student'), getAcademicDetails);

// @route   POST api/academics
// @desc    Create or update user's academic details
// @access  Private
router.post('/', auth('student'), updateAcademicDetails);

// --- NEW ROUTES ADDED BELOW ---

// @route   POST api/academics/grade
// @desc    Add a grade to a subject
// @access  Private
router.post('/grade', auth('student'), addGrade);

// @route   POST api/academics/attendance
// @desc    Add an attendance record for a subject
// @access  Private
router.post('/attendance', auth('student'), addAttendance);

module.exports = router;