// File: backend/routes/teacher.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload'); // Import multer middleware

const { 
    getTeacherData, 
    generateQuestionPaper,
    addStudent,
    updateStudent,
    deleteStudent,
    addAssignment,
    deleteAssignment,
    saveGrades,
    createPlaylist,
    deletePlaylist,
    addPlaylistItem,
    deletePlaylistItem
} = require('../controllers/teacherController');

// --- Dashboard & AI ---
router.get('/data', auth('teacher'), getTeacherData);
router.post('/ai/generate-paper', auth('teacher'), generateQuestionPaper);

// --- Student Management ---
router.post('/students', auth('teacher'), addStudent);
router.put('/students/:studentId', auth('teacher'), updateStudent);
router.delete('/students/:studentId', auth('teacher'), deleteStudent);

// --- Grading Center ---
router.post('/assignments', auth('teacher'), addAssignment);
router.delete('/assignments/:assignmentId', auth('teacher'), deleteAssignment);
router.put('/assignments/:assignmentId/grades', auth('teacher'), saveGrades);

// --- LECTURES & CONTENT ---
router.post('/playlists', auth('teacher'), createPlaylist);
router.delete('/playlists/:playlistId', auth('teacher'), deletePlaylist);
router.post('/playlists/:playlistId/items', auth('teacher'), upload, addPlaylistItem);
router.delete('/playlists/:playlistId/items/:itemId', auth('teacher'), deletePlaylistItem);

module.exports = router;