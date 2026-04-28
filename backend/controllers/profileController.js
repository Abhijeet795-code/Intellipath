const Profile = require('../models/Profile');

const getProfile = async (req, res) => {
    try {
        const profile = await Profile.findOne({ user: req.user.id });
        if (!profile) {
            return res.status(404).json({ message: 'Profile not found for this user.' });
        }
        res.json(profile);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
};

const updateProfile = async (req, res) => {
    const { fullName, gradeLevel, age, location, education } = req.body;
    const profileFields = { user: req.user.id, fullName, gradeLevel, age, location, education };
    
    if (req.file) {
        profileFields.avatarUrl = `/uploads/${req.file.filename}`;
    }

    try {
        let profile = await Profile.findOneAndUpdate(
            { user: req.user.id },
            { $set: profileFields },
            { new: true, upsert: true }
        );
        res.json(profile);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getProfile, updateProfile };