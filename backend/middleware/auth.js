// backend/middleware/authMiddleware.js

const jwt = require('jsonwebtoken');
require('dotenv').config();

// This is a middleware "factory". 
// You call it with a role (e.g., 'student'), and it returns a middleware function
// that will check for that specific role.
module.exports = function(requiredRole) {
    return function(req, res, next) {
        // Get token from the 'x-auth-token' header
        const token = req.header('x-auth-token');

        // Check if no token is provided
        if (!token) {
            return res.status(401).json({ msg: 'No token, authorization denied' });
        }

        // Verify the token
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Attach the user payload from the token to the request object
            req.user = decoded.user;

            // If a specific role is required for this route, check it
            if (requiredRole && req.user.role !== requiredRole) {
                return res.status(403).json({ msg: 'Access denied. You do not have the required permissions.' });
            }
            
            // If everything is okay, proceed to the route handler
            next();
        } catch (err) {
            res.status(401).json({ msg: 'Token is not valid' });
        }
    };
};