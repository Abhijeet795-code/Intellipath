const AcademicDetails = require('../models/AcademicDetails');

// Helper function to calculate attendance percentage
const calculateAttendance = (dailyAttendance) => {
    if (!dailyAttendance || dailyAttendance.length === 0) {
        return 0;
    }
    const presentCount = dailyAttendance.filter(rec => rec.status === 'present').length;
    return Math.round((presentCount / dailyAttendance.length) * 100);
};

// @desc    Get academic details for the logged-in user
// @route   GET /api/academics
// @access  Private
exports.getAcademicDetails = async (req, res) => {
    try {
        const details = await AcademicDetails.findOne({ user: req.user.id });

        if (!details) {
            return res.status(404).json({ msg: 'Academic details not found' });
        }
        res.json(details);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Create or update academic details for the logged-in user
// @route   POST /api/academics
// @access  Private
exports.updateAcademicDetails = async (req, res) => {
    const { collegeName, major, graduationYear, subjects } = req.body;

    const detailsFields = {
        user: req.user.id,
        collegeName,
        major,
        graduationYear,
        subjects
    };

    try {
        let details = await AcademicDetails.findOne({ user: req.user.id });

        if (details) {
            // Update
            details = await AcademicDetails.findOneAndUpdate(
                { user: req.user.id },
                { $set: detailsFields },
                { new: true }
            );
            return res.json(details);
        }

        // Create
        details = new AcademicDetails(detailsFields);
        await details.save();
        res.json(details);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Add a grade to a subject
// @route   POST /api/academics/grade
// @access  Private
exports.addGrade = async (req, res) => {
    const { subjectName, testName, grade } = req.body;

    try {
        const details = await AcademicDetails.findOne({ user: req.user.id });
        if (!details) {
            return res.status(404).json({ msg: 'Academic details not found.' });
        }

        const subject = details.subjects.find(sub => sub.name === subjectName);
        if (!subject) {
            return res.status(404).json({ msg: 'Subject not found.' });
        }

        subject.grades.push({ testName, grade });
        await details.save();
        res.json(details);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Add an attendance record to a subject
// @route   POST /api/academics/attendance
// @access  Private
exports.addAttendance = async (req, res) => {
    const { subjectName, date, status } = req.body;

    try {
        const details = await AcademicDetails.findOne({ user: req.user.id });
        if (!details) {
            return res.status(404).json({ msg: 'Academic details not found.' });
        }

        const subject = details.subjects.find(sub => sub.name === subjectName);
        if (!subject) {
            return res.status(404).json({ msg: 'Subject not found.' });
        }

        // Add the new record
        subject.dailyAttendance.push({ date, status });
        // Recalculate the overall percentage
        subject.attendance = calculateAttendance(subject.dailyAttendance);
        
        await details.save();
        res.json(details);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
