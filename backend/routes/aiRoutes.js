const express = require('express');
const router = express.Router();

const { 
    handleChatbot, 
    handleSummarizer, 
    handleQuestionGenerator,
    handleNotesGenerator, // Correctly imported here
    handleTimetable,
    handleWellbeing,
    handleCareerGuidance
} = require('../controllers/aiController');

router.post('/chatbot', handleChatbot);
router.post('/summarizer', handleSummarizer);
router.post('/questions', handleQuestionGenerator);
router.post('/notes', handleNotesGenerator); // This will now work
router.post('/timetable', handleTimetable);
router.post('/wellbeing', handleWellbeing);
router.post('/career', handleCareerGuidance);

module.exports = router;