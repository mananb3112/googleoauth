require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const mongoose = require('mongoose');
const { Strategy: GoogleStrategy } = require('passport-google-oauth20')

const userRoutes = require('./routes/user.routes');
const userController = require('./controllers/user.controller')

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

// Mongoose connection
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/googleoauth'
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
	.then(() => console.log('Connected to MongoDB'))
	.catch(err => console.error('MongoDB connection error:', err))

// Passport Google strategy - find or create user
passport.use(new GoogleStrategy({
	clientID: process.env.GOOGLE_CLIENT_ID,
	clientSecret: process.env.GOOGLE_CLIENT_SECRET,
	callbackURL: '/auth/google/callback',
}, async (accessToken, refreshToken, profile, done) => {
	try {
		const user = await userController.findOrCreateFromGoogle(profile);
		return done(null, user);
	} catch (err) {
		return done(err);
	}
}));

// Mount routes
app.use('/', userRoutes);

// Simple protected route for testing; reads token from cookie
const jwt = require('jsonwebtoken');
app.get('/protected', (req, res) => {
	const token = req.cookies && req.cookies.token;
	if (!token) return res.status(401).json({ error: 'Missing token cookie' });
	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		res.json({ ok: true, user: decoded });
	} catch (err) {
		res.status(401).json({ error: 'Invalid or expired token' });
	}
});

module.exports = app;
