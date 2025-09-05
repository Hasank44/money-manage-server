const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const User = require('../models/User');

const opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.SECRET,
};

module.exports = passport => {
    passport.use(
        new JwtStrategy(opts, (payload, done) => {
            // Validate payload
            if (!payload || !payload._id) {
                return done(null, false, { message: 'Invalid JWT payload' });
            }

            User.findOne({ _id: payload._id })
                .then(user => {
                    if (!user) {
                        return done(null, false, { message: 'User not found' });
                    }
                    return done(null, user);
                })
                .catch(error => {
                    console.error('JWT Strategy Error:', error.message);
                    return done(error, false);
                });
        })
    );
};