const express = require('express');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const router = express.Router();

// GET /auth/google
router.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// GET /auth/google/callback
router.get('/auth/google/callback',
  passport.authenticate('google', { session: false }),
  (req, res) => {
    const token = jwt.sign({ id: req.user.id, displayName: req.user.displayName, email: req.user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 1000,
    };
    res.cookie('token', token, cookieOptions);
    res.json({ ok: true, message: 'Authentication successful, token set in cookie' });
  }
);

module.exports = router;
