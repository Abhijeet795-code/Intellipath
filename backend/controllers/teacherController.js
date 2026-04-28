// File: backend/controllers/teacherController.js

const TeacherData = require('../models/TeacherData');
const TeacherProfile = require('../models/TeacherProfile'); // Import the new profile model
const { generateContent } = require('../services/geminiService');
const { v4: uuidv4 } = require('uuid');

// --- PROFILE FUNCTIONS ---

exports.getTeacherProfile = async (req, res) => {
    try {
        let profile = await TeacherProfile.findOne({ user: req.user.id });
        if (!profile) {
            // If no profile exists, create a basic one from the user's registration name
            profile = new TeacherProfile({ user: req.user.id, fullName: req.user.name });
            await profile.save();
        }
        res.json(profile);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.updateTeacherProfile = async (req, res) => {
    const { fullName, qualifications, subjectsTaught, yearsExperience, bio, youtubeLink } = req.body;
    
    const profileFields = {
        fullName,
        qualifications,
        subjectsTaught: subjectsTaught ? subjectsTaught.split(',').map(s => s.trim()) : [],
        yearsExperience,
        bio,
        youtubeLink
    };

    if (req.file) {
        profileFields.avatarUrl = `/uploads/${req.file.filename}`;
    }

    try {
        // Find the profile and update it, or create it if it doesn't exist (upsert)
        let profile = await TeacherProfile.findOneAndUpdate(
            { user: req.user.id },
            { $set: profileFields },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );
        res.json(profile);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};


// --- OTHER EXISTING FUNCTIONS ---

exports.getTeacherData = async (req, res) => {
    try {
        let data = await TeacherData.findOne({ user: req.user.id });
        if (!data) {
            data = new TeacherData({ user: req.user.id, students: [], playlists: [], assignments: [] });
            await data.save();
        }
        res.json(data);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.generateQuestionPaper = async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) {
        return res.status(400).json({ msg: 'Prompt is required' });
    }
    try {
        const generatedPaper = await generateContent(prompt);
        res.json({ generatedPaper });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error generating question paper' });
    }
};

exports.addStudent = async (req, res) => {
    const { name, course } = req.body;
    if (!name || !course) {
        return res.status(400).json({ msg: 'Name and course are required' });
    }
    try {
        const teacherData = await TeacherData.findOne({ user: req.user.id });
        const newStudent = { id: uuidv4(), name, course };
        teacherData.students.unshift(newStudent);
        await teacherData.save();
        res.json(teacherData.students);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.updateStudent = async (req, res) => {
    const { course } = req.body;
    const { studentId } = req.params;
    try {
        const teacherData = await TeacherData.findOne({ user: req.user.id });
        const student = teacherData.students.find(s => s.id === studentId);
        if (!student) {
            return res.status(404).json({ msg: 'Student not found' });
        }
        student.course = course;
        await teacherData.save();
        res.json(teacherData.students);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.deleteStudent = async (req, res) => {
    const { studentId } = req.params;
    try {
        const teacherData = await TeacherData.findOneAndUpdate(
            { user: req.user.id },
            { $pull: { students: { id: studentId } } },
            { new: true }
        );
        res.json(teacherData.students);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.addAssignment = async (req, res) => {
    const { name, course, maxMarks } = req.body;
    const parsedMaxMarks = parseInt(maxMarks, 10);
    if (!name || !course || isNaN(parsedMaxMarks) || parsedMaxMarks <= 0) {
        return res.status(400).json({ msg: 'Please provide a valid name, course, and a positive number for max marks.' });
    }
    try {
        let teacherData = await TeacherData.findOne({ user: req.user.id });
        if (!teacherData) {
            teacherData = new TeacherData({ user: req.user.id, students: [], playlists: [], assignments: [] });
        }
        const newAssignment = { 
            id: uuidv4(), 
            name, 
            course, 
            maxMarks: parsedMaxMarks,
            grades: new Map() 
        };
        teacherData.assignments.unshift(newAssignment);
        await teacherData.save();
        res.json(teacherData.assignments);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.deleteAssignment = async (req, res) => {
    const { assignmentId } = req.params;
    try {
        const teacherData = await TeacherData.findOneAndUpdate(
            { user: req.user.id },
            { $pull: { assignments: { id: assignmentId } } },
            { new: true }
        );
        res.json(teacherData.assignments);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.saveGrades = async (req, res) => {
    const { assignmentId } = req.params;
    const { grades } = req.body;
    try {
        const teacherData = await TeacherData.findOne({ user: req.user.id });
        const assignment = teacherData.assignments.find(a => a.id === assignmentId);
        if (!assignment) {
            return res.status(404).json({ msg: 'Assignment not found' });
        }
        for (const studentId in grades) {
            assignment.grades.set(studentId, grades[studentId]);
        }
        await teacherData.save();
        res.json(assignment);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server Error' });
    }
};

// --- LECTURES & CONTENT (PLAYLISTS) ---
exports.createPlaylist = async (req, res) => { /* Logic to be implemented */ };
exports.deletePlaylist = async (req, res) => { /* Logic to be implemented */ };
exports.addPlaylistItem = async (req, res) => { /* Logic to be implemented */ };
exports.deletePlaylistItem = async (req, res) => { /* Logic to be implemented */ };