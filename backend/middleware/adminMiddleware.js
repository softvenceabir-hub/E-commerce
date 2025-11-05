// const jwt = require('jsonwebtoken');
// const User = require('../models/userModel');

// async function adminMiddleware(req, res, next) {
//     try {
//         const authHeader = req.headers.authorization;
//         if (!authHeader || !authHeader.startsWith('Bearer ')) {
//             return res.status(401).json({ message: 'Not authorized, token missing' });
//         }

//         const token = authHeader.split(' ')[1];
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         const user = await User.findById(decoded.id).select('-password');

//         if (!user) {
//             return res.status(401).json({ message: 'Not authorized, user not found' });
//         }

//         if (!user.isAdmin && user.role !== 'admin') {
//             return res.status(403).json({ message: 'Forbidden: admin access required' });
//         }

//         req.user = user;
//         next();
//     } catch (err) {
//         return res.status(401).json({ message: 'Not authorized, token invalid' });
//     }
// }

// module.exports = adminMiddleware;

function adminMiddleware(req, res, next) {
    console.log(req.session.user)
    next();
}
module.exports = adminMiddleware;