const { body, validationResult } = require('express-validator');

const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/; // 8–16 chars, at least one uppercase and one special

const registerRules = [
  body('name').isLength({ min: 20, max: 60 }).withMessage('Name must be 20–60 characters'),
  body('email').isEmail().withMessage('Email invalid'),
  body('address').optional().isLength({ max: 400 }).withMessage('Address max 400 chars'),
  body('password').matches(passwordRegex).withMessage('Password must 8–16 chars with at least 1 uppercase and 1 special char'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

const loginRules = [
  body('email').isEmail().withMessage('Email invalid'),
  body('password').notEmpty().withMessage('Password required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

module.exports = { registerRules, loginRules };
